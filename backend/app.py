import os
from flask import *
from argon2 import PasswordHasher
from time import time
from flask_login import *
import re
import mysql.connector
import datetime
from parse_timetable import Calendar
from compare_timetable import Comparison
from dotenv import load_dotenv

load_dotenv()
db_password = os.getenv("DB_PWD")

params = {
    "host": "dbhost.cs.man.ac.uk",
    "user": "p30129tp",
    "password": db_password,
    "database": "2024_comp10120_y9"
}


app = Flask(__name__, static_folder='../frontend/dist') # after building, frontend is stored in dist folder
app.secret_key = os.getenv("QUESTMASTER_SECRET_KEY", "test") 
login_manager = LoginManager()
login_manager.init_app(app)

env = os.getenv("APP_ENVIRONMENT", "Development") # take the value of the APP_ENVIRONMENT variable, if it doesn't exist assume we are in a dev environment

if env == "Production":
    app.config["DEBUG"] = False
    app.config["DEVELOPMENT"] = False
    app.config["CSRF_ENABLED"] = True
    app.config["ASSETS_DEBUG"] = False
elif env == "Development":
    app.config["DEBUG"] = True
    app.config["DEVELOPMENT"] = True
    app.config["CSRF_ENABLED"] = True
    app.config["ASSETS_DEBUG"] = True
    app.config["TEMPLATES_AUTO_RELOAD"] = True
email_regex = r"^\S+@\S+\.\S+$"  
name_regex = r"^([A-Za-z0-9_ ])+$"
password_regex = r"^.{8,}$" # TODO: update with better password requirements

class User(UserMixin): 
    def __init__(self, user_id, name, email, mobile_number, role):
        self.id = user_id
        self.name = name
        self.email = email
        self.mobile_number = mobile_number
        self.role = role

@login_manager.user_loader  
def load_user(user_id): # flask-login requires a function that takes an ID and returns the User object with that ID
    user = None
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        role = "employer" if user_id[:8] == "employer" else "student"
        cur.execute(f"SELECT name, email, mobile_number FROM {user_id[:8]}s WHERE {role}_id={user_id[8:]}")
        user = cur.fetchone() 
        if user == None: # if an employer with that ID isn't found...
            return None # return None as said in the flask-login documentation
        con.commit()
    return User(user_id, user[0], user[1], user[2], user_id[:8]) # return a User object

def employer_login_required(func):
    def wrapper(*args, **kwargs):
        if not current_user.is_authenticated:   
            return redirect('/LoginSignup', 303) 
        elif current_user.role != "employer":
            abort(403)
        else:
            return func(*args, **kwargs)
    wrapper.__name__ = func.__name__
    return wrapper

def employee_login_required(func):
    def wrapper(*args, **kwargs):
        if not current_user.is_authenticated:
            return redirect('/LoginSignup', 303)
        elif current_user.role != "employee":
            abort(403)
        else:
            return func(*args, **kwargs)
    wrapper.__name__ = func.__name__
    return wrapper

@app.post('/api/login')
def login():
    email = request.form["email"] 
    match = re.search(email_regex, email)
    if match == None:
        response = { "error": "Email not formatted correctly" }
        return redirect('/LoginSignup', 303)
    if "student.manchester.ac.uk" in email:
        role = "employee"
    else:
        role = "employer"
    password = request.form["password"]
    ph = PasswordHasher()
    user = None
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        id_field = "employer" if role == "employer" else "student"
        cur.execute(f"SELECT {id_field}_id, name, email, password, mobile_number FROM {role}s WHERE email='{email}'")
        # cur.execute("SELECT * FROM employers")
        user = cur.fetchone()
        con.commit()
    try:
        ph.verify(user[3], password)
    except: # PasswordHasher.verify throws an error if the password is incorrect
        return redirect("/LoginSignup") # in this case, take the user back to the login page
    else:
        user_object = User(role + str(user[0]), user[1], user[2], user[4], role) # otherwise, make a User object from our database query 
        login_user(user_object) # log that user in
        return redirect(f"/") # for testing, redirect them to the successtest endpoint

@app.get('/logout')
@login_required
def logout():
    logout_user()
    return redirect('/LoginSignup', 303)

def validate(name, email, password):
    if (not re.search(name_regex, name)):
        response = { "error": "Name can only contain alphanumeric characters and underscores" }
        return redirect("/SignupPage")
    elif (not re.search(email_regex, email)):
        response = { "error": "Invalid email" }
        return redirect("/SignupPage")
    elif (not re.search(password_regex, password)):
        response = { "error": "Password must be 8 characters or longer" } # TODO: update with better password requirements
        return redirect("/SignupPage")
    else:
        return None

@app.post('/api/signup')
def signup():
    name = request.form["name"]
    email = request.form["email"]
    password = request.form["password"]
    validation_error = validate(name, email, password)
    if validation_error != None:
        return (validation_error) # changed to redirect if invalid
    join_time = time() # get unix timestamp of current time for join time
    ph = PasswordHasher()
    hashed_password = ph.hash(password) # hash the password using argon2id
    student_regex = r'^.*@student\.manchester\.ac\.uk$'
    if re.search(student_regex, email):
        with mysql.connector.connect(**params) as con:
            cur = con.cursor()
            cur.execute(f"INSERT INTO employees (name, email, password, joined_date) VALUES ('{name}', '{email}', '{hashed_password}', '{join_time}')") # insert a new employee
            con.commit()
        return redirect(f'/LoginSignup')
    else:
        with mysql.connector.connect(**params) as con:
            cur = con.cursor()
            cur.execute(f"INSERT INTO employers (name, email, password, joined_date) VALUES ('{name}', '{email}', '{hashed_password}', '{join_time}')") # insert a new employer
            con.commit()
        return redirect(f'/LoginSignup')


@app.route('/api/employees/getCal')
def getCal():
    cal = Calendar('timetable/employee1.ics')
    cal.parseData()
    # print(cal.getDisplayString(), flush=True)
    student_id = ""
    # student_id = current_user.id
    for i in range(8, len(current_user.id)):
        student_id += current_user.id[i]
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(cal.getQuery(int(student_id)))
        con.commit()
    return redirect('/employeeDashboard')

@app.route('/api/jobs')
def get_jobs():
    jobs = None
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        comp = None
        try:
            comp = Comparison(path=f"timetable/{current_user.id}.ics")
        except FileNotFoundError:
            cur.execute("SELECT * FROM jobs")
        else:
            comp.compareJobs()
            job_ids = ', '.join(str(x) for x in comp.getGoodJobs())
            cur.execute(f"SELECT * FROM jobs WHERE job_id IN ({job_ids})")
        jobs = cur.fetchall()
    response = {}
    for job in jobs:
        response[job[0]] = {"title": job[1],
                            "employer_id": job[2],
                            "start_date": job[3],
                            "end_date": job[4],
                            "location": job[5],
                            "description": job[6],
                            "hourly_pay": job[7] } # format the response objects for each job
    return (response, 200) # the response is a list of javascript objects

@app.get('/api/getuser')
def get_user():
    if not current_user.is_authenticated:
        return ({}, 200)
    return ({
        "id": current_user.id[8:],
        "name": current_user.name,
        "email": current_user.email,
        "role": current_user.role,
        "mobile_number": current_user.mobile_number
    }, 200)

@app.post('/api/employees/edit')
@employee_login_required
def edit_employee():
    name = request.form["name"]
    email = request.form["email"]
    mobile_number = request.form["mobile_number"]
    preferred_salary = request.form.get("preferred_salary","0")
    mini_cv = request.form["mini_cv"]
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"UPDATE employees\
                    SET name='{name}', email='{email}', mobile_number='{mobile_number}', preferred_salary={preferred_salary}\
                    WHERE student_id={current_user.id[8:]}")
        cur.execute(f"UPDATE cv SET mini_cv='{mini_cv}' WHERE student_id={current_user.id[8:]}")
        con.commit()
    return redirect("/")

@app.post('/api/employers/edit')
@employer_login_required
def edit_employer():
    name = request.form["name"]
    email = request.form["email"]
    mobile_number = request.form["mobile_number"]
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"UPDATE employers SET name='{name}', email='{email}', mobile_number='{mobile_number}' WHERE employer_id={current_user.id[8:]}")
        con.commit()
    return redirect("/")

@app.route('/api/delete')
def delete_role():
    with mysql.connector.connect(**params) as con:
        role = current_user.role
        if role == "employee":
            id_type = "student"
        else:
            id_type = "employer"
        print(role, flush=True)
        user_id = current_user.id[8:]
        cur = con.cursor()
        cur.execute(f"DELETE FROM {role}s WHERE {id_type}_id = '{user_id}'")
        con.commit()
    return redirect("/LoginSignup")

@app.post('/api/apply/<employer_id>/<job_id>')
@employee_login_required
def apply(employer_id, job_id):
    additional_info = request.form["additional_info"]
    with mysql.connector.connect(**params) as con:
            cur = con.cursor()
            cur.execute(f"INSERT INTO applications (student_id, employer_id, job_id, application_status, applied_at, additional_info) VALUES ({current_user.id[8:]}, {employer_id}, {job_id}, 'applied', {time()}, '{additional_info}')") # insert a new employee
            con.commit()
    return redirect("/employeeDashboard")

@app.get('/api/applicants')
@employer_login_required
def get_applicants():
    applicants = None
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        applicants = cur.execute(f"SELECT applications.*, jobs.title AS title, employees.name AS name, employees.student_id AS student_id, jobs.description AS description, jobs.location AS location, jobs.hourly_pay AS hourly_pay\
                          FROM applications\
                          JOIN jobs\
                          ON applications.job_id = jobs.job_id\
                          JOIN employees\
                          ON applications.student_id = employees.student_id\
                          WHERE applications.employer_id = {current_user.id[8:]}\
                          AND application_status != 'rejected'")
        applicants = cur.fetchall()
    response = {}
    for applicant in applicants:
        response[applicant[0]] = {
            "job_id": applicant[3],
            "application_status": applicant[4],
            "applied_at": applicant[5],
            "additional_info": applicant[6],
            "job_title": applicant[7],
            "applicant_name": applicant[8],
            "student_id": applicant[9],
            "description": applicant[10],
            "location": applicant[11],
            "hourly_pay": applicant[12],
        }
    return (response, 200)

@app.get('/api/applications')
@employee_login_required
def get_applications():
    applicants = None
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        applicants = cur.execute(f"SELECT applications.*, jobs.title AS title, employees.name AS name, employees.student_id AS student_id, jobs.description AS description, jobs.location AS location, jobs.hourly_pay AS hourly_pay\
                          FROM applications\
                          JOIN jobs\
                          ON applications.job_id = jobs.job_id\
                          JOIN employees\
                          ON applications.student_id = employees.student_id\
                          WHERE applications.student_id = {current_user.id[8:]}")
        applicants = cur.fetchall()
    response = {}
    for applicant in applicants:
        response[applicant[0]] = {
            "job_id": applicant[3],
            "application_status": applicant[4],
            "applied_at": applicant[5],
            "additional_info": applicant[6],
            "job_title": applicant[7],
            "applicant_name": applicant[8],
            "student_id": applicant[9],
            "description": applicant[10],
            "location": applicant[11],
            "hourly_pay": applicant[12],
        }
    return (response, 200)

@app.delete('/api/jobs/delete/<id>')
@employer_login_required
def delete_job(id):
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"DELETE FROM employer_availability WHERE job_id = {id}")
        cur.execute(f"DELETE FROM applications WHERE job_id = {id}")
        cur.execute(f"DELETE FROM jobs WHERE job_id = {id} AND employer_id = {current_user.id[8:]}")
        con.commit()
    response = {"message": "Job deleted successfully"}
    return (response, 200)

@app.post('/api/jobs/edit/<id>')
@employer_login_required
def edit_job(id):
    title = request.form["title"]
    description = request.form["description"]
    start_date = request.form["start_date"]
    end_date = request.form["end_date"]
    location = request.form["location"]
    hourly_pay = request.form["hourly_pay"]
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"UPDATE jobs\
                    SET title='{title}',\
                    description='{description}',\
                    start_date={start_date},\
                    end_date={end_date},\
                    location='{location}',\
                    hourly_pay={hourly_pay}\
                    WHERE job_id={id} AND employer_id={current_user.id[8:]}")
        con.commit()
    response = {"message": "Job updated successfully"}
    return (response, 200)

@app.post('/api/jobs/post')
@employer_login_required
def post_job():
    title = request.json["title"]
    location = request.json["location"]
    start_date = request.json["start_date"]
    end_date = request.json["end_date"]
    schedule = request.json["schedule"]
    hourly_pay = request.json["hourly_pay"]
    description = request.json["description"]
    start_datetime = datetime.datetime.fromtimestamp(start_date)
    end_datetime = datetime.datetime.fromtimestamp(end_date)
    if end_datetime < start_datetime:
        return ({"error": "Invalid date input"}, 400)
    week = datetime.timedelta(weeks=1)
    day = datetime.timedelta(days=1)
    schedule_timestamps = []
    for index, times in enumerate(schedule):
        if times == None:
            continue
        day_difference = day * index
        for time_slot in times:
            if time_slot == None:
                continue
            current_day = start_datetime + day_difference
            start_time = time_slot[0]
            end_time = time_slot[1]
            start_hours, start_minutes = start_time.split(":")
            end_hours, end_minutes = end_time.split(":")
            start_timedelta = datetime.timedelta(hours=int(start_hours), minutes=int(start_minutes))
            end_timedelta = datetime.timedelta(hours=int(end_hours), minutes=int(end_minutes))
            while not current_day > end_datetime:
                current_start_time = current_day + start_timedelta
                current_end_time = current_day + end_timedelta
                schedule_timestamps.append((current_start_time.timestamp(), current_end_time.timestamp()))
                current_day += week
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"INSERT INTO jobs (title, employer_id, start_date, end_date, location, description, hourly_pay)\
                    VALUES (%s, %s, %s, %s, %s, %s, %s)",
                    (title, int(current_user.id[8:]), start_date, end_date, location, description, hourly_pay))
        job_id = cur.lastrowid
        cur.reset()
        for i in schedule_timestamps:
            cur.execute(f"INSERT INTO employer_availability (job_id, start, end) VALUES ({job_id}, {i[0]}, {i[1]})")
        con.commit()
    return ({ "message": "Job posted successfully" }, 200)
            
@app.route('/api/employees/cv')
@employee_login_required
def get_cv():
    mini_cv = None
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"SELECT mini_cv FROM cv WHERE student_id={current_user.id[8:]}")
        mini_cv = cur.fetchone()
        con.commit()
    return ({ "cv": mini_cv }, 200)

@app.post('/api/accept/<id>')
@employer_login_required
def accept_employee(id):
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"SELECT employer_id, job_id FROM applications WHERE application_id={id}")
        row = cur.fetchone()
        employer_id = row[0]
        job_id = row[1]
        if int(current_user.id[8:]) != employer_id:
            abort(403) 
        cur.execute(f"UPDATE applications SET application_status='accepted' WHERE application_id={id}")
        con.commit()
    return ({ "message": "Applicant accepted successfully" }, 200)

@app.post('/api/reject/<id>')
@employer_login_required
def reject_employee(id):
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"SELECT employer_id FROM applications WHERE application_id={id}")
        employer_id = cur.fetchone()[0]
        if int(current_user.id[8:]) != employer_id:
            abort(403)
        cur.execute(f"UPDATE applications SET application_status='rejected' WHERE application_id={id}")
        con.commit()
    return ({ "message": "Applicant rejected successfully" }, 200)

@app.post('/api/uploadtimetable')
@employee_login_required
def upload_timetable():
    list(request.files.values())[0].save(f'timetable/{current_user.id}.ics')
    return redirect('/') 

@app.delete('/api/deletetimetable')
@employee_login_required
def delete_timetable():
    os.remove(f'timetable/{current_user.id}.ics')
    return redirect('/')

@app.post('/api/report/employee/<id>')
@employer_login_required
def report_employee(id):
    description = request.form["description"]
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"INSERT INTO employee_reports (student_id, description, time)\
                    VALUES (%s, %s, %s)", (int(id), description, int(time())))
        con.commit()
    return redirect('/')

@app.post('/api/report/job/<id>')
@employee_login_required
def report_job(id):
    description = request.form["description"]
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"INSERT INTO job_reports (job_id, description, time) VALUES (%s, %s, %s)", (int(id), description, int(time())))
        con.commit()
    return redirect('/')

@app.post('/api/withdraw/<id>')
@employee_login_required
def withdraw(id):
    with mysql.connector.connect(**params) as con:
        cur = con.cursor()
        cur.execute(f"DELETE FROM applications WHERE application_id={id}")
        con.commit()
    return ({ "message": "Withdrawn from job successfully" }, 200)

@app.route("/employeeDashboard") 
@app.route("/EditProfilePage")
@employee_login_required
def employee_page():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/EmployerDashboard')
@app.route('/PostJobPage')
@app.route('/EditProfileEmployerPage')
@employer_login_required
def employer_page():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/', defaults={'path': ''})
@app.route("/<path:path>")
def frontend(path): # if none of the previous routes in this file have been accessed, we are serving a static frontend file
    if path == "" or not os.path.exists(app.static_folder + '/' + path): 
        return send_from_directory(app.static_folder, 'index.html') 
    else:
        return send_from_directory(app.static_folder, path)


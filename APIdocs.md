# API Documentation

## Overview
These API provides authentication of employers /employees and
job management features for Questmaster. The backend is built using 
Flask, supporting user authentication, job postings,
applications, and profile management.

## User Authentication

### User Model
- **A user can either be an employee(student) or an employer.**

  ```python
  class User(UserMixin): 
    def __init__(self, user_id, name, email, mobile_number, role):
        self.id = user_id
        self.name = name
        self.email = email
        self.mobile_number = mobile_number
        self.role = role  # "employer" or "employee"
  ```

### Login(POST/api/login)

**Description:**

Authenticates a user and logs them into the system

**Request:**
- **email** (string,required)
- **password**(string, required)

**Response:**
- **200 OK:** Redirects to / (homepage).
- **400 Bad Request:** invaild email format /Redirects to LoginSignup on authentication failure.

 ### Log out
#### Endpoint: GET/logout

**Authentication:** requires login

**Response:**
- **Redirects to /LoginSignup**

 ### Signup
#### Endpoint: POST /api/signup

***Request Body***
  ```json
    "name": "John Doe",
    "email": "user@example.com",
    "password": "securepassword"
  ```
**Response:**

- **200 OK: Redirects to /LoginSignup on success**
- **400 Bad Request:** 
**validation error (invaild name, email or password)**

## Users
 ### Get Current User
#### Endpoint: GET/api/getuser

**Response:**

```json
{
  "id": "123",
  "name": "John Doe",
  "email": "user@example.com",
  "role": "employee",
  "mobile_number": "1234567890"
}
```
- **Returns {} if no user is logged in**

 ### Edit Employee Profile
#### Endpoint: Post /api/employees/edit

**Authentication:** Requires Employee login

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "mobile_number": "1234567890",
  "preferred_salary": "50000",
  "mini_cv": "Experienced software engineer."

```
- **Response:**
- **200 OK** Redirects to /

### Edit Employer Profile
#### Endpoint: Post /api/employers/edit

**Authentication:** Requires Employer login

**Request Body:**

```json
{
  "name": "Company X",
  "email": "company@example.com",
  "mobile_number": "0987654321"
}
```
- **Response:**
- **200 OK** -Redirects to /

## Jobs
 ### Get Jobs
#### Endpoint: GET/api/jobs

**Response:**

```json
{
  "1": 
      "title": "Software Developer",
      "employer_id": "1001",
      "start_date": "2025-05-01",
      "end_date": "2025-07-01",
      "location": "Remote",
      "description": "Develop web applications",
      "hourly_pay": 40
}
```
### Post a Job
#### Endpoint: Post /api/jobs/post

**Authentication:** Requires Employer login

**Request Body:**

```json
{
  "title": "Software Engineer",
    "location": "Remote",
    "start_date": "1712345678",
    "end_date": "1718945678",
    "schedule": [[["09:00", "17:00"]], null, null, null, null, null, null],
    "hourly_pay": 50,
    "description": "Develop and maintain software"
}
```
- **Response:**
```json
{
 "message": "Job posted successfully"
}
```
### Edit a Job
#### Endpoint: Post /api/jobs/edit/< id >

**Authentication:** Requires Employer login

**Request Body:**

```json
{
    "title": "Updated Job Title",
    "description": "Updated description",
    "start_date": "1712345678",
    "end_date": "1718945678",
    "location": "Updated Location",
    "hourly_pay": 60
}

```
- **Response:**
```json
{
 "message": "Job updated successfully"
}
```
### Delete a Job
#### Endpoint: Delete /api/jobs/delete/< id >

**Authentication:** Requires Employer login

- **Response:**
```json
{
 "message": "Job deleted successfully"
}
```
## Application
 ### Apply for a Job
#### Endpoint: 
**POST /api/apply/<employer_id>/<job_id>**

**Authentication:** Requires Employee login

**Response:**
- **Redirects to /employeeDashboard**

### Get Job Apllicants
#### Endpoint: GET /api/applicants

**Authentication:** Requires Employer login

- **Response:**
```json
{
    "1": {
        "job_id": "101",
        "application_status": "applied",
        "applied_at": "1712345678",
        "job_title": "Software Engineer",
        "applicant_name": "John Doe"
    }
}
```
## Employee Features
### Upload Calender
#### Endpoint: GET /api/emplyees/getCal

**Authentication:** Requires Employee login

 **Response:**

- **Redirects to /employeeDashboard**

## Security & Environment Configurations
- **Production Mode:**
  - Debug = False
  - CSRF_ENABLED = True
- **Development Mode:**
  - Debug = True
  - CSRF_ENABLED = True







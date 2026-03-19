from parse_timetable import Calendar
import mysql.connector
import pandas as pd
import datetime
from dotenv import load_dotenv
import os

load_dotenv()
db_password = os.getenv("DB_PWD")


params = {
    "host": "dbhost.cs.man.ac.uk",
    "user": "p30129tp",
    "password": db_password,
    "database": "2024_comp10120_y9"
}


class Comparison():
    def __init__(self, path="", calendar=None):
        if calendar == None:
            self.__employeeCal = Calendar(path)
        else:
            self.__employeeCal = calendar
    
        self.__employeeCal.parseData()
        self.__employeePairs = self.__employeeCal.getUnix()

        self.__employerCal = ""
        self.__safeTimes = {}
        self.__badJobs=[]
        self.__goodJobs = []
    
    def getEmployee(self):
        return self.__employeePairs

    def getGoodJobs(self):
        return self.__goodJobs

    def getBadJobs(self):
        return self.__badJobs
    

    def getEmployerTimes(self):
        self.__jobPairs = []
        self.__jobIDs = []
        query = f"SELECT * from employer_availability"
        with mysql.connector.connect(**params) as con:
            cur = con.cursor()
            cur.execute(query)
            times = cur.fetchall()
        # print(times)
        for record in times:
            self.__jobIDs.append(record[1])
            self.__jobPairs.append([record[2], record[3]])   
        return self.__jobPairs
    
    def compare(self):
        for employerPair in self.__jobPairs:
            employerInterval = pd.Interval(employerPair[0], employerPair[1])
            for employeePair in self.__employeePairs:
                employeeInterval = pd.Interval(employeePair[0], employeePair[1])
                job_id = self.__jobIDs[self.__jobPairs.index(employerPair)]
                if employerInterval.overlaps(employeeInterval):
                    # print("overlap found")
                    # print(f"employee from {datetime.datetime.fromtimestamp(employeePair[0])} to {datetime.datetime.fromtimestamp(employeePair[1])}")
                    # print(f"employer from {datetime.datetime.fromtimestamp(employerPair[0])} to {datetime.datetime.fromtimestamp(employerPair[1])}")
                    if job_id not in self.__badJobs:
                        self.__badJobs.append(job_id)

        for job in self.__jobIDs:
            if (job not in self.__badJobs) and (job not in self.__goodJobs):
                self.__goodJobs.append(job)
    
    def compareJobs(self):
        self.getEmployerTimes()
        self.getEmployee()
        self.compare()

    

if __name__ == '__main__':
    cal = Calendar('timetable/timetable_2.ics')
    comp = Comparison(calendar=cal)
    comp.compareJobs()
    badJobs = comp.getBadJobs()
    goodJobs = comp.getGoodJobs()
    print(f"bad jobs id: {badJobs}, good jobs id: {goodJobs}")
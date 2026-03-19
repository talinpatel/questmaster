from datetime import datetime, timedelta, timezone, date
import icalendar
from dateutil.rrule import *
import pytz
import time
import mysql.connector
import os
from dotenv import load_dotenv

load_dotenv()
db_password = os.getenv("DB_PWD")


params = {
    "host": "dbhost.cs.man.ac.uk",
    "user": "p30129tp",
    "password": db_password,
    "database": "2024_comp10120_y9"
}

#class for each calendar, attributes path, unixList and displayString
class Calendar():

    def __init__(self, calPath):
        self.__path = calPath
        self.__unixList = ""
        self.__displayString = ""

 
    def getUnix(self):
        return self.__unixList

    def getDisplayString(self):
        return self.__displayString


    def readCalendar(self, path):
        ''' Description: reads calendar file and gets the start and end times of each event later than today.
            Parameters: path to the ics file
            Return values: events - a dictionary containing the events and their respective start and end times. Used for viewing data to debug.
                           pairsList - a list of lists of start and end times, [[start1, end1],[start2, end2]...], not associated with events 
        '''
        icalfile = open(path, 'rb')
        gcal = icalendar.Calendar.from_ical(icalfile.read())
        events = {}
        pairsList = []
        for component in gcal.walk():
            if component.name == "VEVENT":
                summary = component.get('summary')
                startdt = component.get('dtstart').dt
                enddt = component.get('dtend').dt
                today = datetime.now().replace(microsecond=0)
                timezone = pytz.timezone("UTC")
                today = timezone.localize(today)

                if startdt > today:
                    if not summary in events.keys():
                        events[summary] = [[startdt, enddt]]
                    else:
                        events[summary].append([startdt, enddt])
                    pairsList.append([startdt, enddt])


        icalfile.close()
        return events, pairsList

    def display_data(self, upcoming):
        '''Description: takes dictionary and prints out each event and the start and end times
           Parameters: upcoming dictionary
           Return values: out - string to print to display data
        '''
        out = ""
        for x, y, in upcoming.items():
            for i in y:
                out += f"unavailability {x} start is {i[0]}\n"
                out += f"unavailability {x} end is {i[1]}\n"
        return out

    def unix_time(self, pairsList):
        '''Description: takes list of start and end times and turns them into unix times
           Parameters: pairsList - list of pairs of times
           Return values: unixPairsList - list of pairs of times in unix
        '''
        unixPairsList = []           
        for i in pairsList:
            pair = []
            for j in i:
                unixtime = time.mktime(j.timetuple())
                pair.append(unixtime)
            unixPairsList.append(pair)
        return unixPairsList

    def parseData(self):
        '''Description: calls other functions and returns the final unix list
           Parameters: none
           Return values: unixList - list of unix times.
        '''
        upcoming, pairsList = self.readCalendar(self.__path)
        displayString = self.display_data(upcoming)
        unixList = self.unix_time(pairsList)
        self.__unixList = unixList
        self.__displayString = displayString
    
    def getQuery(self, student_id):
        valuesQuery = ""
        for pair in self.__unixList:
            start= pair[0]
            end = pair[1]
            if pair == self.__unixList[-1]:
                valuesQuery += f"({student_id}, {start}, {end})"
            else:
                valuesQuery += f"({student_id}, {start}, {end}),"
        query = f"INSERT INTO employee_availability (student_id, start, end) VALUES {valuesQuery};"
        return query

    def toDB(self, query):
        with mysql.connector.connect(**params) as con:
            cur = con.cursor()
            cur.execute(query)
            con.commit()
            


if __name__ == '__main__':
    cal = Calendar('timetable/timetable_2.ics')
    cal.parseData()
    query = cal.getQuery(11575912) #my student id number
    cal.toDB(query)
    
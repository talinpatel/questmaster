import React, { useEffect, useState } from 'react';
import Header from "../components/EmployeeHeader";
import JobTile from "../components/jobTile";

export default function EmployeeDashboardPage({ user }){
    const [jobs, setJobs] = useState([]);
    const [isLoadingJobs, setLoadingJobs] = useState(true)

    useEffect(() => {
        if (jobs.length == 0) {
            fetch('/api/jobs')
                .then(res => res.json())
                .then(data => {
                    let jobArray = []
                    for (const [key, value] of Object.entries(data)) {
                        let object = value
                        object.job_id = key
                        jobArray.push(object)
                    }
                    setJobs(jobArray)})
                .catch(err => console.error("Error fetching jobs:", err))
        } else if (isLoadingJobs == true) {
            setLoadingJobs(false)
        }
    }, [jobs]);

    if (isLoadingJobs) {
        return (
            <>Loading...</>
        )
    } else {
        return (
            <>
                <Header />
                <div className="job-tiles">
                    {Object.values(jobs).length ? (
                        Object.values(jobs).map((job, index) => (
                            <JobTile 
                                key={index}
                                job_id={job.job_id}
                                jobTitle={job.title}
                                description={`Job at ${job.location}`}
                                location={job.location}
                                pay={job.hourly_pay || 'N/A'}
                                employer_id={job.employer_id}
                            />
                        ))
                    ) : (
                        <p>No jobs available</p>
                    )}
                </div>
            </>
        );
    }
}

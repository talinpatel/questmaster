import { useState, useEffect } from "react";
import Header from "../components/EmployerHeader";
import ApplicantsTile from "../components/ApplicantTile";
import JobsPostedTile from "../components/JobsPostedTile";
import "./EmployerDashboardPage.css";

export default function EmployerDashboardPage({ user }) {
  const [jobs, setJobs] = useState([]);
  const [employerJobs, setEmployerJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [isLoadingJobs, setLoadingJobs] = useState(true);
  const [isLoadingApplicants, setLoadingApplicants] = useState(true);

  const accept = id => {
    console.log(`Accepting ${id}`)
    fetch(`/api/accept/${id}`, {
      method: "post"
    })
      .then(() => setLoadingApplicants(true))
  }

  const reject = id => {
    fetch(`/api/reject/${id}`, {
      method: "post"
    })
      .then(() => setLoadingApplicants(true))
  }

  useEffect(() => {
    if (user !== null && isLoadingJobs) {
      fetch('/api/jobs')
        .then(res => res.json())
        .then(data => {
          setJobs(data);
          setLoadingJobs(false);
        })
        .catch(err => console.error("Error fetching jobs:", err));
    }
  }, [user, isLoadingJobs, jobs]);

  useEffect(() => {
    if (jobs && user !== null) {
      const jobArray = Object.entries(jobs).map(([jobId, job]) => ({ ...job, id: jobId }));
      setEmployerJobs(jobArray.filter(job => job.employer_id === parseInt(user.id)));
    }
  }, [jobs, user]);

  useEffect(() => {
    if (user !== null && isLoadingApplicants) {
      console.log('Loading applicants...')
      fetch('/api/applicants')
        .then(res => res.json())
        .then(data => {
          // Convert the object response to an array
          const applicantArray = Object.entries(data).map(([id, applicant]) => ({ ...applicant, id }));
          console.log(applicantArray)
          setApplicants(applicantArray);
          setLoadingApplicants(false)
        })
        .catch(err => console.error("Error fetching applicants:", err));
    }
  }, [user, isLoadingApplicants, applicants]);

  if (isLoadingJobs || isLoadingApplicants) {
    return (
      <>Loading...</>
    )
  } else {
    return (
      <>
        <Header />
        <div className="dashboard-container">


          <div className="recent-applicants-box">
            <h2 className="recent-applicants-heading">Recent Applicants</h2>
            <div className="recent-applicants">
              {applicants.filter(applicant => applicant.application_status !== 'accepted').length > 0 ? (
                applicants
                  .filter(applicant => applicant.application_status !== 'accepted')
                  .map((applicant, index) => (
                    <ApplicantsTile
                      key={applicant.id || index}
                      id={applicant.id}
                      name={applicant.applicant_name}
                      appliedAt={applicant.applied_at}
                      jobApplied={applicant.job_title}
                      student_id={applicant.student_id}
                      applicationStatus={applicant.application_status}
                      accept={accept}
                      reject={reject}
                      additional_info={applicant.additional_info}
                    />
                  ))
              ) : (
                <p>No recent applicants found.</p>
              )}
            </div>
          </div>


          <div className="recent-applicants-box">
            <h2 className="recent-applicants-heading">Jobs Posted</h2>
            <div className="recent-applicants">
              {employerJobs.length > 0 ? (
                employerJobs.map((job, index) => (
                  <JobsPostedTile
                    key={job.id || index}
                    id={job.id}
                    title={job.title}
                    startDate={job.start_date}
                    endDate={job.end_date}
                    description={job.description}
                    onDelete={(deletedId) => {
                      setEmployerJobs(prevJobs => prevJobs.filter(job => job.id !== deletedId));
                      setLoadingApplicants(true)
                    }}
                    onEdit={() => {
                      setLoadingJobs(true)
                      setLoadingApplicants(true)
                    }}
                  />
                ))
              ) : (
                <p>No jobs posted yet.</p>
              )}
            </div>
          </div>

          <div className="recent-applicants-box">
          <h2 className="recent-applicants-heading">Accepted Applicants</h2>
          <div className="recent-applicants">
            {applicants.filter(applicant => applicant.application_status === 'accepted').length > 0 ? (
              applicants
                .filter(applicant => applicant.application_status === 'accepted')
                .map((applicant, index) => (
                  <ApplicantsTile
                    key={applicant.id || index}
                    id={applicant.id}
                    name={applicant.applicant_name}
                    appliedAt={applicant.applied_at}
                    jobApplied={applicant.job_title}
                    applicationStatus={applicant.application_status}
                  />
                ))
            ) : (
              <p>No accepted applicants found.</p>
            )}
          </div>
        </div>


        </div>
      </>
    );
  }
}

import { useState, useEffect } from "react";
import Header from "../components/EmployeeHeader";
import ApplicantsTile from "../components/ApplicantTile";
import JobsPostedTile from "../components/JobsPostedTile";
import "./EmployerDashboardPage.css";
import JobPendingTile from "../components/JobPendingTile";
import JobAcceptedTile from "../components/JobAcceptedTile";

export default function JobStatus({ user }) {
    const [isLoadingApplicants, setLoadingApplicants] = useState(true)
    const [applicants, setApplicants] = useState(null)

    useEffect(() => {
      if (user !== null && isLoadingApplicants) {
        fetch('/api/applications')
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
    }, [isLoadingApplicants, user, applicants])

    if (isLoadingApplicants) {
      return (<>Loading...</>)
    } else {
      return (
        <>
          <Header />
          <div className="dashboard-container">

            <div className="jobs-box">
              <h2 className="recent-applicants-heading">Jobs Pending</h2>
              <div className="recent-applicants">
                {applicants.filter(applicant => applicant.application_status == 'applied').length > 0 ? (
                  applicants
                  .filter(applicant => applicant.application_status == 'applied')
                  .map((applicant, index) => (
                    <JobPendingTile 
                      jobTitle={applicant.job_title}
                      description={applicant.description}
                      location={applicant.location}
                      pay={applicant.hourly_pay}
                      id={applicant.id}
                      setLoadingApplicants={setLoadingApplicants}
                      key={index}
                    />
                  ))
                ) : (
                  <p>No applicants found</p>
                )}
              </div>
            </div>

            <div className="jobs-box">
              <h2 className="recent-applicants-heading">Jobs Accepted</h2>
              <div className="recent-applicants">
                {applicants.filter(applicant => applicant.application_status == 'accepted').length > 0 ? (
                  applicants
                  .filter(applicant => applicant.application_status == 'accepted')
                  .map((applicant, index) => (
                    <JobAcceptedTile 
                      jobTitle={applicant.job_title}
                      description={applicant.description}
                      location={applicant.location}
                      pay={applicant.hourly_pay}
                      setLoadingApplicants={setLoadingApplicants}
                      key={index}
                    />
                  ))
                ) : (
                  <p>No applicants found</p>
                )}
              </div>
            </div>
            
            <div className="jobs-box">
              <h2 className="recent-applicants-heading">Jobs Rejected</h2>
              <div className="recent-applicants">
                {applicants.filter(applicant => applicant.application_status == 'rejected').length > 0 ? (
                  applicants
                  .filter(applicant => applicant.application_status == 'rejected')
                  .map((applicant, index) => (
                    <JobAcceptedTile 
                      jobTitle={applicant.job_title}
                      description={applicant.description}
                      location={applicant.location}
                      pay={applicant.hourly_pay}
                      setLoadingApplicants={setLoadingApplicants}
                      key={index}
                    />
                  ))
                ) : (
                  <p>No applicants found</p>
                )}
              </div>
            </div>

          </div>
        </>
      );
    }
}

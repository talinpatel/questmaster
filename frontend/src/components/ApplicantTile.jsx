import React, { useState, useEffect } from "react";
import "./ApplicantTile.css";
import ApplicantInfoModal from "./ApplicantInfoModal";

export default function ApplicantsTile(props) {
  // Initialize local state with applicant data from props
  const [applicant, setApplicant] = useState({
    id: props.id,
    name: props.name,
    appliedAt: props.appliedAt,
    jobApplied: props.jobApplied,
    applicationStatus: props.applicationStatus,
    additional_info:props.additional_info,
  });
  const [showModal, setShowModal] = useState(false);

  // Sync local state if parent props change
  useEffect(() => {
    setApplicant({
      id: props.id,
      name: props.name,
      appliedAt: props.appliedAt,
      jobApplied: props.jobApplied,
      applicationStatus: props.applicationStatus,
      additional_info: props.additional_info,
    });
  }, [props]);

  // This callback will be triggered when the modal saves updates
  const handleApplicantSave = (updatedApplicant) => {
    setApplicant(updatedApplicant);
    if (props.onSave) {
      props.onSave(updatedApplicant);
    }
    setShowModal(false);
  };

  // Determine if the applicant is accepted (case-insensitive check)
  const isAccepted = applicant.applicationStatus &&
    applicant.applicationStatus.trim().toLowerCase() === "accepted";

  return (
    <article className="applicant-tile">
      <div className="applicant-header">
        <h2 className="applicant-name">{applicant.name}</h2>
        <div className="applicant-top-right">
          <span className="applicant-date">
            {new Date(applicant.appliedAt * 1000).toLocaleString()}
          </span>
          <button className="view-button" onClick={() => setShowModal(true)}>
            View
          </button>
        </div>
      </div>
      <p className="applicant-role">Job applied to: {applicant.jobApplied}</p>
      
      <ApplicantInfoModal
        show={showModal}
        onClose={() => setShowModal(false)}
        applicantId={applicant.id}
        name={applicant.name}
        job_title={applicant.jobApplied}
        application_status={applicant.applicationStatus}
        applied_at={applicant.appliedAt}
        accept={props.accept}
        reject={props.reject}
        onSave={handleApplicantSave}
        student_id={props.student_id}
        accepted={isAccepted}
        additional_info={applicant.additional_info}
      />
    </article>
  );
}

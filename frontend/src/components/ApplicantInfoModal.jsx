import React from 'react';
import './Modal.css';
import report_button from "/src/images/report-flag-icon.png";
import { NavLink } from "react-router-dom";

export default function ApplicantInfoModal({ 
  show, 
  onClose, 
  applicantId, 
  name, 
  job_title, 
  application_status, 
  applied_at, 
  additional_info, // New prop: additional info to display
  accept, 
  reject, 
  student_id,
  accepted  // New prop: indicates if the applicant is already accepted
}) {
  if (!show) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          &times;
        </button>
        <div>
          <div className="modal-header">
            <h2>{name}</h2>
            <NavLink 
              type="button" 
              to={`/ReportApplicant?id=${student_id}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="report-button" 
              onClick={() => console.log("Report clicked")}
            >
              <img src={report_button} alt="Report flag" className="report-icon" />
            </NavLink>
          </div>
          <p>Job applied to: {job_title}</p>
          <p>Status: {application_status}</p>
          <p>
            Applied At: {new Date(applied_at * 1000).toLocaleString()}
          </p>
          <p>Additional Info: {additional_info}</p>
        </div>
        {/* Render action buttons only if the applicant has not been accepted */}
        {!accepted && (
          <div className="button-container">
            <button className='accept-button' type="submit" onClick={() => accept(applicantId)}>
              Accept
            </button>
            <button className='reject-button' type="submit" onClick={() => reject(applicantId)}>
              Reject
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

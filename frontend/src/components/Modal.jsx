// Modal.jsx
import React, { useState } from "react";
import "./Modal.css";
import report_button from "/src/images/report-flag-icon.png";
import { NavLink } from "react-router-dom";

export default function Modal({ show, onClose, jobTitle, description, employer_id, job_id, isPending }) {
  if (!show) {
    return null;
  }

  const [textarea, setTextarea] = useState("");

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          &times;
        </button>
        <div className="modal-header">
          <h2 className="job-title">{jobTitle}</h2>
          <NavLink type="button" to={`/ReportJob?id=${job_id}`} target="_blank" rel="noopener noreferrer" className="report-button" onClick={() => console.log("Report clicked")}>
            <img src={report_button} alt="Report flag" className="report-icon" />
          </NavLink>
        </div>
        <p>{description}</p>
        {/* Render the additional info form only if this is not a pending job */}
        {!isPending && (
          <form action={`/api/apply/${employer_id}/${job_id}`} method="post">
            <label>Additional Information</label>
            <textarea
              name="additional_info"
              value={textarea}
              onChange={(e) => setTextarea(e.target.value)}
              placeholder="Any additional info you'd like to provide?"
            ></textarea>
            <button type="submit" className="job-more-info-button">
              Apply Now
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

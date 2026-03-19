// JobPendingTile.jsx
import React, { useState } from "react";
import Modal from "./Modal";
import "./JobStatusTiles.css";

export default function JobPendingTile(props) {
  const [showModal, setShowModal] = useState(false);
  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return (
    <>
      <article className="status-tile">
        <div className="job-header">
          <h1 className="job-tile-title">{props.jobTitle}</h1>
          <button className="withdraw-button" onClick={() => {
            fetch(`/api/withdraw/${props.id}`, {
              method: 'post'
            })
            .then(() => {
              props.setLoadingApplicants(true)
            })
          }}>Withdraw</button>
        </div>
        <div className="job-info">
          <p className="job-description">{props.description}</p>
          <p className="job-details">Location: {props.location}</p>
          <p className="job-details">Pay: £{props.pay}/hr</p>
        </div>
        <button onClick={openModal} className="more-info-button">
          More Info
        </button>
      </article>
      <Modal
        jobTitle={props.jobTitle}
        description={props.description}
        show={showModal}
        onClose={closeModal}
        employer_id={props.employer_id}
        job_id={props.job_id}
        isPending={true}  // This flag removes the extra form & Apply Now button
      />
    </>
  );
}

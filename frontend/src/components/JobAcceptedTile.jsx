import React, { useState } from "react";
import Modal from "./Modal";
import "./JobStatusTiles.css";

export default function JobAcceptedTile(props) {
  const [showModal, setShowModal] = useState(false);
  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return (
    <>
      <article className="status-tile">
        <div className="job-header">
          <h1 className="job-tile-title">{props.jobTitle}</h1>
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
        isPending={true}  // Set to true to hide extra info and Apply Now button, as in JobPendingTile
      />
    </>
  );
}

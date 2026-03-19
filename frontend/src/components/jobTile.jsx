import { Link, NavLink } from "react-router-dom"
import React, { useState } from "react";
import Modal from "./Modal";

export default function jobTile(props) {
    const [showModal, setShowModal] = useState(false);

    const openModal = () => setShowModal(true);
    const closeModal = () => setShowModal(false);

    return (
        <>
        <article className="job-tile">
            
            <h1 className='job-tile-title'>{props.jobTitle}</h1>

            <div className="job-info">
                <p className = "job-description">{props.description}</p>
                <p className = "job-details">Location: {props.location}</p>
                <p className = "job-details">Pay: £{props.pay}/hr</p>
            </div>

            <button onClick={openModal} className="job-more-info-button" to='/LoginSignup'>More Info</button>

            
        </article>
        <Modal jobTitle={props.jobTitle} description={props.description} show={showModal} onClose={closeModal} employer_id={props.employer_id} job_id={props.job_id} />
        </>
    )
}
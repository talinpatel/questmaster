import React, { useState, useEffect } from 'react';
import "./ApplicantTile.css";
import EditJobModal from './EditJobModal';

export default function JobsPostedTile(props) {
  // Initialize local state with the job data from props
  const [job, setJob] = useState({
    id: props.id,
    title: props.title,
    description: props.description,
    startDate: props.startDate,
    endDate: props.endDate,
    location: props.location,
    hourly_pay: props.hourly_pay
  });
  const [showEditModal, setShowEditModal] = useState(false);

  // Optional: sync local state if props change
  useEffect(() => {
    setJob({
      id: props.id,
      title: props.title,
      description: props.description,
      startDate: props.startDate,
      endDate: props.endDate,
      location: props.location,
      hourly_pay: props.hourly_pay
    });
  }, [props]);

  const handleEdit = () => {
    setShowEditModal(true);
  };

  const handleCloseModal = () => {
    setShowEditModal(false);
  };

  const handleSave = (updatedJob) => {
    const formData = new FormData();
    formData.append("title", updatedJob.title);
    formData.append("description", updatedJob.description);
    formData.append("start_date", updatedJob.startDate);
    formData.append("end_date", updatedJob.endDate);
    // Include the fields expected by your backend
    formData.append("location", updatedJob.location || "default-location");
    formData.append("hourly_pay", updatedJob.hourly_pay || "0");

    fetch(`/api/jobs/edit/${updatedJob.id}`, {
      method: 'POST',
      body: formData
    })
      .then(response => {
        if (response.ok) {
          return response.json();
        }
        throw new Error('Job update failed');
      })
      .then(data => {
        console.log("Job updated successfully:", data);
        // Update local state so the UI reflects the new job details
        setJob(updatedJob);
        props.onEdit();
      })
      .catch(error => {
        console.error("Error updating job:", error);
      });
  };

  const handleDelete = () => {
    fetch(`/api/jobs/delete/${job.id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    })
      .then(response => {
        if (response.ok) {
          return response.json();
        }
        throw new Error("Failed to delete job");
      })
      .then(data => {
        console.log("Job deleted:", data);
        if (props.onDelete) {
          props.onDelete(job.id);
        }
      })
      .catch(err => {
        console.error("Error deleting job:", err);
      });
  };

  return (
    <>
      <article className="applicant-tile">
        <div className="applicant-header">
          <h2 className="applicant-name">{job.title}</h2>
          <div className="applicant-top-right">
            <span className="applicant-date">
              {new Date(job.startDate * 1000).toLocaleDateString()} - {new Date(job.endDate * 1000).toLocaleDateString()}
            </span>
            <button className="view-button" onClick={handleEdit}>Edit</button>
            <button className="delete-button" onClick={handleDelete}>Delete</button>
          </div>
        </div>
        <p className="applicant-role">{job.description}</p>
      </article>
      <EditJobModal 
        show={showEditModal} 
        onClose={handleCloseModal} 
        job={job}
        onSave={handleSave}
      />
    </>
  );
}

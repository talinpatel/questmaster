import React, { useState } from 'react';
import './Modal.css'; // reusing our modal styling

export default function EditJobModal({ show, onClose, job, onSave }) {
  if (!show) return null;

  // Initialize state with the existing job details
  const [title, setTitle] = useState(job.title || '');
  const [description, setDescription] = useState(job.description || '');
  const [startDate, setStartDate] = useState(job.startDate || '');
  const [endDate, setEndDate] = useState(job.endDate || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Package the updated job info and pass it back via onSave
    onSave({ ...job, title, description, startDate, endDate });
    onClose();
  };
  
  

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          &times;
        </button>
        <h2>Edit Job Posting</h2>
        <form onSubmit={handleSubmit}>
          <label>Job Title</label>
          <input className='form-input'
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
          />

          <label>Description</label>
          <textarea className='form-textarea'
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
          />

          <label>Start Date</label>
          <input
            className="form-input"
            type="date"
            value={new Date(startDate * 1000).toISOString().split("T")[0]} // Convert Unix time to YYYY-MM-DD
            onChange={(e) => setStartDate(Math.floor(new Date(e.target.value).getTime() / 1000))} // Convert back to Unix time
          />


          <label>Start Date</label>
          <input
            className="form-input"
            type="date"
            value={new Date(endDate * 1000).toISOString().split("T")[0]} // Convert Unix time to YYYY-MM-DD
            onChange={(e) => setEndDate(Math.floor(new Date(e.target.value).getTime() / 1000))} // Convert back to Unix time
          />


          <button className='submit-button' type="submit">Save Changes</button>
        </form>
      </div>
    </div>
  );
}

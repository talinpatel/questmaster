import React, { useState } from "react";
import { useLocation } from "react-router-dom";

export default function ReportApplicant() {
  const [textarea, setTextarea] = useState("");
  const location = useLocation();

  const handleSubmit = (e) => {
    const urlParams = new URLSearchParams(location.search);
    const id = urlParams.get('id')
    e.preventDefault();
    let formData = new FormData()
    formData.append('description', document.getElementById("description").value)
    fetch(`/api/report/employee/${id}`, {
      body: formData,
      method: 'post'
    })
    setTextarea("");
  };

  return (
    <div
      style={{
        padding: "2rem",
        maxWidth: "800px",
        margin: "auto",
        fontFamily: "Arial, sans-serif",
        lineHeight: "1.6",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        Report applicant
      </h1>

      <form onSubmit={handleSubmit}>
        <textarea
          id='description'
          placeholder="Briefly describe your issues"
          value={textarea}
          onChange={(e) => setTextarea(e.target.value)}
          className="form-textarea"
          name="job_report"
        ></textarea>

        <button type="submit" className="submit-button">
          Submit
        </button>
      </form>
    </div>
  );
}

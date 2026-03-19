import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/EmployeeHeader";
import "./EmployerDashboardPage.css";
import "./TimetablePage.css"

export default function TimetablePage() {
    const inputFile = useRef(null)
    const navigate = useNavigate()

    return (
      <>
        <Header />
        <div className="timetable-dashboard-container">
          <div className="jobs-box">
            <h1 className="instructions-title">How do I upload my timetable?</h1>
            <div className="recent-applicants">                        <ul>
                            <li>Go to your university calendar / timetable page</li>
                            <li>Find the 'subscribe to calendar' button</li>
                            <li>Find the button to 'share' or export to 'other'</li>
                            <li>Enter the link into your browser and download the file</li>
                            <li>Click the upload calendar button in your homepage and select the file. It should end in '.ics'</li>
                            <li>Click 'upload'</li>
                        </ul>

            </div>
          </div>
        </div>

        <div className="timetable-dashboard-containers-buttons">
          <div className="jobs-box">
            <div className="recent-applicants">
                <button className='upload-timetable-button' onClick={() => {
                  inputFile.current.click();
                }}>Upload Timetable</button>
                <input id="timetable" name="timetable" type="file" ref={inputFile} style={{display: 'none'}} onChange={() => {
                  var formData = new FormData()
                  formData.append('file', document.getElementById("timetable").files[0])
                  fetch('/api/uploadtimetable', {
                    body: formData,
                    method: 'post'
                  })
                  .then(() => {
                    navigate('/')
                    })
                }} />
                <button className='remove-timetable-button' onClick={() => {
                  fetch('/api/deletetimetable', {
                    method: 'delete'
                  })
                  .then(() => {
                    navigate('/')
                  })
                }}>Remove Timetable</button>
            </div>
          </div>          
        </div>
      </>
    );
}

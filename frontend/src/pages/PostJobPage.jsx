import Header from "../components/EmployerHeader";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./editProfilePage.css";

export default function PostJobPage() {
  const [jobTitle, setJobTitle] = useState("");
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const navigate = useNavigate();

  // Each day now contains a "needed" flag and an array of timeSlots.
  const [weeklySchedule, setWeeklySchedule] = useState([
    { day: "Monday", needed: false, timeSlots: [{ startTime: "", endTime: "" }] },
    { day: "Tuesday", needed: false, timeSlots: [{ startTime: "", endTime: "" }] },
    { day: "Wednesday", needed: false, timeSlots: [{ startTime: "", endTime: "" }] },
    { day: "Thursday", needed: false, timeSlots: [{ startTime: "", endTime: "" }] },
    { day: "Friday", needed: false, timeSlots: [{ startTime: "", endTime: "" }] },
    { day: "Saturday", needed: false, timeSlots: [{ startTime: "", endTime: "" }] },
    { day: "Sunday", needed: false, timeSlots: [{ startTime: "", endTime: "" }] },
  ]);

  // Toggle the "needed" flag. If enabling and no timeSlots exist, initialize one.
  const handleNeededChange = (dayIndex) => {
    setWeeklySchedule((prevSchedule) => {
      const updated = [...prevSchedule];
      updated[dayIndex].needed = !updated[dayIndex].needed;
      if (updated[dayIndex].needed && updated[dayIndex].timeSlots.length === 0) {
        updated[dayIndex].timeSlots.push({ startTime: "", endTime: "" });
      }
      return updated;
    });
  };

  // Update a start time for a given day and time slot index.
  const handleStartTimeChange = (dayIndex, slotIndex, newTime) => {
    setWeeklySchedule((prevSchedule) => {
      const updated = [...prevSchedule];
      updated[dayIndex].timeSlots[slotIndex].startTime = newTime;
      return updated;
    });
  };

  // Update an end time for a given day and time slot index.
  const handleEndTimeChange = (dayIndex, slotIndex, newTime) => {
    setWeeklySchedule((prevSchedule) => {
      const updated = [...prevSchedule];
      updated[dayIndex].timeSlots[slotIndex].endTime = newTime;
      return updated;
    });
  };

  // Adds a new time slot for a given day.
  const handleAddTimeSlot = (dayIndex) => {
    setWeeklySchedule((prevSchedule) => {
      const updated = [...prevSchedule];
      updated[dayIndex].timeSlots.push({ startTime: "", endTime: "" });
      return updated;
    });
  };

  // Handle form submission.
  const handleSubmit = (e) => {
    e.preventDefault();
    const jobData = {
      "title": jobTitle,
      "location": location,
      "start_date": new Date(startDate).getTime() / 1000,
      "end_date": new Date(endDate).getTime() / 1000,
      "hourly_pay": hourlyRate,
      "description": jobDescription,
      "schedule": weeklySchedule.map(day => day.timeSlots.map(timeSlot => timeSlot.startTime == "" || timeSlot.endTime == "" ? null : [timeSlot.startTime, timeSlot.endTime]))
    };
    fetch("/api/jobs/post", {
      method: "POST",
      body: JSON.stringify(jobData),
      headers: {
        "Content-Type": "application/json"
      }
    }).then(() => navigate("/"))
  };

  return (
    <>
      <Header />
      <div className="profile-container">
        <div className = "job-form-container">
        <div className="form-container">
          <h2 className="profile-title">Job Details</h2>
          <p className="profile-subtitle">
            Fill out the form below to create a new job listing
          </p>
          <form onSubmit={handleSubmit}>
            {/* Job Title */}
            <div className="form-group">
              <label className="form-label">Job Title</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="form-input"
              />
            </div>

            {/* Location */}
            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="form-input"
              />
            </div>

            {/* Start Date */}
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="form-input"
              />
            </div>

            {/* End Date */}
            <div className="form-group">
              <label className="form-label">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="form-input"
              />
            </div>

            {/* Weekly Schedule */}
            <div className="form-group">
                <label className="form-label">Weekly Schedule</label>
                <div className="weekly-schedule">
                {weeklySchedule.map((dayObj, dayIndex) => (
                <div key={dayObj.day} className="day-container">
                    <label className="day-label">
                    <input
                        type="checkbox"
                        checked={dayObj.needed}
                        onChange={() => handleNeededChange(dayIndex)}
                    />
                    {dayObj.day}
                    </label>

                    {dayObj.needed && (
                    <div className="time-slots">
                        {/* Headers row for Start/End Time */}
                        <div className="time-slot-headers">
                        <span>Start Time</span>
                        <span>End Time</span>
                        </div>

                        {dayObj.timeSlots.map((slot, slotIndex) => (
                        <div key={slotIndex} className="time-slot">
                            <input
                            type="time"
                            value={slot.startTime}
                            onChange={(e) =>
                                handleStartTimeChange(dayIndex, slotIndex, e.target.value)
                            }
                            className="form-input"
                            />
                            <input
                            type="time"
                            value={slot.endTime}
                            onChange={(e) =>
                                handleEndTimeChange(dayIndex, slotIndex, e.target.value)
                            }
                            className="form-input"
                            />
                        </div>
                        ))}
                        <button
                        type="button"
                        onClick={() => handleAddTimeSlot(dayIndex)}
                        className="add-time-btn"
                        >
                        Add Time
                        </button>
                    </div>
                    )}
                </div>
                ))}

                </div>
            </div>


            {/* Hourly Rate */}
            <div className="form-group">
              <label className="form-label">Hourly rate (£)</label>
              <input
                type="text"
                placeholder="How much you pay per hour"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
                className="form-input"
              />
            </div>

            {/* Job Description */}
            <div className="form-group">
              <label className="form-label">Job Description</label>
              <textarea
                placeholder="Briefly describe any useful experience or any relevant qualifications needed"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="form-textarea"
              ></textarea>
            </div>

            {/* Submit */}
            <button type="submit" className="submit-button">
              Submit
            </button>
          </form>
        </div>
        </div>
      </div>
    </>
  );
}

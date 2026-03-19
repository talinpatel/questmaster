import "./HomePage.css";
import logo_icon from "/src/images/logo.png";
import hero_image from "/src/images/Hero1.png";
import { NavLink } from "react-router-dom";

export default function HomePage() {
  return (
    <div 
      className="home-page-container" 
      style={{ backgroundImage: `url(${hero_image})` }} // Moved here
    >
      <div className="top-row">
        <div className="title-and-logo">
          <h1 className="home-title">QuestMaster</h1>
          <img className="logo-image" src={logo_icon} alt="Logo" />
        </div>
      </div>

      {/* Remove background from content-wrap */}
      <div className="content-wrap">
        <div className="content-row">
          <div className="text-section">
            <h2 className="about-title">
              Did you know that 55% of uni students are working a job?
            </h2>
            <h2 className="about-subtitle">What about you?</h2>
            <p>
              If you're not, then we've got you covered. We are an independent job
              hosting platform that is made by students, for students. We help you
              find jobs that work within your busy lifestyle.
            </p>
            <p>
              If you are, then we'll find you a job that fits better to your schedule.
              No more skipping lectures for your manager.
            </p>
            <p>
              If you're an employer then sign up now to publish your job postings
              to our wide user base. We do the hard work to find applicants so you
              don't have to.
            </p>
          </div>

          <div className="image-section">
            <NavLink to="/SignupPage" className="home-login-btn">
              Sign Up Now
            </NavLink>
            <NavLink to="/LoginSignup" className="home-signup-btn">
              Login
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

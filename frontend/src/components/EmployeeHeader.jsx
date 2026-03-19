import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <nav className="nav-bar">
        <div className="left-section">
          <NavLink to="/" className="title">
            QuestMaster
          </NavLink>
        </div>

        <div className="right-section">
        <NavLink to="/TimetablePage" className="btn green-btn">
            Upload Timetable
          </NavLink>
          <NavLink to="/JobStatus" className="btn green-btn">
            Job Status
          </NavLink>
          <NavLink to="/EditProfilePage" className="btn green-btn">
            Edit profile
          </NavLink>
          <NavLink to="/" className="btn green-btn">
           Dashboard
          </NavLink>
          <a href="/logout" className="btn white-btn">
            Logout
          </a>
        </div>
      </nav>
    </header>
  );
}

import { Link, NavLink } from "react-router-dom"

export default function Header() {

    return (
        <header>
        <nav className="nav-bar">
        <div className="left-section">
            <NavLink to="/EmployerDashboard" className="title">
            QuestMaster
            </NavLink>
        </div>

        <div className="right-section">
            <NavLink to="/PostJobPage" className="btn green-btn">
            Post Job
            </NavLink>
            <NavLink to="/EditProfileEmployerPage" className="btn green-btn">
            Edit Profile
            </NavLink>
            <NavLink to="/EmployerDashboard" className="btn green-btn">
            Dashboard
            </NavLink>
            <a href="/logout" className="btn white-btn">
            Logout
            </a>
        </div>
        </nav>
        </header>
    )

}
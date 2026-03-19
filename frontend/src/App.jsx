import { Routes, Route, useLocation, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import EditProfilePage from "./pages/editProfilePage"
import EmployeeDashboardPage from "./pages/employeeDashboardPage"
import LoginSignup from "./pages/LoginSignup";
import SignupPage from "./pages/SignupPage";
import EmployerDashboardPage from "./pages/EmployerDashboardPage"
import PostJobPage from "./pages/PostJobPage"
import EditProfileEmployerPage from "./pages/EditProfileEmployerPage"
import HomePage from "./pages/HomePage";
import Footer from "./components/Footer";
import TermsOfService from "./pages/TermsOfServicePage";
import PrivacyPolicy from "./pages/PrivacyPolicyPage";
import About from "./pages/AboutPage";
import Help from "./pages/HelpPage";
import ReportJob from "./pages/ReportJobPage";
import ReportApplicant from "./pages/ReportApplicantPage";
import JobStatus from "./pages/JobStatusPage";
import TimetablePage from "./pages/TimetablePage";


export default function App(){
    const [user, setUser] = useState(null)
    const navigate = useNavigate()
    const location = useLocation()
    const [isLoading, setLoading] = useState(true)

    useEffect(() => {
        if (location.pathname !== '/LoginSignup' && location.pathname !== '/SignupPage' && user == null) {
          fetch('/api/getuser')
            .then(res => res.json())
            .then(user => {
              setUser(user);
              setLoading(false);
            })
            .catch(err => {
              console.error("Error getting user:", err);
              setLoading(false);
            });
        } else if (location.pathname === '/LoginSignup' || location.pathname === '/SignupPage') {
          setLoading(false);
        }
      }, [user, location.pathname, navigate]);
      

    useEffect(() => {
        // If a user is authenticated (user exists and is non-empty)
        // and is on a non‑dashboard route, then redirect them to their dashboard.
        if (
          user && Object.keys(user).length > 0 &&
          (location.pathname === "/" || location.pathname === "/LoginSignup" || location.pathname === "/SignupPage")
        ) {
          if (user.role === "employee") {
            navigate("/employeeDashboard");
          } else if (user.role === "employer") {
            navigate("/EmployerDashboard");
          }
        }
      }, [user, location.pathname, navigate]);
    
    if (isLoading) {
        return (<>Loading...</>)
    } else {
        return (
            <div className="app-container">
                <div className="content-wrap">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/LoginSignup" element={<LoginSignup />} />
                        <Route path="/SignupPage" element={<SignupPage />} />
                        <Route path="/employeeDashboard" element={<EmployeeDashboardPage />} />
                        <Route path="/EmployerDashboard" element={<EmployerDashboardPage user={user} />} />

                        <Route path="/EditProfilePage" element={<EditProfilePage user={user}/>} />
                        <Route path="/PostJobPage" element={<PostJobPage />} />
                        <Route path="/EditProfileEmployerPage" element={<EditProfileEmployerPage />} />
                        <Route path="/TermsOfService" element={<TermsOfService />} />
                        <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
                        <Route path="/About" element={<About />} />
                        <Route path="/Help" element={<Help />} />
                        <Route path="/ReportJob" element={<ReportJob />} />
                        <Route path="/ReportApplicant" element={<ReportApplicant />} />
                        <Route path="/JobStatus" element={<JobStatus user={user} />} />
                        <Route path="/TimetablePage" element={<TimetablePage />} />

                    </Routes>
                </div>
                <Footer />
            </div>
        )
    }
}
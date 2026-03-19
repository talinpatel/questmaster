import { Link } from "react-router-dom";
import "./LoginSignup.css";
import { NavLink } from "react-router-dom";
import email_icon from "/src/images/email.png";
import password_icon from "/src/images/password.png";

const LoginSignup = () => {
    return (
        <div className="auth-page">
            <div className="container">
                <form method="post" action="/api/login">
                    <div className="auth-header">
                        <div className="back-home">
                            <NavLink to="/" className="back-home-link">← Home</NavLink>
                        </div>
                        <div className="title">QuestMaster</div>
                        <div className="underline"></div>
                    </div>
                    
                    <div className="welcome-text">
                        <h2>Welcome back</h2>
                        <p>Please enter your details</p>
                    </div>

                    <div className="inputs">
                        <div className="input-group">
                            <label htmlFor="email">UoM Email</label>
                            <div className="input">
                                <img src={email_icon} alt=""/>
                                <input type="email" id="email" name="email" />
                            </div>
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <div className="input">
                                <img src={password_icon} alt=""/>
                                <input type="password" id="password" name="password" />
                            </div>
                        </div>
                    </div>

                    <button className="auth-button" type="submit">Login</button>
                    
                    <div className="auth-link">
                        Don't have an account? <Link to="/SignupPage" className="highlight">Sign up</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginSignup;

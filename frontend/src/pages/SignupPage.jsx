import { Link } from "react-router-dom";
import "./LoginSignup.css";
import { NavLink } from "react-router-dom";
import user_icon from "/src/images/person.png";
import email_icon from "/src/images/email.png";
import password_icon from "/src/images/password.png";

const SignupPage = () => {
    return (
        <div className="auth-page">
            <div className="container">
                <form method="post" action="/api/signup">
                    <div className="auth-header">
                        <div className="back-home">
                            <NavLink to="/" className="back-home-link">← Home</NavLink>
                        </div>
                        <div className="title">QuestMaster</div>
                        <div className="underline"></div>
                    </div>
                    
                    <div className="welcome-text">
                        <h2>Create an account</h2>
                        <p>Please enter your details to register</p>
                    </div>

                    <div className="inputs">
                        <div className="input-group">
                            <label htmlFor="name">Name</label>
                            <div className="input">
                                <img src={user_icon} alt=""/>
                                <input type="text" id="name" name="name" />
                            </div>
                        </div>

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

                    <button className="auth-button" type="submit">Sign Up</button>
                    
                    <div className="auth-link">
                        Already have an account? <Link to="/LoginSignup" className="highlight">Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SignupPage;
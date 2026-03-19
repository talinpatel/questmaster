import Header from "../components/EmployeeHeader";
import { useState, useEffect } from "react";
import './editProfilePage.css';

export default function EditProfilePage(props) {
    if (!props.user) {
        return <>Loading...</>;
    }
    
    const [name, setName] = useState(props.user.name);
    const [email, setEmail] = useState(props.user.email);
    const [phone, setPhone] = useState(props.user.mobile_number);
    const [textarea, setTextarea] = useState("");

    useEffect(() => {
        fetch("/api/employees/cv")
            .then(response => response.json())
            .then(data => {
                if (data.cv) {
                    setTextarea(data.cv);
                }
            })
            .catch(error => {
                console.error("Error fetching CV:", error);
            });
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("mobile_number", phone);
        formData.append("mini_cv", textarea);
        
        fetch("/api/employees/edit", {
            method: "POST",
            body: formData,
        })
        .then(response => {
            if (response.redirected) {
                window.location.href = response.url;
            }
        })
        .catch(error => {
            console.error("Error updating profile:", error);
        });
    };

    const handleDelete = (e) => {
        e.preventDefault();
        fetch("/api/delete", {
            method: "POST"
        })
        .then(response => {
            if (response.ok) {
                window.location.href = "/LoginSignup";
            } else {
                console.error("Failed to delete account");
            }
        })
        .catch(error => {
            console.error("Error deleting account:", error);
        });
    };

    return (
        <>
            <Header />
            <div className="job-form-container">
                <div className="form-container">
                    <h2 className="profile-title">Hello {name}</h2>
                    <p className="profile-subtitle">Edit your account details here</p>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="form-input"
                                name="name"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-input"
                                name="email"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Mobile Number</label>
                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="form-input"
                                name="mobile_number"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Mini CV</label>
                            <textarea
                                placeholder="Briefly describe your experience or any relevant qualifications"
                                value={textarea}
                                onChange={(e) => setTextarea(e.target.value)}
                                className="form-textarea"
                                name="mini_cv"
                            ></textarea>
                        </div>

                        <button type="submit" className="submit-button">
                            Submit
                        </button>
                    </form>
                </div>
            </div>

            <div className="job-form-container">
                <div className="form-container">
                    <h2 className="delete-title">Delete Account</h2>
                    <p className="profile-subtitle">Click this button only if you want to delete your account permanently</p>
                    <form onSubmit={handleDelete}>
                        <button type="submit" className="delete-profile-button">
                            Delete
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

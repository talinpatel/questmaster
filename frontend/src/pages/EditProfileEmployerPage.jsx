import { useState, useEffect } from "react";
import Header from "../components/EmployerHeader";
import './editProfilePage.css';

export default function EditProfileEmployerPage(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    useEffect(() => {
        fetch("/api/getuser")
            .then(response => response.json())
            .then(data => {
                if (data) {
                    setName(data.name);
                    setEmail(data.email);
                    setPhone(data.mobile_number || data.phone || '');
                }
            })
            .catch(error => console.error("Error fetching user data:", error));
    }, []);
    
    // Handle form submission and send data to the edit_employer API endpoint
    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("mobile_number", phone);

        fetch("/api/employers/edit", {
            method: "POST",
            body: formData,
        })
        .then(response => {
            if(response.ok){
                window.location.href = "/";
            } else {
                console.error("Error updating profile.");
            }
        })
        .catch(error => console.error("Error editing profile:", error));
    };

    // New function to handle account deletion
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
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Mobile Number</label>
                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="form-input"
                                placeholder="Enter mobile number"
                            />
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

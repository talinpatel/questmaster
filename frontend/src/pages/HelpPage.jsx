export default function TermsOfService() {
    return (
        <div style={{ padding: "2rem", maxWidth: "800px", margin: "auto", fontFamily: "Arial, sans-serif", lineHeight: "1.6" }}>
            <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Questmaster FAQ</h1>
            
            <section>
            <h2>How do I upload my calendar?</h2>
                        <ul>
                            <li>Go to your university calendar / timetable page</li>
                            <li>Find the 'subscribe to calendar' button</li>
                            <li>Find the button to 'share' or export to 'other'</li>
                            <li>Enter the link into your browser and download the file</li>
                            <li>Click the upload calendar button in your homepage and select the file. It should end in '.ics'</li>
                            <li>Click 'upload'</li>
                        </ul>
                    <h2>How do I apply for a job?</h2>
                        <ul>
                            <li>Select the job you would like to apply for from the employee homepage</li>
                            <li>Upload your mini cv if you'd like.</li>
                            <li>Click Apply</li>
                        </ul>
                    <h2>How do I delete my account?</h2>
                        <ul>
                            <li>Go to account settings</li>
                            <li>Click 'delete account'</li>
                            <li>Your account is now deleted</li>
                        </ul>
                    <h2>Is my data still stored when I delete my account?</h2>
                        <ul>
                            <li>All data associated with your account is deleted when you remove your account except for reports</li>
                            <li>This is to protect our user base and ensure that proper action can be taken against ToS violations</li>
                            <li>If you'd like to know more about what data is stored, please visit our privacy policy at the bottom of the page.</li>
                        </ul>
            </section>

        </div>
    );
}

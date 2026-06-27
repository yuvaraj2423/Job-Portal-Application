import { NavLink } from "react-router-dom";

export default function UserDashboard() {

    const username =
        localStorage.getItem("username");

    return (

        <div className="container py-5">

            <h2>
                Welcome, {username}
            </h2>

            <p className="text-muted">
                User Dashboard
            </p>

            <div className="mt-4">

                <NavLink
                    to="/jobs"
                    className="btn btn-primary me-2"
                >
                    Browse Jobs
                </NavLink>
<br /><br />
                <NavLink
                    to="/my-applications"
                    className="btn btn-success"
                >
                    My Applications
                </NavLink>

<br /><br />
                <NavLink 
                    to="/upload-resume"
                    className="btn btn-success me-2"
                >
                    Upload Resume
                </NavLink>

            </div>

        </div>

    );
}
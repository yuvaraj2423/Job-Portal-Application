 import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function AdminDashboard() {
    const [applications, setApplications] = useState([]);
    const [stats, setStats] = useState({
        total_jobs: 0,
        total_users: 0,
        total_applications: 0,
    });

    useEffect(() => {

        fetch(
            "http://127.0.0.1:8000/admin-stats/"
        )
            .then((response) =>
                response.json()
            )
            .then((data) =>
                setStats(data)
            )
            .catch((error) =>
                console.error(error)
            );

            fetch(
                "http://127.0.0.1:8000/recent-applications/"
            )
                .then((response) =>
                    response.json()
                )
                .then((data) =>
                    setApplications(data)
                )
                .catch((error) =>
                    console.error(error)
                );

    }, []);

    return (

        <div className="container py-5">

            <h2 className="mb-4">
                Admin Dashboard
            </h2>

            <div className="row">

                <div className="col-md-4">

                    <div className="card p-3 mb-3">

                        <h5>Total Jobs</h5>

                        <h2>
                            {stats.total_jobs}
                        </h2>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card p-3 mb-3">

                        <h5>Total Users</h5>

                        <h2>
                            {stats.total_users}
                        </h2>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card p-3 mb-3">

                        <h5>
                            Total Applications
                        </h5>

                        <h2>
                            {stats.total_applications}
                        </h2>

                    </div>

                </div>

            </div>

            <div className="mt-4">

                <NavLink
                    to="/create-job"
                    className="btn btn-success me-2"
                >
                    Create Job
                </NavLink>

                <NavLink
                    to="/jobs"
                    className="btn btn-primary"
                >
                    Manage Jobs
                </NavLink>

                <NavLink
                    to="/admin-applications"
                    className="btn btn-warning ms-2"
                >
                    Manage Applications
                </NavLink>

            </div>

            <hr className="my-4" />

<h3>
    Recent Applications
</h3>

<table className="table table-bordered mt-3">

    <thead>
        <tr>
            <th>Applicant</th>
            <th>Job</th>
            <th>Company</th>
            <th>Applied On</th>
        </tr>
    </thead>

    <tbody>

        {applications.map((app) => (

            <tr key={app.id}>

                <td>
                    {app.applicant}
                </td>

                <td>
                    {app.job_title}
                </td>

                <td>
                    {app.company}
                </td>

                <td>
                    {new Date(
                        app.applied_on
                    ).toLocaleDateString()}
                </td>

            </tr>

        ))}

    </tbody>

</table>

        </div>
    );
}


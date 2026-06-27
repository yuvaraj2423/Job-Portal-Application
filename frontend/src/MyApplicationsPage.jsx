import React, { useEffect, useState } from "react";
import "./MyApplicationsPage.css";

export default function MyApplicationsPage() {

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const userId =
        localStorage.getItem("userId");

    useEffect(() => {

        fetch(
            `http://127.0.0.1:8000/my-applications/${userId}/`
        )
            .then((response) =>
                response.json()
            )
            .then((data) => {

                setApplications(data);
                setLoading(false);

            })
            .catch((error) => {

                console.error(error);
                setLoading(false);

            });

    }, [userId]);

    return (

        <div className="container py-5">

            <h2 className="mb-4">
                My Applications
            </h2>

            {loading ? (

                <p>Loading...</p>

            ) : applications.length === 0 ? (

                <div className="alert alert-warning">
                    No Applications Found
                </div>

            ) : (

                <table className="table table-bordered table-striped">

                    <thead>

                        <tr>
                            <th>Job Title</th>
                            <th>Company</th>
                            <th>Location</th>
                            <th>Salary</th>
                            {/* <th>Applied On</th> */}
                            <th>Status</th>
                            <th>Applied On</th>
                        </tr>

                    </thead>

                    <tbody>

                        {applications.map(
                            (app) => (
                                <tr key={app.id}>

                                    <td>
                                        {app.job_title}
                                    </td>

                                    <td>
                                        {app.company}
                                    </td>

                                    <td>
                                        {app.location}
                                    </td>

                                    <td>
                                        {app.salary}
                                    </td>

                                    {/* <td>
                                        {new Date(
                                            app.applied_on
                                        ).toLocaleDateString()}
                                    </td> */}

                                    <td>{app.status}</td>

                                        
    
                                    <td>
                                        {new Date(
                                            app.applied_on
                                        ).toLocaleDateString()}
                                    </td>

                                </tr>
                            )
                        )}

                    </tbody>

                </table>

            )}

        </div>
    );
}
import React, { useEffect, useState } from "react";
import {
    useNavigate,
    NavLink,
    Navigate,
} from "react-router-dom";

import "./JobList.css";

export default function JobList() {

    const navigate = useNavigate();

    const token = localStorage.getItem("access");

    if (!token) {
        return <Navigate to="/login" />;
    }

    const username =
        localStorage.getItem("username");

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    function logout() {

        localStorage.clear();

        navigate("/login");
    }

    useEffect(() => {

        async function getJobs() {

            try {

                const response = await fetch(
                    "http://127.0.0.1:8000/jobs/"
                );

                const data =
                    await response.json();

                setJobs(
                    Array.isArray(data)
                        ? data
                        : []
                );

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }
        }

        getJobs();

    }, []);

    async function handleDelete(jobId) {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this job?"
            );

        if (!confirmDelete) {
            return;
        }

        try {

            const response =
                await fetch(
                    `http://127.0.0.1:8000/delete-job/${jobId}/`,
                    {
                        method: "DELETE",
                    }
                );

            const data =
                await response.json();

            alert(data.message);

            if (response.ok) {

                setJobs((prevJobs) =>
                prevJobs.filter(
                    (job) => job.id !== jobId
                )
            );
            }

        } catch (error) {

            console.error(error);

            alert("Server Error");
        }
    }

const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase())
);

    return (
 

        <div className="job-page">

            {/* Header */}

            <header className="header">

                <div className="container">

                    <div className="header-content">

                        <h2 className="logo">
                            GetJob
                        </h2>

                        <nav className="nav-menu">

                            <NavLink to="/jobs">
                                Jobs
                            </NavLink>

                            <NavLink to="/my-applications">
                                My Applications
                            </NavLink>

                        </nav>

                        <div className="user-section">

                            <span>
                                Hello, {username}
                            </span>

                            <div className="user-avatar">
                                {username?.charAt(0).toUpperCase()}
                            </div>

                            <button
                                className="btn btn-danger ms-3"
                                onClick={logout}
                            >
                                Logout
                            </button>

                        </div>

                    </div>

                </div>

            </header>

            {/* Main */}

            <main className="container py-5">

                <div className="mb-4">

                    <h2 className="fw-bold">
                        Recommended Jobs
                    </h2>

                    <p className="text-muted">
                        Jobs based on your profile and preferences
                    </p>

                     <input
                        type="text"
                        className="form-control mt-3"
                        placeholder="Search by title, company or location"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                    <p className="text-muted mt-2">
                        {filteredJobs.length} Jobs Found
                    </p>

                </div>

                {loading ? (

                    <div className="text-center">
                        Loading Jobs...
                    </div>

                ) : filteredJobs.length === 0 ? (

                    <div className="alert alert-warning">
                          No Matching Jobs Found
                    </div>

                ) : (

                     filteredJobs.map((job) => (

                        // <div
                        //     key={job.id}
                        //     className="card p-3 mb-3"
                        // >

                        <div
                            key={job.id}
                            className="card p-3 mb-3 job-card"
                        >

                            {/* <h4 className="text-primary">
                                {job.title}
                            </h4> */}

                            <h4 className="job-title"></h4>

                            <p>
                                {job.company}
                            </p>

                            <small className="text-muted">

                                {new Date(
                                    job.posted_on
                                ).toLocaleDateString()}

                            </small>

                            <div className="mt-3">

                                <span className="badge bg-secondary me-2">
                                    📍 {job.location}
                                </span>

                                <span className="badge bg-success me-2">
                                    💰 {job.salary_range}
                                </span>

                            </div>

                            <div className="text-end mt-3">

                                {/* <NavLink
                                    to={`/apply/${job.id}`}
                                    className="btn btn-primary"
                                >
                                    Apply
                                </NavLink> */}

                                <NavLink
                                    to={`/job-details/${job.id}`}
                                    className="btn btn-primary"
                                >
                                    View Details
                                </NavLink>

                                <NavLink
                                    to={`/edit-job/${job.id}`}
                                    className="btn btn-warning ms-2"
                                >
                                    Edit
                                </NavLink>

                                <button
                                    className="btn btn-danger ms-2"
                                    onClick={() =>
                                        handleDelete(job.id)
                                    }
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))
                )}

            </main>

            {/* Footer */}

            <footer className="footer">

                <div className="container text-center">

                    © 2026 GetJob | All Rights Reserved

                </div>

            </footer>

        </div>
    );
}
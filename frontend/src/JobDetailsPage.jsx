import React, {
    useEffect,
    useState
} from "react";

import {
    useParams,
    NavLink
} from "react-router-dom";

export default function JobDetailsPage() {

    const { jobId } =
        useParams();

    const [job, setJob] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        fetch(
            `http://127.0.0.1:8000/job-details/${jobId}/`
        )
            .then((response) =>
                response.json()
            )
            .then((data) => {

                setJob(data);
                setLoading(false);

            })
            .catch((error) => {

                console.error(error);
                setLoading(false);

            });

    }, [jobId]);

    if (loading) {
        return <h3>Loading...</h3>;
    }

    return (

        <div className="container py-5">

            <NavLink
                to="/jobs"
                className="btn btn-secondary mb-3"
            >
                Back
            </NavLink>

            <div className="card p-4">

                <h2>
                    {job.title}
                </h2>

                <h5>
                    {job.company}
                </h5>

                <p>
                    📍 {job.location}
                </p>

                <p>
                    💰 {job.salary_range}
                </p>

                <p>
                    Posted:
                    {" "}
                    {new Date(
                        job.posted_on
                    ).toLocaleDateString()}
                </p>

                <NavLink
                    to={`/apply/${job.id}`}
                    className="btn btn-primary"
                >
                    Apply Now
                </NavLink>

            </div>

        </div>

    );
}
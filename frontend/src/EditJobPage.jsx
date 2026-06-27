import React, {
    useEffect,
    useState
} from "react";

import {
    useParams,
    useNavigate
} from "react-router-dom";

export default function EditJobPage() {

    const { jobId } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] =
        useState({
            title: "",
            description: "",
            company: "",
            location: "",
            salary_range: ""
        });

    const [message, setMessage] =
        useState("");

    useEffect(() => {

        fetch(
            "http://127.0.0.1:8000/jobs/"
        )
            .then(res => res.json())
            .then(data => {

                const job =
                    data.find(
                        item =>
                            item.id === Number(jobId)
                    );

                if (job) {
                    setFormData(job);
                }

            });

    }, [jobId]);

    function handleChange(e) {

        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value
        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const response =
                await fetch(
                    `http://127.0.0.1:8000/edit-job/${jobId}/`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type":
                                "application/json"
                        },
                        body: JSON.stringify(
                            formData
                        )
                    }
                );

            const data =
                await response.json();

            setMessage(data.message);

            if (response.ok) {

                setTimeout(() => {

                    navigate("/jobs");

                }, 1000);

            }

        } catch (error) {

            console.error(error);

            setMessage(
                "Server Error"
            );

        }

    }

    return (

        <div className="container py-5">

            <div className="card p-4">

                <h2>Edit Job</h2>

                <form
                    onSubmit={
                        handleSubmit
                    }
                >

                    <div className="mb-3">
                        <label>
                            Job Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={
                                formData.title
                            }
                            onChange={
                                handleChange
                            }
                            className="form-control"
                        />
                    </div>

                    <div className="mb-3">
                        <label>
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={
                                formData.description
                            }
                            onChange={
                                handleChange
                            }
                            className="form-control"
                        />
                    </div>

                    <div className="mb-3">
                        <label>
                            Company
                        </label>

                        <input
                            type="text"
                            name="company"
                            value={
                                formData.company
                            }
                            onChange={
                                handleChange
                            }
                            className="form-control"
                        />
                    </div>

                    <div className="mb-3">
                        <label>
                            Location
                        </label>

                        <input
                            type="text"
                            name="location"
                            value={
                                formData.location
                            }
                            onChange={
                                handleChange
                            }
                            className="form-control"
                        />
                    </div>

                    <div className="mb-3">
                        <label>
                            Salary
                        </label>

                        <input
                            type="text"
                            name="salary_range"
                            value={
                                formData.salary_range
                            }
                            onChange={
                                handleChange
                            }
                            className="form-control"
                        />
                    </div>

                    <button
                        className="btn btn-warning"
                    >
                        Update Job
                    </button>

                </form>

                <p className="mt-3">
                    {message}
                </p>

            </div>

        </div>

    );
}
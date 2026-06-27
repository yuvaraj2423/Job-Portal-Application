import React, { useState } from "react";

export default function CreateJobPage() {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        company: "",
        location: "",
        salary_range: "",
        created_by: 1
    });

    const [message, setMessage] = useState("");

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/create-job/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            setMessage(
                data.message || "Job Created"
            );

        } catch (error) {

            console.error(error);

            setMessage("Server Error");
        }
    }

    return (
        <div className="container py-5">

            <div className="card p-4">

                <h2>Create New Job</h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label>Job Title</label>
                        <input
                            type="text"
                            name="title"
                            className="form-control"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Description</label>
                        <textarea
                            name="description"
                            className="form-control"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Company</label>
                        <input
                            type="text"
                            name="company"
                            className="form-control"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Location</label>
                        <input
                            type="text"
                            name="location"
                            className="form-control"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Salary</label>
                        <input
                            type="text"
                            name="salary_range"
                            className="form-control"
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        Create Job
                    </button>

                </form>

                <p className="mt-3">
                    {message}
                </p>

            </div>

        </div>
    );
}
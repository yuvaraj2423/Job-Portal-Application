import React, { useState } from "react";

export default function ResumeUploadPage() {

    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");

    const userId = localStorage.getItem("userId");

    async function handleSubmit(e) {

        e.preventDefault();

        const formData = new FormData();

        formData.append("user", userId);
        formData.append("resume", file);

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/upload-resume/",
                {
                    method: "POST",
                    body: formData,
                }
            );

            const data = await response.json();

            setMessage(data.message);

        } catch (error) {

            console.error(error);

            setMessage("Upload Failed");

        }
    }

    return (

        <div className="container py-5">

            <h2>Upload Resume</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="file"
                    className="form-control mb-3"
                    onChange={(e) =>
                        setFile(e.target.files[0])
                    }
                />

                <button
                    className="btn btn-primary"
                    type="submit"
                >
                    Upload Resume
                </button>

            </form>

            {message && (
                <p className="mt-3">
                    {message}
                </p>
            )}

        </div>
    );
}
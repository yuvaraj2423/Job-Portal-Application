// import React from "react";
// import { useActionState } from "react";
// import { NavLink, useParams } from "react-router-dom";
// import "./ApplyJob.css";
// import React, { useState,useActionState} from "react";

// import React, { useActionState } from "react";
import React, { useState, useActionState } from "react";
import { NavLink, useParams } from "react-router-dom";
import "./ApplyJob.css";

export default function ApplyJob() {

    const { jobId } = useParams();
    const userId = localStorage.getItem("userId");

    async function applyJobAction() {

        try {

            if (!jobId || !userId) {
                return {
                    success: false,
                    message: "Job ID or User ID not found",
                };
            }

            const response = await fetch(
                "http://127.0.0.1:8000/apply/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        job: jobId,
                        applicant: userId,
                    }),
                }
            );

            const data = await response.json();

            return {
                success: response.ok,
                message:
                    data.message || "Application Submitted",
            };

        } catch (error) {

            console.error(error);

            return {
                success: false,
                message: "Server Error",
            };
        }
    }

    const [result, formAction, isPending] =
        useActionState(
            applyJobAction,
            null,
            {
                withPending: true,
            }
        );

    return (
        <div className="apply-page">

            {/* Header */}

            <header className="header">
                <div className="container">
                    <h2 className="logo">
                        GetJob
                    </h2>
                </div>
            </header>

            {/* Main */}

            <div className="container py-5">

                <NavLink
                    to="/jobs"
                    className="btn btn-outline-primary mb-4"
                >
                    ← Back To Jobs
                </NavLink>

                <div className="row justify-content-center">

                    <div className="col-md-6">

                        <div className="apply-card">

                            <h3>
                                Apply For This Job
                            </h3>

                            <p className="text-muted">
                                Your profile will be shared
                                with the recruiter.
                            </p>

                            <form action={formAction}>

                                <button
                                    type="submit"
                                    disabled={isPending}
                                    className="btn btn-primary w-100"
                                >
                                    {isPending
                                        ? "Applying..."
                                        : "Apply Now"}
                                </button>

                                {result && (

                                    <p
                                        className={`text-center mt-3 ${
                                            result.success
                                                ? "text-success"
                                                : "text-danger"
                                        }`}
                                    >
                                        {result.message}
                                    </p>

                                )}

                            </form>

                        </div>

                    </div>

                </div>

            </div>

            {/* Footer */}

            <footer className="footer">

                <div className="container text-center">

                    © 2026 GetJob | All Rights Reserved

                </div>

            </footer>

        </div>
    );
}
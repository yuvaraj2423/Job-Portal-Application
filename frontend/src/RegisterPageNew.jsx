import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Register.css";

export default function RegisterPageNew() {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const registerUser = async (event) => {

        event.preventDefault();

        setLoading(true);
        setMessage("");

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/register/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            const result = await response.json();

            if (response.ok) {
                setMessage("Registration Successful");
            } else {
                setMessage(result.message || "Registration Failed");
            }

        } catch (error) {

            console.error(error);
            setMessage("Server Error");

        } finally {

            setLoading(false);

        }
    };

    return (
        <div className="register-page">

            {/* Header */}

            <header className="header">
                <div className="container">
                    <h2 className="logo">GetJob</h2>
                </div>
            </header>

            {/* Main Content */}

            <div className="container py-5">

                <div className="row align-items-center">

                    {/* Left Section */}

                    <div className="col-lg-6 d-none d-lg-block">

                        <h1 className="fw-bold">
                            Find Your Dream Job
                        </h1>

                        <p className="lead">
                            Register with GetJob and connect with top companies.
                        </p>

                    </div>

                    {/* Right Section */}

                    <div className="col-lg-6">

                        <div className="register-card">

                            <h2 className="text-center">
                                Create Account
                            </h2>

                            <form onSubmit={registerUser}>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Username
                                    </label>

                                    <input
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Enter username"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Enter email"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Enter password"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn btn-primary w-100"
                                >
                                    {loading
                                        ? "Registering..."
                                        : "Register Now"}
                                </button>

                                <p className="text-center mt-3 text-danger">
                                    {message}
                                </p>

                                <p className="text-center mt-3">

                                    Already Registered?

                                    <NavLink
                                        to="/login"
                                        className="ms-1"
                                    >
                                        Login Here
                                    </NavLink>

                                </p>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}
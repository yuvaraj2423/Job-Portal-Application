import React, { useActionState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./LoginPage.css";
import { jwtDecode } from "jwt-decode";


async function loginAction(previousState, formData) {

    try {

        const userData = Object.fromEntries(formData);

        const response = await fetch(
            "http://127.0.0.1:8000/token/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: userData.username,
                    password: userData.password,
                }),
            }
        );

        const data = await response.json();

        console.log("LOGIN RESPONSE:", data);

        if (response.ok) {

            localStorage.setItem(
                "access",
                data.access
            );

            localStorage.setItem(
                "refresh",
                data.refresh
            );
            
            const decoded = jwtDecode(data.access);

            console.log(
                "Decoded Token:",
                decoded
            );

            localStorage.setItem(
                "userId",
                decoded.user_id.toString()
            );

             

            localStorage.setItem(
                "username",
                userData.username
            );

            localStorage.setItem(
                "role",
                userData.role
            );
            
            // Save Role
            if (userData.username === "admin") {

                localStorage.setItem(
                    "role",
                    "admin"
                );

                return "admin";

            } else {

                localStorage.setItem(
                    "role",
                    "user"
                );

                return "user";

}

console.log(
    "Access token saved"
);

return "Login successful";
        }

        return "Invalid Credentials";

    } catch (error) {

        console.error(
            "Login Error:",
            error
        );

        return "Server Error";
    }
}


export default function LoginPageNew() {
    const [message, formAction, isPending] = useActionState(
        loginAction,
        "",
        {
            withPending: true,
        }
    );

    const navigate = useNavigate();
 
        useEffect(() => {

    if (message === "admin") {

        navigate("/admin-dashboard");

    }

    if (message === "user") {

        navigate("/user-dashboard");

    }

}, [message, navigate]);

    return (
        <div className="login-page">

            {/* Header */}

            <header className="header">
                <div className="container">
                    <div className="header-content">
                        {/* <h2 className="logo">GetJob</h2> */}
                        <h2 className="logo">GetJob</h2>


                        <nav className="nav-menu">
                            <a href="/">Jobs</a>
                            <a href="/">Companies</a>
                            <a href="/">Services</a>
                            <a href="/">Register</a>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Main */}

            <div className="container py-5">

                <div className="row align-items-center">

                    {/* Left Side */}

                    <div className="col-lg-6 d-none d-lg-block">
                        <h1 className="fw-bold">
                            Find your dream job now
                        </h1>

                        <p className="lead">
                            Register with GetJob and get matched with the right opportunities.
                            Build your profile and apply to jobs in top companies.
                        </p>

                        <ul className="feature-list">
                            <li>Trusted by recruiters</li>
                            <li>Personalized recommendations</li>
                            <li>Easy job application process</li>
                        </ul>
                    </div>

                    {/* Right Side */}

                    <div className="col-lg-6">

                        <div className="login-card">

                            <h2 className="text-center">
                                GetJob
                            </h2>

                            <p className="text-center text-muted">
                                Login to your account
                            </p>

                            <form action={formAction}>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Username
                                    </label>

                                    <input
                                        type="text"
                                        name="username"
                                        className="form-control"
                                        placeholder="Enter username"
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
                                        className="form-control"
                                        placeholder="Enter password"
                                        required
                                    />
                                </div>

                                <div className="text-end mb-3">
                                    <a href="/">
                                        Forgot Password?
                                    </a>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isPending}
                                    className="btn btn-primary w-100"
                                >
                                    {isPending
                                        ? "Logging in..."
                                        : "Login"}
                                </button>

                                <p className="text-center mt-3 text-danger">
                                    {message}
                                </p>

                                <p className="text-center mt-3">
                                    New User?

                                    <NavLink
                                        to="/register"
                                        className="ms-1"
                                    >
                                        Register Here
                                    </NavLink>
                                </p>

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
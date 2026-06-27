import React, {
    useEffect,
    useState
} from "react";

export default function AdminApplications() {

    const [
        applications,
        setApplications
    ] = useState([]);

    useEffect(() => {

        fetch(
            "http://127.0.0.1:8000/recent-applications/"
        )
            .then((response) =>
                response.json()
            )
            .then((data) =>
                setApplications(data)
            );

    }, []);

    async function changeStatus(
        applicationId,
        status
    ) {

        const response = await fetch(
            `http://127.0.0.1:8000/update-application-status/${applicationId}/`,
            {
                method: "PUT",

                headers: {
                    "Content-Type":
                        "application/json",
                },

                body: JSON.stringify({
                    status,
                }),
            }
        );

        const data =
            await response.json();

        alert(data.message);
    }

    return (

        <div className="container py-5">

            <h2>
                Manage Applications
            </h2>

            <table className="table">

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>Applicant</th>
                        <th>Job</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {applications.map(
                        (app) => (

                            <tr key={app.id}>

                                <td>{app.id}</td>

                                <td>
                                    {app.applicant}
                                </td>

                                <td>
                                    {app.job_title}
                                </td>

                                <td>

                                    <select

                                        onChange={(e) =>
                                            changeStatus(
                                                app.id,
                                                e.target.value
                                            )
                                        }

                                        className="form-select"
                                    >

                                        <option>
                                            Select
                                        </option>

                                        <option value="pending">
                                            Pending
                                        </option>

                                        <option value="shortlisted">
                                            Shortlisted
                                        </option>

                                        <option value="rejected">
                                            Rejected
                                        </option>

                                        <option value="hired">
                                            Hired
                                        </option>

                                    </select>

                                </td>

                            </tr>
                        )
                    )}

                </tbody>

            </table>

        </div>
    );
}
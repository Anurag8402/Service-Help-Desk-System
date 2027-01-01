import React, { useState } from "react";
import { createServiceRequest } from "../services/api";

const CreateServiceRequest = ({ userName, onBack, onRequestCreated }) => {
    const [description, setDescription] = useState("");
    const [details, setDetails] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Fallback from storage keeps screen working after refresh.
    const activeUserName = userName || JSON.parse(localStorage.getItem("loggedInUser") || "{}").userName;

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        // Frontend validation
        if (!description.trim()) {
            setError("Description is required.");
            return;
        }

        if (description.length > 50) {
            setError("Description cannot exceed 50 characters.");
            return;
        }

        if (!details.trim()) {
            setError("Details are required.");
            return;
        }

        if (details.length > 100) {
            setError("Details cannot exceed 100 characters.");
            return;
        }

        if (!activeUserName) {
            setError("User session expired. Please login again.");
            return;
        }

        setLoading(true);

        try {
            const newRequest = {
                description: description.trim(),
                details: details.trim(),
                justification: description.trim(),
                raisedBy: activeUserName,

                // Assuming 1 = New
                reqStatus: 1
            };

            const response = await createServiceRequest(newRequest);

            // API may return request id.

            const requestId =
                response?.requestId ??
                response?.RequestId ??
                response?.id ??
                (typeof response === "number" ? response : null);

            if (requestId) {
                setMessage(
                    `Request Added Successfully. Your request Id is ${requestId}`
                );
            } else {
                setMessage("Request Added Successfully.");
            }

            // Clear form
            setDescription("");
            setDetails("");

            if (onRequestCreated) {
                await onRequestCreated();
            }

        } catch (err) {
            console.error(err);
            setError(err?.message || "Something went wrong while creating the request.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-page">

            {/* Header */}
            <header className="app-header">
                <h1>
                    Your One Stop Web Site For All Service Requests!
                </h1>
            </header>

            {/* Main Content */}
            <main className="request-page create-request-page">

                <h2>
                    Welcome {activeUserName}
                </h2>

                <h3 className="create-title">Raise New Request</h3>

                <div className="create-request-panel">
                <form onSubmit={handleSubmit} className="request-form">

                    {/* Description */}
                    <div className="form-row">
                        <label htmlFor="description">
                            Description
                        </label>

                        <input
                            id="description"
                            type="text"
                            value={description}
                            maxLength={50}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                            placeholder="Enter description"
                        />

                    </div>

                    {/* Details */}
                    <div className="form-row">
                        <label htmlFor="details">
                            Details
                        </label>

                        <textarea
                            id="details"
                            value={details}
                            maxLength={100}
                            onChange={(e) =>
                                setDetails(e.target.value)
                            }
                            placeholder="Enter request details"
                            rows="4"
                        />

                    </div>

                    {/* Error */}
                    {error && (
                        <div className="request-error">
                            {error}
                        </div>
                    )}

                    {/* Success */}
                    {message && (
                        <div className="request-success">
                            {message}
                        </div>
                    )}

                    {/* Save */}
                    <button
                        type="submit"
                        className="save-button"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : "Save"}
                    </button>

                </form>

                {/* Back to List */}
                <button
                    type="button"
                    className="back-link-button"
                    onClick={onBack}
                >
                    Back to List
                </button>
                </div>

            </main>

            {/* Footer */}
            <footer className="app-footer">
                Copyright © 2025 Accenture. All rights reserved.
            </footer>

        </div>
    );
};

export default CreateServiceRequest;
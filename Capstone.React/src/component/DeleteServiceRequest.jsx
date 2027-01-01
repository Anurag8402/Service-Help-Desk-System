import React, { useState } from 'react'
import { deleteRequest } from '../services/api'

function DeleteServiceRequest({ request, onBack, onDeleted }) {
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    if (!request) {
        return (
            <div className="app-page">
                <header className="app-header">
                    <h1>Your One Stop Web Site For All Service Requests!</h1>
                </header>
                <main className="request-page">
                    <p className="request-error">Request not found.</p>
                    <button type="button" className="back-link-button" onClick={onBack}>
                        Back to List
                    </button>
                </main>
                <footer className="app-footer">
                    Copyright © 2025 Accenture. All rights reserved.
                </footer>
            </div>
        )
    }

    const handleDelete = async () => {
        try {
            setLoading(true)
            setMessage('')
            setError('')
            await deleteRequest(request.requestId)

            const successMessage = `Request #${request.requestId} deleted successfully.`
            setMessage(successMessage)

            if (onDeleted) {
                await onDeleted(successMessage)
            }
        } catch (err) {
            setError(err?.message || 'Failed to delete request.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="app-page">
            <header className="app-header">
                <h1>Your One Stop Web Site For All Service Requests!</h1>
            </header>

            <main className="request-page">
                <h3>Are you sure you want to delete this?</h3>

                <div className="request-table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Description</th>
                                <th>Details</th>
                                <th>Creation Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{request.description}</td>
                                <td>{request.details}</td>
                                <td>{request.raisedOn ? new Date(request.raisedOn).toLocaleString() : ''}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {error && <div className="request-error">{error}</div>}
                {message && <div className="request-success">{message}</div>}

                <button
                    type="button"
                    className="save-button"
                    onClick={handleDelete}
                    disabled={loading}
                >
                    {loading ? 'Deleting...' : 'Delete Request'}
                </button>

                <br />

                <button type="button" className="back-link-button" onClick={onBack}>
                    Back to List
                </button>
            </main>

            <footer className="app-footer">
                Copyright © 2025 Accenture. All rights reserved.
            </footer>
        </div>
    )
}

export default DeleteServiceRequest

import React, { useState } from 'react'
import { reopenRequest } from '../services/api'

function ReOpenServiceRequest({ request, userName, onBack, onReopened }) {
    const [justification, setJustification] = useState('')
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

    const handleReopen = async () => {
        if (!justification.trim()) {
            setError('Justification is required to re-open request.')
            return
        }

        try {
            setLoading(true)
            setMessage('')
            setError('')

            const payload = {
                ...request,
                justification: justification.trim()
            }

            await reopenRequest(payload)

            const successMessage = `Request #${request.requestId} reopened successfully.`
            setMessage(successMessage)

            if (onReopened) {
                await onReopened(successMessage)
            }
        } catch (err) {
            setError(err?.message || 'Failed to reopen request.')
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
                <h2>Welcome {userName}</h2>
                <h3>Re-Open Request</h3>

                <div className="request-table-container">
                    <table>
                        <tbody>
                            <tr>
                                <th>Description</th>
                                <td>{request.description}</td>
                            </tr>
                            <tr>
                                <th>Details</th>
                                <td>{request.details}</td>
                            </tr>
                            <tr>
                                <th>Creation Date</th>
                                <td>{request.raisedOn ? new Date(request.raisedOn).toLocaleString() : ''}</td>
                            </tr>
                            <tr>
                                <th>Justification</th>
                                <td>
                                    <input
                                        type="text"
                                        value={justification}
                                        onChange={(e) => setJustification(e.target.value)}
                                        maxLength={50}
                                    />
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {error && <div className="request-error">{error}</div>}
                {message && <div className="request-success">{message}</div>}

                <button
                    type="button"
                    className="save-button"
                    onClick={handleReopen}
                    disabled={loading}
                >
                    {loading ? 'ReOpening...' : 'ReOpen Request'}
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

export default ReOpenServiceRequest

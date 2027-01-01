import { useMemo, useState } from 'react'

function ServiceRequest({
    requests,
    userName,
    roleId,
    statusMessage,
    onClearStatusMessage,
    onLogout,
    onRaiseRequest,
    onDeleteRequest,
    onReopenRequest,
    onCloseRequest
}) {

    const [searchUserName, setSearchUserName] = useState('')
    const [searchSubmitted, setSearchSubmitted] = useState(false)
    const [isSearchPanelOpen, setIsSearchPanelOpen] = useState(false)

    const listToRender = useMemo(() => {
        const source = Array.isArray(requests) ? requests : []

        if (roleId !== 1) {
            return source
        }

        if (!isSearchPanelOpen) {
            return source
        }

        const value = searchUserName.trim().toLowerCase()

        if (!searchSubmitted || !value) {
            return source
        }

        return source.filter((request) =>
            String(request.raisedBy ?? '').toLowerCase().includes(value)
        )
    }, [requests, roleId, searchSubmitted, searchUserName, isSearchPanelOpen])

    const getStatusText = (request) => {
        return (
            request.status?.description ??
            request.Status?.description ??
            request.reqStatus ??
            ''
        )
    }

    const isClosedRequest = (request) => {
        const statusText = String(getStatusText(request)).toLowerCase()
        return statusText === 'closed' || statusText === '2'
    }

    const handleSearch = () => {
        setSearchSubmitted(true)
    }

    const handleOpenSearchPanel = () => {
        setIsSearchPanelOpen(true)
        setSearchSubmitted(false)
    }

    const renderActionButton = (request) => {
        const isClosed = isClosedRequest(request)

        // Admin actions by status.
        if (roleId === 1) {
            if (isClosed) {
                return <span className="no-action">-</span>
            }

            return (
                <button
                    className="row-action-button"
                    onClick={() => onCloseRequest && onCloseRequest(request.requestId)}
                >
                    Close Request
                </button>
            )
        }

        // Normal user actions by status.
        if (isClosed) {
            return (
                <button
                    className="row-action-button"
                    onClick={() => onReopenRequest && onReopenRequest(request)}
                >
                    ReOpen
                </button>
            )
        }

        return (
            <button
                className="row-action-button"
                onClick={() => onDeleteRequest && onDeleteRequest(request.requestId)}
            >
                Delete
            </button>
        )
    }

    return (
        <div className="app-page">

            {/* Header */}
            <header className="app-header">

                <h1>
                    Your One Stop Web Site For All Service Requests!
                </h1>

            </header>


            {/* Main Content */}
            <main className="home-page">

                {statusMessage?.text && (
                    <div
                        className={statusMessage.type === 'error' ? 'request-error status-banner' : 'request-success status-banner'}
                        role="alert"
                    >
                        <span>{statusMessage.text}</span>
                        <button
                            type="button"
                            className="status-close-button"
                            onClick={() => onClearStatusMessage && onClearStatusMessage()}
                        >
                            ×
                        </button>
                    </div>
                )}

                <div className="home-top">

                    <h2>
                        Welcome {userName}
                    </h2>

                    <button
                        className="logout-button"
                        onClick={onLogout}
                    >
                        Logout
                    </button>

                </div>


                {/* Admin gets Search link. User gets Raise New Request. */}

                {roleId === 1 ? (
                    <>
                        <button
                            className="search-link-button"
                            type="button"
                            onClick={handleOpenSearchPanel}
                        >
                            Search Requests
                        </button>

                        {isSearchPanelOpen && (
                            <div className="admin-search-block">
                                <h3 className="search-title">Search Requests</h3>

                                <div className="search-form-row">
                                    <label htmlFor="requesterName">Enter the Requester Name:</label>
                                    <input
                                        id="requesterName"
                                        type="text"
                                        value={searchUserName}
                                        onChange={(e) => setSearchUserName(e.target.value)}
                                        placeholder="Username"
                                    />
                                    <button
                                        className="search-button"
                                        type="button"
                                        onClick={handleSearch}
                                    >
                                        Search
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <button
                        className="raise-request-button"
                        onClick={onRaiseRequest}
                    >
                        Raise New Request
                    </button>
                )}


                {/* Request Table */}

                <div className="request-table-container">

                    <table>

                        <thead>

                            <tr>

                                <th>
                                    Request ID
                                </th>

                                <th>
                                    Description
                                </th>

                                <th>
                                    Requested By
                                </th>

                                <th>
                                    Creation Date
                                </th>

                                <th>
                                    Request Status
                                </th>

                                <th>
                                    Action
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {listToRender.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="6"
                                        className="no-data"
                                    >
                                        {roleId === 1 && searchSubmitted
                                            ? 'No matching requests found.'
                                            : 'No service requests found.'}
                                    </td>

                                </tr>

                            ) : (

                                listToRender.map((request) => (

                                    <tr
                                        key={request.requestId}
                                    >

                                        <td>
                                            {request.requestId}
                                        </td>

                                        <td>
                                            {request.description}
                                        </td>

                                        <td>
                                            {request.raisedBy}
                                        </td>

                                        <td>
                                            {request.raisedOn
                                                ? new Date(
                                                    request.raisedOn
                                                ).toLocaleString()
                                                : ''
                                            }
                                        </td>

                                        <td>
                                            {getStatusText(request)}
                                        </td>

                                        <td>
                                            {renderActionButton(request)}
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </main>


            {/* Footer */}

            <footer className="app-footer">

                Copyright © 2025 Accenture. All rights reserved.

            </footer>

        </div>
    )
}

export default ServiceRequest
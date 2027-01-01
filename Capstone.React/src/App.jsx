
import { useEffect, useState } from 'react'
import './App.css'
import Login from './component/Login'
import ServiceRequest from './component/ServiceRequest'
import CreateServiceRequest from './component/CreateServiceRequest'
import DeleteServiceRequest from './component/DeleteServiceRequest'
import ReOpenServiceRequest from './component/ReOpenServiceRequest'
import {
    getAllRequests,
    getRequestByUserName,
    closeRequest
} from './services/api'

function App() {
    const [loggedInUser, setLoggedInUser] = useState(null)
    const [requests, setRequests] = useState([])
    const [statusMessage, setStatusMessage] = useState(null)
    const [loading, setLoading] = useState(true)
    const [currentPage, setCurrentPage] = useState('home')
    const [selectedRequest, setSelectedRequest] = useState(null)

    const showStatusMessage = (type, text) => {
        setStatusMessage({ type, text })
    }

    const clearSession = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('loggedInUser')
        setLoggedInUser(null)
        setRequests([])
        setStatusMessage(null)
        setCurrentPage('home')
        setSelectedRequest(null)
    }

    const loadRequestsByRole = async (user) => {
        // Admin sees all requests. Normal user sees only own requests.
        if (user.roleId === 1) {
            return await getAllRequests()
        }

        return await getRequestByUserName(user.userName)
    }

    useEffect(() => {
        const savedUser = localStorage.getItem('loggedInUser')
        if (savedUser) {
            try {
                setLoggedInUser(JSON.parse(savedUser))
            } catch {
                clearSession()
            }
        }
        setLoading(false)
    }, [])

    const refreshRequests = async () => {
        if (!loggedInUser) return

        try {
            const data = await loadRequestsByRole(loggedInUser)

            setRequests(Array.isArray(data) ? data : [])
        } catch (err) {
            if (err?.message?.toString().toLowerCase().includes('unauthorized')) {
                clearSession()
                return
            }
            showStatusMessage('error', err?.message || 'Failed to load service requests.')
        }
    }

    useEffect(() => {
        const loadRequests = async () => {
            if (!loggedInUser) {
                setRequests([])
                setStatusMessage(null)
                return
            }

            setLoading(true)
            await refreshRequests()
            setLoading(false)
        }

        loadRequests()
    }, [loggedInUser])

    const handleLoginSuccess = (user) => {
        setLoggedInUser(user)
        setStatusMessage(null)
        setCurrentPage('home')
    }

    const handleLogout = () => {
        clearSession()
    }

    const handleDeleteRequest = (requestId) => {
        const request = requests.find(r => r.requestId === requestId)
        setSelectedRequest(request || null)
        setCurrentPage('delete')
    }

    const handleRequestDeleted = async (messageText) => {
        await refreshRequests()
        setSelectedRequest(null)
        setCurrentPage('home')
        showStatusMessage('success', messageText || 'Request deleted successfully.')
    }

    const handleReopenRequest = (request) => {
        setSelectedRequest(request || null)
        setCurrentPage('reopen')
    }

    const handleRequestReopened = async (messageText) => {
        await refreshRequests()
        setSelectedRequest(null)
        setCurrentPage('home')
        showStatusMessage('success', messageText || 'Request reopened successfully.')
    }

    const handleCloseRequest = async (requestId) => {
        try {
            await closeRequest(requestId)
            await refreshRequests()
            showStatusMessage('success', 'Request closed successfully.')
        } catch (err) {
            showStatusMessage('error', err?.message || 'Failed to close request.')
        }
    }

    if (!loggedInUser) {
        return <Login onLoginSuccess={handleLoginSuccess} />
    }

    if (loading) {
        return <p>Loading service requests...</p>
    }

    if (currentPage === 'create') {
        return (
            <CreateServiceRequest
                userName={loggedInUser.userName}
                onBack={() => setCurrentPage('home')}
                onRequestCreated={refreshRequests}
            />
        )
    }

    if (currentPage === 'delete') {
        return (
            <DeleteServiceRequest
                request={selectedRequest}
                onBack={() => setCurrentPage('home')}
                onDeleted={handleRequestDeleted}
            />
        )
    }

    if (currentPage === 'reopen') {
        return (
            <ReOpenServiceRequest
                request={selectedRequest}
                userName={loggedInUser.userName}
                onBack={() => setCurrentPage('home')}
                onReopened={handleRequestReopened}
            />
        )
    }

    return (
        <ServiceRequest
            requests={requests}
            userName={loggedInUser.userName}
            roleId={loggedInUser.roleId}
            statusMessage={statusMessage}
            onClearStatusMessage={() => setStatusMessage(null)}
            onLogout={handleLogout}
            onRaiseRequest={() => setCurrentPage('create')}
            onDeleteRequest={handleDeleteRequest}
            onReopenRequest={handleReopenRequest}
            onCloseRequest={handleCloseRequest}
        />
    )

}

export default App

import { useState } from 'react'
import { authenticate } from '../services/api'

export default function Login({ onLoginSuccess }) {
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage('')
        setError('')

        const trimmedUserName = userName.trim()
        const trimmedPassword = password.trim()

        if (!trimmedUserName || !trimmedPassword) {
            setError('Username and password are required.')
            return
        }

        try {
            setIsLoading(true)
            const loginResponse = await authenticate(trimmedUserName, trimmedPassword)

            if (!loginResponse?.token) {
                setError('Token not received from server.')
                return
            }

            localStorage.setItem('token', loginResponse.token)

            const user = {
                userName: loginResponse.userName,
                roleId: loginResponse.roleId
            }

            localStorage.setItem('loggedInUser', JSON.stringify(user))
            setMessage(`Login successful. Welcome ${user.userName}.`)

            // Parent handles page switch after successful login.
            if (typeof onLoginSuccess === 'function') {
                onLoginSuccess(user)
            }
            setUserName('')
            setPassword('')
        } catch (err) {
            setError(err?.message || 'Invalid username or password.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <h1 className="login-title">USER LOGIN</h1>

                <form onSubmit={handleSubmit} className="login-form">
                    <label htmlFor="username">Username:</label>
                <input
                    type="text"
                    id="username"
                    placeholder="Username"
                    className="login-input"
                    value={userName}
                    onChange={(e) => {
                        setUserName(e.target.value)
                        if (error) setError('')
                    }}
                />

                <br />

                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    placeholder="Password"
                    className="login-input"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value)
                        if (error) setError('')
                    }}
                />

                <br />

                {error && <p className="error-text">{error}</p>}
                {message && <p className="success-text">{message}</p>}

                    <button type="submit" className="login-btn" disabled={isLoading}>
                    {isLoading ? 'Signing in...' : 'Login'}
                </button>
                </form>
            </div>
        </div>
    )
}

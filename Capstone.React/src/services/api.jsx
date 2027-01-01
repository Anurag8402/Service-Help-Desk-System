import axios from 'axios';

const API_BASE_URL = 'https://localhost:5193/api/ITSRPAPI';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

apiClient.interceptors.request.use(
    (config) => {
        // Attach JWT token for protected API calls.
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        // If token is invalid/expired, clear stored session.
        if (error?.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('loggedInUser');
        }
        return Promise.reject(error);
    }
);

function getErrorMessage(error) {
    const data = error?.response?.data;

    if (typeof data === 'string' && data.trim()) {
        return data;
    }

    if (data && typeof data === 'object') {
        if (typeof data.title === 'string' && data.title.trim()) {
            return data.title;
        }

        if (data.errors && typeof data.errors === 'object') {
            const firstError = Object.values(data.errors)[0];
            if (Array.isArray(firstError) && firstError.length > 0) {
                return firstError[0];
            }
        }
    }

    return error?.message || 'Request failed';
}

export async function authenticate(userName, password) {
    try {
        const response = await apiClient.post('/Authenticate', { userName, password });
        return response.data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function getAllRequests() {
    try {
        const response = await apiClient.get('/GetAllRequest');
        return response.data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function createServiceRequest(payload) {
    try {
        const response = await apiClient.post('/CreateNewSerRequest', payload);
        return response.data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function getRequestById(reqId) {
    try {
        const response = await apiClient.get('/GetRequestById', {
            params: { reqId }
        });
        return response.data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function getUser(userName) {
    try {
        const response = await apiClient.get('/GetUser', {
            params: { userName }
        });
        return response.data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function getRequestByUserName(userName) {
    try {
        const response = await apiClient.get('/GetRequestByuserName', {
            params: { userName }
        });
        return response.data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function closeRequest(id) {
    try {
        const response = await apiClient.get('/CloseRequest', {
            params: { id }
        });
        return response.data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function deleteRequest(id) {
    try {
        const response = await apiClient.get('/Delete', {
            params: { id }
        });
        return response.data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function reopenRequest(payload) {
    try {
        const response = await apiClient.post('/reopen', payload);
        return response.data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

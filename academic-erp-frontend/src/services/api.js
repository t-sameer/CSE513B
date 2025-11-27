import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true // Send cookies with requests
});

// Response Interceptor: Handle Session Expiry
api.interceptors.response.use(
    response => response,
    error => {
        // If Backend says "Forbidden" (403) or "Unauthorized" (401)
        if (error.response && (error.response.status === 403 || error.response.status === 401)) {
            // Force Logout
            // No need to remove token, it's an HttpOnly cookie
            const data = error.response.data;
            const message = typeof data === 'string' ? data : (data && (data.message || data.error || ''));
            const isInvalidUser = message && String(message).toLowerCase().includes('invalid user');
            const redirect = isInvalidUser ? '/login?error=invalid_user' : '/login';
            window.location.href = redirect;
        }
        return Promise.reject(error);
    }
);
export default api;
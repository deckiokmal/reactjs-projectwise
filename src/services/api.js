import axios from 'axios';

const BASE_URL = "http://localhost:8000";

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(
    (config) => {
        // Untuk endpoint login, jangan tambahkan Authorization header
        if (config.url === '/auth/token' || config.url === '/') {
            // Hapus Authorization header untuk endpoint login
            delete config.headers.Authorization;
        } else {
            // Untuk endpoint lainnya, tambahkan token jika ada
            const token = localStorage.getItem('access_token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle auth errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('access_token');
            localStorage.removeItem('token_type');
            window.location.href = '/';
        }
        return Promise.reject(error);
    }
);

export default api;

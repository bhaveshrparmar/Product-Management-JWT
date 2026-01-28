import axios from 'axios';

// Create axios instance with default config
const axiosInstance = axios.create({
    baseURL: 'http://localhost:3000/api',
    withCredentials: true, // This is CRITICAL for sending cookies
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor (optional, for debugging)
axiosInstance.interceptors.request.use(
    (config) => {
        console.log('API Request:', config.url);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor (optional, for handling errors)
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            // Handle unauthorized access
            console.log('Unauthorized - redirecting to login');
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;

import axios from 'axios';

export const backend_api = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: backend_api,
    withCredentials: true,
});

// Add request interceptor to handle errors and attach tokens
api.interceptors.request.use(
    (config) => {
        // You can add the token from localStorage if needed
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor to handle 401 errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Handle unauthorized error (e.g., redirect to login)
            console.error('Unauthorized - redirecting to login');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;

export const get = async (url: string) => {
    try {
        return await api.get(url);
    } catch (error) {
        console.error('API GET error:', error);
        throw error;
    }
};

// Add similar functions for other HTTP methods
export const post = async (url: string, data: any) => {
    return await api.post(url, data);
};

export const put = async (url: string, data: any) => {
    return await api.put(url, data);
};

export const del = async (url: string) => {
    return await api.delete(url);
};
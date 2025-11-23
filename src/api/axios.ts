import axios from 'axios';
import { ToastService } from '../services/ToastService';

const apiUrl = import.meta.env.VITE_API_URL as string | undefined;

const axiosInstance = axios.create({
    baseURL: apiUrl || 'http://localhost:3000/api'
});

axiosInstance.interceptors.response.use(
    response => response,
    error => {
        const message = error.response?.data?.message || error.message || 'An error occurred';
        ToastService.error(message);
        return Promise.reject(error);
    }
);

export default axiosInstance;
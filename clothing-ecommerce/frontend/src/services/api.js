import axios from 'axios';

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL || 'https://pasvoit-assignment-2.onrender.com'}/api`,
    withCredentials: true, // Important for cookies
});

export default api;

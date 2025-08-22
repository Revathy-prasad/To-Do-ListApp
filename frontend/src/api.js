import axios from 'axios';

const API_URL = 'http://localhost:5000'; // your backend URL

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // get JWT from localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; // attach token to every request
  }
  return config;
});

export default api;

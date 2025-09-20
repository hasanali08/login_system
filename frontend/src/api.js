// frontend/src/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true // important: send cookies for remember-me
});

// signup now returns a message (no auto-login)
export const signup = (data) => API.post('/auth/signup', data);
export const login = (data) => API.post('/auth/login', data); // accepts {email,password,rememberMe}
export const me = (token) => {
  // if token provided, use Authorization header; otherwise rely on cookie (withCredentials)
  if (token) return API.get('/auth/me', { headers: { Authorization: 'Bearer ' + token }});
  return API.get('/auth/me');
};
export const logout = () => API.post('/auth/logout');
export const forgot = (email) => API.post('/auth/forgot', { email });
export const reset = (token, password) => API.post(`/auth/reset/${token}`, { password });

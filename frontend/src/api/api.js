import axios from "axios";

const API_URL = "http://localhost:5000";

export const register = (data) => axios.post(`${API_URL}/register`, data);
export const login = (data) => axios.post(`${API_URL}/login`, data);
export const applyLoan = (data, token) =>
  axios.post(`${API_URL}/loans`, data, { headers: { Authorization: `Bearer ${token}` } });
export const getLoans = (token) =>
  axios.get(`${API_URL}/loans`, { headers: { Authorization: `Bearer ${token}` } });
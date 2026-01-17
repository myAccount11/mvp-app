import axios from "axios";
import { clearStoredToken, getStoredToken } from "./authToken";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

export const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
  },
});

export function setAuthToken(token) {
  if (token) {
    axiosClient.defaults.headers.common.Authorization = `Bearer ${token}`;
  }
}

export function clearAuthToken() {
  delete axiosClient.defaults.headers.common.Authorization;
}

// Attach token per-request (covers refresh/new tabs where defaults not set yet)
axiosClient.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token && !config.headers?.Authorization) {
    // eslint-disable-next-line no-param-reassign
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If token is invalid, clear it so subsequent calls don't keep failing
axiosClient.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      clearStoredToken();
      clearAuthToken();
    }
    return Promise.reject(error);
  }
);

// Initialize defaults on client load
setAuthToken(getStoredToken());






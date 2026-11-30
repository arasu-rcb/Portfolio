import axios from "axios";

export const API_BASE = (import.meta.env.VITE_API_BASE || "http://localhost:5001").replace(/\/+$/, "");
export const API_URL = `${API_BASE}/api`;

/**
 * Resolve a backend asset path (e.g. /uploads/images/foo.jpg) into a full URL.
 */
export const getAssetUrl = (path) => {
  if (!path) return "";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("blob:") ||
    path.startsWith("data:")
  ) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE}${normalized}`;
};

// Create Axios instance
const API = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});

// Request interceptor to attach JWT Token if it exists in localStorage
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;

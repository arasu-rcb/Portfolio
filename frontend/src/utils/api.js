import axios from "axios";

export const API_BASE = (import.meta.env.VITE_API_BASE || "http://localhost:5001").replace(/\/+$/, "");
export const API_URL = `${API_BASE}/api`;

/**
 * Validate that a stored JWT token is structurally valid and not expired.
 */
export const isTokenValid = (token) => {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    const payload = JSON.parse(atob(padded));
    if (payload.exp && payload.exp * 1000 <= Date.now()) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
};

export const clearAdminSession = () => {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminUser");
};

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

// Request interceptor to attach JWT Token if valid
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      if (isTokenValid(token)) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        clearAdminSession();
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to clear invalid/expired sessions on 401
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const reqUrl = error.config?.url || "";
    const isAuthAttempt = reqUrl.includes("/admin/login") || reqUrl.includes("/admin/verify-otp") || reqUrl.includes("/admin/reset-password");

    if (status === 401 && !isAuthAttempt) {
      clearAdminSession();
      if (window.location.pathname.startsWith("/admin/dashboard")) {
        window.location.replace("/admin");
      }
    }
    return Promise.reject(error);
  }
);

export default API;

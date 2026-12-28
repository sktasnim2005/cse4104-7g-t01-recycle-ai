import axios from "axios";

// Set VITE_API_BASE_URL in your .env file, for example:
// VITE_API_BASE_URL=http://localhost:8000/api
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 20000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("recycle_ai_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const ENDPOINTS = {
  login: "/auth/login",
  register: "/auth/register",
  logout: "/auth/logout",
  profile: "/user/profile",
  dashboard: "/user/dashboard",
  classify: "/waste/classify",
  facilities: "/facilities",
  collectionRequests: "/collection-requests",
  activities: "/user/activities",
  adminDashboard: "/admin/dashboard",
  users: "/admin/users",
  adminFacilities: "/admin/facilities",
  adminRequests: "/admin/collection-requests",
};

export function getErrorMessage(error) {
  return error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    "Something went wrong. Please try again.";
}

export default api;

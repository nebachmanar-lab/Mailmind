import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Create axios instance with base URL
export const api = axios.create({
  baseURL: API_URL,
});

// Automatically attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If token expires, redirect to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// --- Auth ---
export const authApi = {
  register: (email: string, password: string) =>
    api.post("/api/auth/register", { email, password }),

  login: (email: string, password: string) =>
    api.post("/api/auth/login", { email, password }),
};

// --- Emails ---
export const emailsApi = {
  list: () => api.get("/api/emails/"),

  get: (id: number) => api.get(`/api/emails/${id}`),

  create: (data: { sender: string; subject: string; body: string }) =>
    api.post("/api/emails/", data),

  process: (id: number) => api.post(`/api/emails/${id}/process`),

  markRead: (id: number) => api.patch(`/api/emails/${id}/read`),
};
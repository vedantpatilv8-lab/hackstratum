import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 15000,
});

// ============================================================
// REQUEST
// ============================================================

api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("token");

    if (token) {
      config.headers = config.headers || {};

      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ============================================================
// RESPONSE
// ============================================================

api.interceptors.response.use(
  (response) => response,

  (error) => {
    const status =
      error.response?.status;

    const pathname =
      window.location.pathname;

    const isAuthPage =
      pathname === "/login" ||
      pathname === "/register";

    // Any 401 means the request was not authorized —
    // whether the token is missing, invalid, or expired.
    // Previously this only redirected on specific message
    // strings, which meant "Not authorized, no token"
    // (sent when there's no token at all) was never caught,
    // so a logged-out user just saw silent empty data instead
    // of being sent back to /login.
    if (status === 401 && !isAuthPage) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.location.replace("/login");
    }

    return Promise.reject(error);
  }
);

export default api;
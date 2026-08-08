import axios from "axios";
import { STORAGE_KEYS } from "../utils/constants";
import { readStorage, removeStorage } from "../utils/storage";

/**
 * Single axios instance pointed at the existing Node/Express backend.
 * Base URL comes from VITE_API_URL (see .env.example).
 */
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: { "Content-Type": "application/json" },
});

/** Set by AuthProvider so a 401 can clear React state, not just localStorage. */
let onUnauthorized = null;

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

axiosClient.interceptors.request.use((config) => {
  const token = readStorage(STORAGE_KEYS.token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // The auth endpoints answer 401 for wrong credentials; that is a form
    // error, not an expired session, so it must not sign the user out.
    const url = error.config?.url ?? "";
    const isAuthEndpoint = url.startsWith("/auth");

    if (error.response?.status === 401 && !isAuthEndpoint) {
      removeStorage(STORAGE_KEYS.token);
      removeStorage(STORAGE_KEYS.user);
      onUnauthorized?.();
    }

    return Promise.reject(error);
  },
);

export default axiosClient;

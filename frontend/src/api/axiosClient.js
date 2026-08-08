import axios from "axios";
import { STORAGE_KEYS } from "../utils/constants";
import { readStorage, removeStorage } from "../utils/storage";

/**
 * Single axios instance pointed at the existing Node/Express backend.
 * Base URL comes from VITE_API_BASE_URL (see .env.example).
 */
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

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
    if (error.response?.status === 401) {
      removeStorage(STORAGE_KEYS.token);
      removeStorage(STORAGE_KEYS.user);
    }
    return Promise.reject(error);
  },
);

export default axiosClient;

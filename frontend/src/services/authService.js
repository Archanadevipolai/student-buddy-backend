import axiosClient from "../api/axiosClient";
import { AUTH } from "../api/endpoints";

/** POST /api/auth/register — { fullName, email, password } */
export function register(payload) {
  return axiosClient.post(AUTH.register, payload).then((res) => res.data);
}

/** POST /api/auth/login — resolves to { success, token, user } */
export function login(payload) {
  return axiosClient.post(AUTH.login, payload).then((res) => res.data);
}

/** POST /api/auth/forgot-password — { email } */
export function forgotPassword(payload) {
  return axiosClient.post(AUTH.forgotPassword, payload).then((res) => res.data);
}

/** PUT /api/auth/reset-password/:token — { password } */
export function resetPassword(token, payload) {
  return axiosClient.put(AUTH.resetPassword(token), payload).then((res) => res.data);
}

/** GET /api/auth/verify-email/:token */
export function verifyEmail(token) {
  return axiosClient.get(AUTH.verifyEmail(token)).then((res) => res.data);
}

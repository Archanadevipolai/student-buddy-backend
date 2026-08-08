import axiosClient from "../api/axiosClient";
import { AUTH } from "../api/endpoints";

export function register(payload) {
  return axiosClient.post(AUTH.register, payload).then((res) => res.data);
}

export function login(payload) {
  return axiosClient.post(AUTH.login, payload).then((res) => res.data);
}

export function forgotPassword(payload) {
  return axiosClient.post(AUTH.forgotPassword, payload).then((res) => res.data);
}

export function resetPassword(token, payload) {
  return axiosClient.put(AUTH.resetPassword(token), payload).then((res) => res.data);
}

export function verifyEmail(token) {
  return axiosClient.get(AUTH.verifyEmail(token)).then((res) => res.data);
}

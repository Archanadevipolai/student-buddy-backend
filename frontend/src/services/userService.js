import axiosClient from "../api/axiosClient";
import { USER } from "../api/endpoints";

export function getProfile() {
  return axiosClient.get(USER.me).then((res) => res.data);
}

export function updateProfile(payload) {
  return axiosClient.put(USER.me, payload).then((res) => res.data);
}

export function changePassword(payload) {
  return axiosClient.put(USER.changePassword, payload).then((res) => res.data);
}

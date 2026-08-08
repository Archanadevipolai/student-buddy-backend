import axiosClient from "../api/axiosClient";
import { PROBLEMS } from "../api/endpoints";

export function listProblems(params) {
  return axiosClient.get(PROBLEMS.root, { params }).then((res) => res.data);
}

export function searchProblems(params) {
  return axiosClient.get(PROBLEMS.search, { params }).then((res) => res.data);
}

export function getProblem(id) {
  return axiosClient.get(PROBLEMS.byId(id)).then((res) => res.data);
}

export function createProblem(payload) {
  return axiosClient.post(PROBLEMS.root, payload).then((res) => res.data);
}

export function updateProblem(id, payload) {
  return axiosClient.put(PROBLEMS.byId(id), payload).then((res) => res.data);
}

export function deleteProblem(id) {
  return axiosClient.delete(PROBLEMS.byId(id)).then((res) => res.data);
}

export function toggleBookmark(id) {
  return axiosClient.patch(PROBLEMS.bookmark(id)).then((res) => res.data);
}

export function markAsSolved(id, payload) {
  return axiosClient.patch(PROBLEMS.solve(id), payload).then((res) => res.data);
}

export function completeRevision(id, payload) {
  return axiosClient.put(PROBLEMS.revise(id), payload).then((res) => res.data);
}

import axiosClient from "../api/axiosClient";
import { AI } from "../api/endpoints";

export function getHint(payload) {
  return axiosClient.post(AI.hint, payload).then((res) => res.data);
}

export function explainCode(payload) {
  return axiosClient.post(AI.explain, payload).then((res) => res.data);
}

export function analyzeComplexity(payload) {
  return axiosClient.post(AI.complexity, payload).then((res) => res.data);
}

export function reviewCode(payload) {
  return axiosClient.post(AI.review, payload).then((res) => res.data);
}

export function dryRunCode(payload) {
  return axiosClient.post(AI.dryRun, payload).then((res) => res.data);
}

export function generateInterviewQuestions(payload) {
  return axiosClient.post(AI.interview, payload).then((res) => res.data);
}

export function generateRevisionPlan(payload) {
  return axiosClient.post(AI.revisionPlan, payload).then((res) => res.data);
}

import axiosClient from "../api/axiosClient";
import { DASHBOARD } from "../api/endpoints";

export function getSummary() {
  return axiosClient.get(DASHBOARD.summary).then((res) => res.data);
}

export function getStats() {
  return axiosClient.get(DASHBOARD.stats).then((res) => res.data);
}

export function getStreak() {
  return axiosClient.get(DASHBOARD.streak).then((res) => res.data);
}

export function getProgress(params) {
  return axiosClient.get(DASHBOARD.progress, { params }).then((res) => res.data);
}

export function getDifficultyBreakdown() {
  return axiosClient.get(DASHBOARD.difficulty).then((res) => res.data);
}

export function getPlatformBreakdown() {
  return axiosClient.get(DASHBOARD.platform).then((res) => res.data);
}

export function getRevisionDashboard() {
  return axiosClient.get(DASHBOARD.revision).then((res) => res.data);
}

export function getMonthlyAnalytics(params) {
  return axiosClient.get(DASHBOARD.monthly, { params }).then((res) => res.data);
}

export function getYearlyAnalytics(params) {
  return axiosClient.get(DASHBOARD.yearly, { params }).then((res) => res.data);
}

export function getHeatmap(params) {
  return axiosClient.get(DASHBOARD.heatmap, { params }).then((res) => res.data);
}

/**
 * Mirrors the routes already exposed by the existing Express backend
 * (src/routes/*.routes.js). Nothing here is invented — keep this file in sync
 * with the backend router definitions.
 */

export const AUTH = {
  register: "/auth/register",
  login: "/auth/login",
  forgotPassword: "/auth/forgot-password",
  resetPassword: (token) => `/auth/reset-password/${token}`,
  verifyEmail: (token) => `/auth/verify-email/${token}`,
};

export const USER = {
  me: "/user/me",
  changePassword: "/user/change-password",
};

export const PROBLEMS = {
  root: "/problems",
  search: "/problems/search",
  byId: (id) => `/problems/${id}`,
  bookmark: (id) => `/problems/${id}/bookmark`,
  solve: (id) => `/problems/${id}/solve`,
  revise: (id) => `/problems/${id}/revise`,
};

export const AI = {
  hint: "/ai/hint",
  explain: "/ai/explain",
  complexity: "/ai/complexity",
  review: "/ai/review",
  dryRun: "/ai/dry-run",
  interview: "/ai/interview",
  revisionPlan: "/ai/revision-plan",
};

export const DASHBOARD = {
  summary: "/dashboard",
  stats: "/dashboard/stats",
  streak: "/dashboard/streak",
  progress: "/dashboard/progress",
  difficulty: "/dashboard/difficulty",
  platform: "/dashboard/platform",
  revision: "/dashboard/revision",
  monthly: "/dashboard/monthly",
  yearly: "/dashboard/yearly",
  heatmap: "/dashboard/heatmap",
};

export const HEALTH = "/health";

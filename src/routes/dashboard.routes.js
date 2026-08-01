const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const {
  getDashboardStats,
  getDailyStreak,
  getProgressAnalytics,
  getDifficultyAnalytics,
  getPlatformAnalytics,
  getDashboardSummary,
  getRevisionDashboard,
  getMonthlyAnalytics,
  getYearlyAnalytics,
  getHeatmapAnalytics,
} = require("../controllers/dashboard.controller");

router.get("/stats", authMiddleware, getDashboardStats);

router.get("/streak", authMiddleware, getDailyStreak);
router.get("/progress", authMiddleware, getProgressAnalytics);

router.get(
  "/difficulty",
  authMiddleware,
  getDifficultyAnalytics,
);

router.get(
  "/platform",
  authMiddleware,
  getPlatformAnalytics
);

router.get("/", authMiddleware, getDashboardSummary);
router.get("/revision", authMiddleware, getRevisionDashboard);

router.get(
  "/monthly",
  authMiddleware,
  getMonthlyAnalytics
);

router.get("/yearly", authMiddleware, getYearlyAnalytics);

router.get("/heatmap", authMiddleware, getHeatmapAnalytics);

module.exports = router;
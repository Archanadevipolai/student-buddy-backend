console.log("✅ AI ROUTES FILE LOADED");

const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const {
  getHint,
  explainCode,
  analyzeComplexity,
  reviewCode,
  dryRunCode,
  generateInterviewQuestions,
  generateRevisionPlan,
} = require("../controllers/ai.controller");

router.post("/hint", authMiddleware, getHint);

router.post("/explain", authMiddleware, explainCode);

router.post(
  "/complexity",
  authMiddleware,
  analyzeComplexity,
);

router.post(
  "/review",
  authMiddleware,
  reviewCode
);

router.post("/dry-run", authMiddleware, dryRunCode);

router.post(
  "/interview",
  authMiddleware,
  generateInterviewQuestions
);

router.post(
  "/revision-plan",
  authMiddleware,
  generateRevisionPlan
);

module.exports = router;
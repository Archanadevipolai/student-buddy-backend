const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const {
  createProblem,
   getAllProblems,
   getProblemById,
   updateProblem,
   deleteProblem,
   toggleBookmark,
   markAsSolved,
   completeRevision,
   searchProblems,

} = require("../controllers/problem.controller");

router.post("/", authMiddleware, createProblem);

router.get("/", authMiddleware, getAllProblems);

router.get("/search", authMiddleware, searchProblems);

router.get("/:id", authMiddleware, getProblemById);

router.put("/:id", authMiddleware, updateProblem);

router.patch("/:id/bookmark", authMiddleware, toggleBookmark);

router.patch("/:id/solve", authMiddleware, markAsSolved);

router.delete("/:id", authMiddleware, deleteProblem);

router.put(
  "/:id/revise",
  authMiddleware,
  completeRevision
);
module.exports = router;
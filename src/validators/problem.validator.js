const { body } = require("express-validator");

const createProblemValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required"),

  body("difficulty")
    .isIn(["Easy", "Medium", "Hard"])
    .withMessage("Invalid difficulty"),

  body("platform")
    .isIn(["LeetCode", "Codeforces", "CodeChef", "HackerRank"])
    .withMessage("Invalid platform"),

  body("url")
    .isURL()
    .withMessage("Invalid URL"),
];

module.exports = {
  createProblemValidator,
};
const { body, validationResult } = require("express-validator");

// ================= REGISTER VALIDATION =================
const registerValidation = [

    body("password").custom((value) => {
  console.log("Password received:", value);
  return true;
}),

  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Full Name is required"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
];

// ================= LOGIN VALIDATION =================
const loginValidation = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email"),

  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];

// ================= VALIDATION RESULT =================
const validate = (req, res, next) => {
     console.log("Request Body:", req.body);

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  next();
};

// ================= EXPORTS =================
module.exports = {
  registerValidation,
  loginValidation,
  validate,
};
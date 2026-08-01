const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const problemRoutes = require("./routes/problem.routes");

const aiRoutes = require("./routes/ai.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const app = express();
const errorMiddleware = require("./middleware/error.middleware");

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/problems", problemRoutes);
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Student Buddy Backend 🚀",
  });
});

app.use("/api/ai", aiRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use(errorMiddleware);
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student Buddy Backend is running!",
  });
});

console.log("===== APP LOADED =====");
module.exports = app;
require("dotenv").config();

console.log("✅ server.js loaded");

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  console.log("Inside startServer");

  try {
    console.log("Calling connectDB...");
    await connectDB();
    console.log("connectDB finished");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
};


startServer();
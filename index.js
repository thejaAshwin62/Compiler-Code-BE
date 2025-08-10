import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import compilerRoutes from "./routes/compilerRoutes.js";

// Load environment variables
dotenv.config();

// Debug environment variables
console.log("Environment Variables Debug:");
console.log("PORT:", process.env.PORT);
console.log("NODE_ENV:", process.env.NODE_ENV);
console.log(
  "RAPIDAPI_KEY:",
  process.env.RAPIDAPI_KEY
    ? `${process.env.RAPIDAPI_KEY.substring(0, 10)}...`
    : "MISSING"
);
console.log("RAPIDAPI_HOST:", process.env.RAPIDAPI_HOST);
console.log("JUDGE0_BASE_URL:", process.env.JUDGE0_BASE_URL);
console.log("---");

const app = express();
const PORT = process.env.PORT || 5432;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

// Middleware
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/compiler", compilerRoutes);

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Judge0 Compiler Service is running" });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Error:", error);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error:
      process.env.NODE_ENV === "development"
        ? error.message
        : "Something went wrong",
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Judge0 Compiler Service running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
});

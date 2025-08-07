/**
 * Compiler Routes
 * Defines API endpoints for code compilation
 */

import express from "express";
import compilerController from "../controllers/compilerController.js";

const router = express.Router();

// POST /api/compiler/execute - Execute code
router.post("/execute", compilerController.executeCode);

// GET /api/compiler/submission/:token - Get submission by token
router.get("/submission/:token", compilerController.getSubmission);

// GET /api/compiler/languages - Get all available languages from Judge0
router.get("/languages", compilerController.getLanguages);

// GET /api/compiler/supported-languages - Get locally supported languages
router.get("/supported-languages", compilerController.getSupportedLanguages);

// GET /api/compiler/system-info - Get Judge0 system information
router.get("/system-info", compilerController.getSystemInfo);

// GET /api/compiler/health - Health check
router.get("/health", compilerController.healthCheck);

export default router;

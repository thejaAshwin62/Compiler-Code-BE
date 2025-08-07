/**
 * Compiler Controller
 * Handles HTTP requests for code compilation
 */

import compilerService from "../services/compilerService.js";

class CompilerController {
  /**
   * Compile and execute code
   * POST /api/compiler/execute
   */
  async executeCode(req, res) {
    try {
      const { sourceCode, language, stdin } = req.body;

      // Validate required fields
      if (!sourceCode) {
        return res.status(400).json({
          success: false,
          message: "Source code is required",
        });
      }

      if (!language) {
        return res.status(400).json({
          success: false,
          message: "Language is required",
        });
      }

      // Check if language is supported
      const supportedLanguages = compilerService.getSupportedLanguages();
      if (!supportedLanguages.includes(language.toLowerCase())) {
        return res.status(400).json({
          success: false,
          message: `Unsupported language: ${language}. Supported languages: ${supportedLanguages.join(
            ", "
          )}`,
        });
      }

      // Submit code for execution
      const result = await compilerService.submitCode(
        sourceCode,
        language,
        stdin
      );

      res.json({
        success: true,
        data: result,
        message: "Code executed successfully",
      });
    } catch (error) {
      console.error("CompilerController.executeCode error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to execute code",
        error: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  }

  /**
   * Get submission result by token
   * GET /api/compiler/submission/:token
   */
  async getSubmission(req, res) {
    try {
      const { token } = req.params;

      if (!token) {
        return res.status(400).json({
          success: false,
          message: "Token is required",
        });
      }

      const result = await compilerService.getSubmission(token);

      res.json({
        success: true,
        data: result,
        message: "Submission retrieved successfully",
      });
    } catch (error) {
      console.error("CompilerController.getSubmission error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to retrieve submission",
        error: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  }

  /**
   * Get available languages
   * GET /api/compiler/languages
   */
  async getLanguages(req, res) {
    try {
      const languages = await compilerService.getLanguages();

      res.json({
        success: true,
        data: languages,
        message: "Languages retrieved successfully",
      });
    } catch (error) {
      console.error("CompilerController.getLanguages error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to retrieve languages",
        error: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  }

  /**
   * Get supported languages (local list)
   * GET /api/compiler/supported-languages
   */
  async getSupportedLanguages(req, res) {
    try {
      const supportedLanguages = compilerService.getSupportedLanguages();

      res.json({
        success: true,
        data: supportedLanguages,
        message: "Supported languages retrieved successfully",
      });
    } catch (error) {
      console.error("CompilerController.getSupportedLanguages error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to retrieve supported languages",
        error: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  }

  /**
   * Get system information
   * GET /api/compiler/system-info
   */
  async getSystemInfo(req, res) {
    try {
      const systemInfo = await compilerService.getSystemInfo();

      res.json({
        success: true,
        data: systemInfo,
        message: "System information retrieved successfully",
      });
    } catch (error) {
      console.error("CompilerController.getSystemInfo error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to retrieve system information",
        error: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  }

  /**
   * Health check endpoint
   * GET /api/compiler/health
   */
  async healthCheck(req, res) {
    try {
      res.json({
        success: true,
        data: {
          status: "healthy",
          timestamp: new Date().toISOString(),
          service: "Judge0 Compiler Service",
        },
        message: "Service is healthy",
      });
    } catch (error) {
      console.error("CompilerController.healthCheck error:", error);
      res.status(500).json({
        success: false,
        message: "Service health check failed",
        error: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  }
}

export default new CompilerController();

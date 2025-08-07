/**
 * Judge0 Compiler Service
 * Handles code compilation using Judge0 API
 */
import dotenv from 'dotenv';
dotenv.config();

class CompilerService {
  constructor() {
    this.baseURL =
      process.env.JUDGE0_BASE_URL || "https://judge0-ce.p.rapidapi.com";
    this.apiKey = process.env.RAPIDAPI_KEY;
    this.apiHost = process.env.RAPIDAPI_HOST;

    console.log("CompilerService initialized with:", {
      baseURL: this.baseURL,
      apiKey: this.apiKey ? `${this.apiKey.substring(0, 10)}...` : "MISSING",
      apiHost: this.apiHost,
    });

    // Language IDs for Judge0
    this.languageIds = {
      javascript: 63, // Node.js
      python: 71, // Python 3
      java: 62, // Java
      cpp: 54, // C++ (GCC 9.2.0)
      c: 50, // C (GCC 9.2.0)
      csharp: 51, // C# (.NET Core)
      php: 68, // PHP
      ruby: 72, // Ruby
      go: 60, // Go
      rust: 73, // Rust
      kotlin: 78, // Kotlin
      typescript: 74, // TypeScript
      swift: 83, // Swift
      scala: 81, // Scala
      html: 43, // HTML
      css: 44, // CSS
    };
  }

  /**
   * Get headers for Judge0 API requests
   */
  getHeaders() {
    const headers = {
      "Content-Type": "application/json",
      "x-rapidapi-key": this.apiKey,
      "x-rapidapi-host": this.apiHost,
    };

    console.log("API Headers:", {
      "Content-Type": headers["Content-Type"],
      "x-rapidapi-key": this.apiKey
        ? `${this.apiKey.substring(0, 10)}...`
        : "MISSING",
      "x-rapidapi-host": headers["x-rapidapi-host"],
    });

    return headers;
  }

  /**
   * Get language ID from language name
   */
  getLanguageId(language) {
    const langId = this.languageIds[language.toLowerCase()];
    if (!langId) {
      throw new Error(`Unsupported language: ${language}`);
    }
    return langId;
  }

  /**
   * Submit code for compilation
   */
  async submitCode(sourceCode, language, stdin = "") {
    try {
      const languageId = this.getLanguageId(language);

      const submission = {
        source_code: Buffer.from(sourceCode).toString("base64"),
        language_id: languageId,
      };

      // Only add stdin if it's provided and not empty
      if (stdin && stdin.trim()) {
        submission.stdin = Buffer.from(stdin).toString("base64");
      }

      console.log("Submission payload:", {
        language_id: submission.language_id,
        source_code_length: submission.source_code.length,
        has_stdin: !!submission.stdin,
      });

      const response = await fetch(
        `${this.baseURL}/submissions?base64_encoded=true&wait=true`,
        {
          method: "POST",
          headers: this.getHeaders(),
          body: JSON.stringify(submission),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Judge0 API error details:", {
          status: response.status,
          statusText: response.statusText,
          body: errorText,
          headers: Object.fromEntries(response.headers.entries()),
        });
        throw new Error(
          `Judge0 API error: ${response.status} ${response.statusText} - ${errorText}`
        );
      }

      const result = await response.json();
      return this.formatResult(result);
    } catch (error) {
      console.error("CompilerService.submitCode error:", error);
      throw error;
    }
  }

  /**
   * Get submission by token
   */
  async getSubmission(token) {
    try {
      const response = await fetch(
        `${this.baseURL}/submissions/${token}?base64_encoded=true`,
        {
          method: "GET",
          headers: this.getHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error(
          `Judge0 API error: ${response.status} ${response.statusText}`
        );
      }

      const result = await response.json();
      return this.formatResult(result);
    } catch (error) {
      console.error("CompilerService.getSubmission error:", error);
      throw error;
    }
  }

  /**
   * Format Judge0 result for frontend consumption
   */
  formatResult(result) {
    return {
      token: result.token,
      status: {
        id: result.status?.id,
        description: result.status?.description,
      },
      stdout: result.stdout
        ? Buffer.from(result.stdout, "base64").toString()
        : null,
      stderr: result.stderr
        ? Buffer.from(result.stderr, "base64").toString()
        : null,
      compile_output: result.compile_output
        ? Buffer.from(result.compile_output, "base64").toString()
        : null,
      message: result.message
        ? Buffer.from(result.message, "base64").toString()
        : null,
      time: result.time,
      memory: result.memory,
      exit_code: result.exit_code,
      exit_signal: result.exit_signal,
      created_at: result.created_at,
      finished_at: result.finished_at,
    };
  }

  /**
   * Get available languages
   */
  async getLanguages() {
    try {
      const response = await fetch(`${this.baseURL}/languages`, {
        method: "GET",
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(
          `Judge0 API error: ${response.status} ${response.statusText}`
        );
      }

      return await response.json();
    } catch (error) {
      console.error("CompilerService.getLanguages error:", error);
      throw error;
    }
  }

  /**
   * Get system info
   */
  async getSystemInfo() {
    try {
      const response = await fetch(`${this.baseURL}/system_info`, {
        method: "GET",
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(
          `Judge0 API error: ${response.status} ${response.statusText}`
        );
      }

      return await response.json();
    } catch (error) {
      console.error("CompilerService.getSystemInfo error:", error);
      throw error;
    }
  }

  /**
   * Get supported languages list
   */
  getSupportedLanguages() {
    return Object.keys(this.languageIds);
  }
}

export default new CompilerService();

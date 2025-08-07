import dotenv from "dotenv";

// Load environment variables
dotenv.config();

console.log("=== Environment Variables Test ===");
console.log("PORT:", process.env.PORT);
console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("RAPIDAPI_KEY:", process.env.RAPIDAPI_KEY);
console.log("RAPIDAPI_HOST:", process.env.RAPIDAPI_HOST);
console.log("JUDGE0_BASE_URL:", process.env.JUDGE0_BASE_URL);
console.log("================================");

// Test the Judge0 API with proper headers
const testJudge0API = async () => {
  try {
    const headers = {
      "Content-Type": "application/json",
      "x-rapidapi-key": process.env.RAPIDAPI_KEY,
      "x-rapidapi-host": process.env.RAPIDAPI_HOST,
    };

    console.log("Testing Judge0 API with headers:", {
      "Content-Type": headers["Content-Type"],
      "x-rapidapi-key": headers["x-rapidapi-key"]
        ? `${headers["x-rapidapi-key"].substring(0, 10)}...`
        : "MISSING",
      "x-rapidapi-host": headers["x-rapidapi-host"],
    });

    const response = await fetch(
      "https://judge0-ce.p.rapidapi.com/languages/63",
      {
        method: "GET",
        headers: headers,
      }
    );

    console.log("Response status:", response.status);
    console.log(
      "Response headers:",
      Object.fromEntries(response.headers.entries())
    );

    if (response.ok) {
      const data = await response.json();
      console.log("API Response:", data);
    } else {
      const errorText = await response.text();
      console.error("API Error:", errorText);
    }
  } catch (error) {
    console.error("Test error:", error);
  }
};

testJudge0API();

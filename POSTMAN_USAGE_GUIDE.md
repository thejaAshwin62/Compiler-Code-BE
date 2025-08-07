# Judge0 Compiler Service - Postman API Usage Guide

## Server Setup

First, start your server:

```bash
cd d:\MyProjects\Ai-Code-Editor\Compiler-Code
npm run dev
```

Server will run on: `http://localhost:5432`

## Postman Collection Setup

### Base URL

Set up a Postman environment variable:

- Variable: `base_url`
- Value: `http://localhost:5432`

---

## API Endpoints Testing

### 1. Health Check

**Method:** GET  
**URL:** `{{base_url}}/health`  
**Headers:** None required

**Expected Response:**

```json
{
  "status": "OK",
  "message": "Judge0 Compiler Service is running"
}
```

---

### 2. Get Supported Languages

**Method:** GET  
**URL:** `{{base_url}}/api/compiler/supported-languages`  
**Headers:**

- `Content-Type: application/json`

**Expected Response:**

```json
{
  "success": true,
  "data": [
    "javascript",
    "python",
    "java",
    "cpp",
    "c",
    "csharp",
    "php",
    "ruby",
    "go",
    "rust",
    "kotlin",
    "typescript",
    "swift",
    "scala",
    "html",
    "css"
  ],
  "message": "Supported languages retrieved successfully"
}
```

---

### 3. Execute JavaScript Code

**Method:** POST  
**URL:** `{{base_url}}/api/compiler/execute`  
**Headers:**

- `Content-Type: application/json`

**Body (raw JSON):**

```json
{
  "sourceCode": "console.log('Hello, World from Judge0!');",
  "language": "javascript"
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "token": "submission_token_here",
    "status": {
      "id": 3,
      "description": "Accepted"
    },
    "stdout": "Hello, World from Judge0!\n",
    "stderr": null,
    "compile_output": null,
    "message": null,
    "time": "0.001",
    "memory": 2048,
    "exit_code": 0,
    "exit_signal": null,
    "created_at": "2025-01-01T00:00:00.000Z",
    "finished_at": "2025-01-01T00:00:01.000Z"
  },
  "message": "Code executed successfully"
}
```

---

### 4. Execute Python Code

**Method:** POST  
**URL:** `{{base_url}}/api/compiler/execute`  
**Headers:**

- `Content-Type: application/json`

**Body (raw JSON):**

```json
{
  "sourceCode": "print('Hello, Python!')\nprint('Math:', 2 + 3)",
  "language": "python"
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "token": "submission_token_here",
    "status": {
      "id": 3,
      "description": "Accepted"
    },
    "stdout": "Hello, Python!\nMath: 5\n",
    "stderr": null,
    "compile_output": null,
    "message": null,
    "time": "0.002",
    "memory": 3584,
    "exit_code": 0
  },
  "message": "Code executed successfully"
}
```

---

### 5. Execute Python Code with Input

**Method:** POST  
**URL:** `{{base_url}}/api/compiler/execute`  
**Headers:**

- `Content-Type: application/json`

**Body (raw JSON):**

```json
{
  "sourceCode": "name = input('Enter your name: ')\nprint(f'Hello, {name}!')",
  "language": "python",
  "stdin": "John Doe"
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "token": "submission_token_here",
    "status": {
      "id": 3,
      "description": "Accepted"
    },
    "stdout": "Enter your name: Hello, John Doe!\n",
    "stderr": null,
    "compile_output": null,
    "message": null,
    "time": "0.003",
    "memory": 3584,
    "exit_code": 0
  },
  "message": "Code executed successfully"
}
```

---

### 6. Execute Java Code

**Method:** POST  
**URL:** `{{base_url}}/api/compiler/execute`  
**Headers:**

- `Content-Type: application/json`

**Body (raw JSON):**

```json
{
  "sourceCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n        System.out.println(\"Sum: \" + (10 + 20));\n    }\n}",
  "language": "java"
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "token": "submission_token_here",
    "status": {
      "id": 3,
      "description": "Accepted"
    },
    "stdout": "Hello, Java!\nSum: 30\n",
    "stderr": null,
    "compile_output": null,
    "message": null,
    "time": "0.150",
    "memory": 15360,
    "exit_code": 0
  },
  "message": "Code executed successfully"
}
```

---

### 7. Execute C++ Code

**Method:** POST  
**URL:** `{{base_url}}/api/compiler/execute`  
**Headers:**

- `Content-Type: application/json`

**Body (raw JSON):**

```json
{
  "sourceCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello, C++!\" << endl;\n    cout << \"Result: \" << 15 * 4 << endl;\n    return 0;\n}",
  "language": "cpp"
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "token": "submission_token_here",
    "status": {
      "id": 3,
      "description": "Accepted"
    },
    "stdout": "Hello, C++!\nResult: 60\n",
    "stderr": null,
    "compile_output": null,
    "message": null,
    "time": "0.005",
    "memory": 2048,
    "exit_code": 0
  },
  "message": "Code executed successfully"
}
```

---

### 8. Execute Code with Compilation Error

**Method:** POST  
**URL:** `{{base_url}}/api/compiler/execute`  
**Headers:**

- `Content-Type: application/json`

**Body (raw JSON):**

```json
{
  "sourceCode": "console.log('Hello')\nconsole.log(undefinedVariable);",
  "language": "javascript"
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "token": "submission_token_here",
    "status": {
      "id": 5,
      "description": "Time Limit Exceeded"
    },
    "stdout": "Hello\n",
    "stderr": "ReferenceError: undefinedVariable is not defined\n    at Object.<anonymous> (/tmp/submission.js:2:13)\n",
    "compile_output": null,
    "message": null,
    "time": null,
    "memory": null,
    "exit_code": 1
  },
  "message": "Code executed successfully"
}
```

---

### 9. Get Submission by Token

**Method:** GET  
**URL:** `{{base_url}}/api/compiler/submission/{token}`  
**Headers:**

- `Content-Type: application/json`

Replace `{token}` with actual token from previous execution.

**Example URL:** `{{base_url}}/api/compiler/submission/abc123def456`

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "token": "abc123def456",
    "status": {
      "id": 3,
      "description": "Accepted"
    },
    "stdout": "Hello, World!\n",
    "stderr": null,
    "compile_output": null,
    "message": null,
    "time": "0.001",
    "memory": 2048,
    "exit_code": 0
  },
  "message": "Submission retrieved successfully"
}
```

---

### 10. Get All Available Languages from Judge0

**Method:** GET  
**URL:** `{{base_url}}/api/compiler/languages`  
**Headers:**

- `Content-Type: application/json`

**Expected Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 45,
      "name": "Assembly (NASM 2.14.02)"
    },
    {
      "id": 46,
      "name": "Bash (5.0.0)"
    },
    {
      "id": 47,
      "name": "Basic (FBC 1.07.1)"
    }
    // ... more languages
  ],
  "message": "Languages retrieved successfully"
}
```

---

### 11. Get System Information

**Method:** GET  
**URL:** `{{base_url}}/api/compiler/system-info`  
**Headers:**

- `Content-Type: application/json`

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "version": "1.13.0",
    "homepage": "https://judge0.com",
    "source_code": "https://github.com/judge0/judge0",
    "maintainer": "Herman Zvonimir Došilović <hermanz.dosilovic@gmail.com>"
  },
  "message": "System information retrieved successfully"
}
```

---

### 12. Service Health Check (Internal)

**Method:** GET  
**URL:** `{{base_url}}/api/compiler/health`  
**Headers:**

- `Content-Type: application/json`

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "timestamp": "2025-01-01T12:00:00.000Z",
    "service": "Judge0 Compiler Service"
  },
  "message": "Service is healthy"
}
```

---

## Error Responses

### Missing Source Code

**Request:**

```json
{
  "language": "javascript"
}
```

**Response:**

```json
{
  "success": false,
  "message": "Source code is required"
}
```

### Missing Language

**Request:**

```json
{
  "sourceCode": "console.log('hello');"
}
```

**Response:**

```json
{
  "success": false,
  "message": "Language is required"
}
```

### Unsupported Language

**Request:**

```json
{
  "sourceCode": "print('hello')",
  "language": "pascal"
}
```

**Response:**

```json
{
  "success": false,
  "message": "Unsupported language: pascal. Supported languages: javascript, python, java, cpp, c, csharp, php, ruby, go, rust, kotlin, typescript, swift, scala, html, css"
}
```

---

## Status Codes Reference

| Status ID | Description             |
| --------- | ----------------------- |
| 1         | In Queue                |
| 2         | Processing              |
| 3         | Accepted                |
| 4         | Wrong Answer            |
| 5         | Time Limit Exceeded     |
| 6         | Compilation Error       |
| 7         | Runtime Error (SIGSEGV) |
| 8         | Runtime Error (SIGXFSZ) |
| 9         | Runtime Error (SIGFPE)  |
| 10        | Runtime Error (SIGABRT) |
| 11        | Runtime Error (NZEC)    |
| 12        | Runtime Error (Other)   |
| 13        | Internal Error          |
| 14        | Exec Format Error       |

---

## Testing Steps

1. **Start the server:**

   ```bash
   cd d:\MyProjects\Ai-Code-Editor\Compiler-Code
   npm run dev
   ```

2. **Test health check first:**

   - GET `http://localhost:5432/health`

3. **Get supported languages:**

   - GET `http://localhost:5432/api/compiler/supported-languages`

4. **Test code execution:**

   - Start with simple JavaScript: `console.log('Hello, World!');`
   - Try Python with input/output
   - Test compilation languages like Java, C++

5. **Test error cases:**

   - Missing parameters
   - Syntax errors in code
   - Unsupported languages

6. **Verify responses:**
   - Check `success` field
   - Verify `stdout` contains expected output
   - Check `status.description` for execution status

---

## Tips for Testing

1. **Environment Variables:** Ensure your `.env` file has the correct API keys
2. **Network:** Make sure you have internet access for Judge0 API calls
3. **Rate Limiting:** Judge0 may have rate limits, wait between requests if needed
4. **Base64 Encoding:** The service handles base64 encoding automatically
5. **Long Running Code:** Use simple, quick-executing code for testing

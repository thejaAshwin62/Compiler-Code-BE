# Judge0 Compiler Service

A Node.js service for code compilation and execution using the Judge0 API. This service provides a REST API to compile and run code in multiple programming languages.

## Features

- **Multi-language Support**: JavaScript, Python, Java, C++, C, C#, PHP, Ruby, Go, Rust, Kotlin, TypeScript, Swift, Scala
- **RESTful API**: Clean and easy-to-use REST endpoints
- **MVC Architecture**: Well-structured codebase with separation of concerns
- **Error Handling**: Comprehensive error handling and validation
- **Environment Configuration**: Secure API key management

## Installation

1. Clone the repository
2. Navigate to the Compiler-Code directory
3. Install dependencies:

```bash
npm install
```

4. Configure environment variables in `.env` file
5. Start the service:

```bash
npm run dev  # Development mode
npm start    # Production mode
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3001
NODE_ENV=development
RAPIDAPI_KEY=your_rapidapi_key_here
RAPIDAPI_HOST=judge0-ce.p.rapidapi.com
JUDGE0_BASE_URL=https://judge0-ce.p.rapidapi.com
```

## API Endpoints

### Execute Code

**POST** `/api/compiler/execute`

Execute source code in the specified language.

**Request Body:**

```json
{
  "sourceCode": "console.log('Hello, World!');",
  "language": "javascript",
  "stdin": "optional input data"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "token": "submission_token",
    "status": {
      "id": 3,
      "description": "Accepted"
    },
    "stdout": "Hello, World!\n",
    "stderr": null,
    "compile_output": null,
    "time": "0.001",
    "memory": 2048,
    "exit_code": 0
  },
  "message": "Code executed successfully"
}
```

### Get Submission

**GET** `/api/compiler/submission/:token`

Retrieve submission results by token.

**Response:**

```json
{
  "success": true,
  "data": {
    "token": "submission_token",
    "status": {
      "id": 3,
      "description": "Accepted"
    },
    "stdout": "Hello, World!\n",
    "stderr": null,
    "time": "0.001",
    "memory": 2048
  },
  "message": "Submission retrieved successfully"
}
```

### Get Supported Languages

**GET** `/api/compiler/supported-languages`

Get list of locally supported programming languages.

**Response:**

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
    "scala"
  ],
  "message": "Supported languages retrieved successfully"
}
```

### Get All Languages

**GET** `/api/compiler/languages`

Get complete list of languages available in Judge0.

### System Information

**GET** `/api/compiler/system-info`

Get Judge0 system information.

### Health Check

**GET** `/api/compiler/health`

Check service health status.

## Language Support

| Language   | Extension | Judge0 ID |
| ---------- | --------- | --------- |
| JavaScript | .js       | 63        |
| Python     | .py       | 71        |
| Java       | .java     | 62        |
| C++        | .cpp      | 54        |
| C          | .c        | 50        |
| C#         | .cs       | 51        |
| PHP        | .php      | 68        |
| Ruby       | .rb       | 72        |
| Go         | .go       | 60        |
| Rust       | .rs       | 73        |
| Kotlin     | .kt       | 78        |
| TypeScript | .ts       | 74        |
| Swift      | .swift    | 83        |
| Scala      | .scala    | 81        |

## Usage Examples

### JavaScript Execution

```bash
curl -X POST http://localhost:3001/api/compiler/execute \
  -H "Content-Type: application/json" \
  -d '{
    "sourceCode": "console.log(\"Hello, World!\");",
    "language": "javascript"
  }'
```

### Python with Input

```bash
curl -X POST http://localhost:3001/api/compiler/execute \
  -H "Content-Type: application/json" \
  -d '{
    "sourceCode": "name = input(\"Enter name: \")\nprint(f\"Hello, {name}!\")",
    "language": "python",
    "stdin": "John"
  }'
```

### Java Program

```bash
curl -X POST http://localhost:3001/api/compiler/execute \
  -H "Content-Type: application/json" \
  -d '{
    "sourceCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}",
    "language": "java"
  }'
```

## Error Handling

The service returns structured error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error information (development mode only)"
}
```

Common HTTP status codes:

- `200`: Success
- `400`: Bad Request (validation errors)
- `500`: Internal Server Error

## Project Structure

```
Compiler-Code/
├── controllers/
│   └── compilerController.js
├── routes/
│   └── compilerRoutes.js
├── services/
│   └── compilerService.js
├── index.js
├── package.json
├── .env
└── README.md
```

## Security Considerations

- API keys are stored in environment variables
- Input validation prevents malicious code injection
- Rate limiting should be implemented for production use
- CORS is configured for cross-origin requests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License

## Support

For issues and questions, please refer to the Judge0 documentation: https://ce.judge0.com/

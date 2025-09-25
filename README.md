# Basic Node.js JWT Authentication API

A simple and secure JWT-based authentication API built with Express.js.

## Features

- JWT token generation and verification
- Protected routes with middleware
- Environment-based configuration
- Error handling and validation
- Clean code structure

## Quick Start

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Setup environment:**
   ```bash
   cp .env.example .env
   ```
   Update the `JWT_SECRET` in `.env` with a strong secret key.

3. **Start the server:**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api` | Welcome message | No |
| POST | `/api/login` | Login and get JWT token | No |
| GET | `/api/profile` | Get user profile | Yes |

## Usage Example

**Login:**
```bash
curl -X POST http://localhost:3100/api/login \
  -H "Content-Type: application/json"
```

**Access protected route:**
```bash
curl -X GET http://localhost:3100/api/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Environment Variables

- `JWT_SECRET` - Secret key for JWT signing (required)
- `PORT` - Server port (default: 3100)

## Tech Stack

- Node.js (>=16.0.0)
- Express.js
- jsonwebtoken
- dotenv

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
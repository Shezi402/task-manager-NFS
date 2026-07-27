# Task Manager — Backend API

REST API built with Node.js, Express, and MongoDB (Mongoose). Provides full CRUD for a `Task` resource.

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- CORS + dotenv

## Setup

```bash
npm install
cp .env.example .env   # then fill in your MongoDB URI
npm run dev             # nodemon, for local development
# or
npm start
```

Requires a running MongoDB instance (local or Atlas connection string in `.env`).

## Environment Variables

| Variable       | Description                          |
|----------------|---------------------------------------|
| `PORT`         | Port the server listens on            |
| `MONGO_URI`    | MongoDB connection string             |
| `CLIENT_ORIGIN`| Allowed CORS origin (frontend URL)    |

## API Endpoints

Base URL: `/api/tasks`

| Method | Endpoint         | Description         |
|--------|------------------|----------------------|
| GET    | `/api/tasks`     | Get all tasks         |
| GET    | `/api/tasks/:id` | Get a single task     |
| POST   | `/api/tasks`     | Create a new task      |
| PUT    | `/api/tasks/:id` | Update a task          |
| DELETE | `/api/tasks/:id` | Delete a task          |

### Task Schema

```json
{
  "title": "string (required, 3-100 chars)",
  "description": "string (optional, max 500 chars)",
  "status": "pending | in-progress | completed",
  "priority": "low | medium | high"
}
```

### Example Response

```json
{
  "success": true,
  "data": {
    "_id": "665f1c2e...",
    "title": "Finish CRUD assignment",
    "description": "Backend + frontend + video",
    "status": "in-progress",
    "priority": "high",
    "createdAt": "2026-07-23T10:00:00.000Z",
    "updatedAt": "2026-07-23T10:00:00.000Z"
  }
}
```

All error responses follow `{ success: false, message: "..." }` with an appropriate HTTP status code (400, 404, 500).

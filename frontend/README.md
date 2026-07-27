# Task Manager — Frontend

React (Vite) UI for the Task Manager CRUD app. Talks to the Express + MongoDB backend in `/backend`.

## Tech Stack
- React 18 + Vite
- Axios for API calls
- Plain CSS (no framework)

## Features
- Create tasks via a form (title, description, status, priority) with client-side validation
- List all tasks with loading, error (with retry), and empty states
- Inline edit per task with its own saving state
- Delete with an inline confirm step and its own deleting state
- Toast feedback for every successful/failed action

## Setup

```bash
npm install
cp .env.example .env   # point VITE_API_URL at your backend
npm run dev
```

Runs on `http://localhost:5173` by default. Make sure the backend is running first.

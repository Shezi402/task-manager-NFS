# Task Manager — Full CRUD (MERN)

A full-stack Task Manager: an Express + MongoDB REST API and a React (Vite) frontend that consumes it. Built as the "Full CRUD: Frontend Talking to Your Own Backend" assignment.

## Structure

```
task-manager/
├── backend/     Express + MongoDB REST API
└── frontend/    React (Vite) UI
```

Each folder has its own README with setup details.

## Quick Start

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env      # set MONGO_URI (local Mongo or MongoDB Atlas)
npm run dev                # http://localhost:5000
```

**2. Frontend** (in a second terminal)
```bash
cd frontend
npm install
cp .env.example .env      # VITE_API_URL=http://localhost:5000/api
npm run dev                # http://localhost:5173
```

Open `http://localhost:5173` — the UI talks to your own backend, not a public API.

## What's Covered

- **CRUD endpoints**: `GET / POST / PUT / DELETE` on `/api/tasks`, with Mongoose schema validation and consistent JSON error responses.
- **Matching frontend**: a create form, a list view, inline edit, and delete-with-confirm.
- **Loading & error states on every action**: initial list fetch, create, update, and delete each have their own loading/disabled state and surfaced error message (with retry on the list fetch).
- **State management**: React `useState`/`useEffect` in `App.jsx`, passed down as props — no extra library needed for a single-resource app like this.

## Pushing to GitHub

You can use one repo (monorepo, as it's structured here) or split `backend/` and `frontend/` into two repos — either is fine per the task brief. For a monorepo:

```bash
cd task-manager
git init
git add .
git commit -m "Task Manager: full CRUD backend + frontend"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```

## Demo Video Checklist

Record a short screen capture showing, from the UI:
1. Loading state on first page load
2. Creating a task (form validation + success)
3. Editing a task inline (loading state while saving)
4. Deleting a task (confirm step + loading state)
5. An error state — e.g. stop the backend and try an action, to show the error handling isn't fake

Then post the video on LinkedIn with a short write-up of what you built and the stack used.

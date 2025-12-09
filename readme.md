# Project Management Starter

A full-stack starter for a small team project-management system with Node.js/Express, PostgreSQL + Prisma, JWT auth, and a React (Vite + TailwindCSS) frontend.

## Stack Overview
- Backend: Node.js + Express, Prisma ORM, JWT access/refresh tokens with bcrypt password hashing and secure cookies.
- Database: PostgreSQL (swap connection string for SQLite if preferred).
- Frontend: React (Vite + TypeScript) with TailwindCSS, react-markdown + remark-gfm for markdown rendering.
- Deployment: Dockerfiles for backend and frontend, `docker-compose.yml` for app + Postgres + pgAdmin.

## Running locally (Docker)
```bash
docker-compose up --build
```
- API: http://localhost:4000/api
- Frontend: http://localhost:5173
- pgAdmin: http://localhost:5050 (login admin@local.test / admin)

Environment variables are defined in `backend/.env.example` and wired into `docker-compose.yml` (`DATABASE_URL`, `JWT_SECRET`, `REFRESH_SECRET`, etc.).

## Backend structure
See [`backend/src`](backend/src):
- `server.ts`/`app.ts`: Express bootstrap with CORS, Helmet, cookies, routes, and error handling.
- `routes/`: auth, projects, tasks, project notes, and task comments with Zod validation.
- `controllers/`: business logic including role checks (admins + project owners) and assignment-based task editing.
- `middleware/`: JWT auth guard and reusable validator/error handler.
- `prisma/`: Prisma schema for users, projects, tasks, notes, and comments.

## Frontend structure
See [`frontend/src`](frontend/src):
- Pages: Login, Register, Dashboard, Project Detail.
- Components: Markdown editor/preview, status badges, timelines, tasks list, comment thread, and shell layout.
- Auth context: lightweight session holder that calls backend auth endpoints and stores the current user in memory.
- Styling: TailwindCSS with light/dark-ready cards and layout inspired by Notion/Linear.

## Key endpoints
- Auth: `/api/auth/register`, `/api/auth/login`, `/api/auth/refresh`, `/api/auth/me`
- Projects: `/api/projects` CRUD + `/api/projects/:id/notes`, `/api/projects/:id/tasks`
- Tasks: `/api/tasks/:id` (patch/delete), `/api/tasks/:id/comments`

Use this as a foundation: wire up additional UI flows (e.g., Kanban/calendar boards, modal editors) atop the provided hooks/components and API skeleton.

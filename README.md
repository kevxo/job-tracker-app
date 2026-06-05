# 🗂️ Job Application Tracker — Project Roadmap

## Overview
A full-stack job application tracking tool built with React, FastAPI, and PostgreSQL.
Designed as both a portfolio piece and a practical tool for managing a job search.

---

## Tech Stack
| Layer | Tech |
|---|---|
| Frontend | React, Tailwind CSS, Redux |
| Backend | FastAPI (Python), uv (package manager) |
| Database | PostgreSQL (hosted on Supabase) |
| Testing | Pytest (backend), Playwright (E2E) |
| Deployment | Vercel (frontend), Render (backend), Supabase (DB) |

---

## Phase 1 — Project Setup
- [x] Initialize Git repo with a clean `.gitignore`
- [x] Scaffold `frontend/` with Vite + React + **TypeScript** + Tailwind CSS
- [x] Install `uv` and initialize backend Python project (`uv init`)
- [x] Scaffold `backend/` with FastAPI project structure using `uv`
- [x] Add dependencies via `uv add fastapi uvicorn sqlalchemy asyncpg python-dotenv`
- [x] Create a Supabase project and grab the connection string
- [x] Set up `.env` files for frontend and backend (store Supabase URL + keys)
---

## Phase 2 — Backend (FastAPI + PostgreSQL)
- [x] Connect FastAPI to Supabase PostgreSQL using SQLAlchemy + asyncpg
- [x] Create `applications` table migration/schema
- [x] Define SQLAlchemy models (`Application`)
- [x] Define Pydantic schemas for request/response validation
- [x] Build CRUD endpoints:
  - `GET /applications` — list all applications
  - `POST /applications` — create new application
  - `GET /applications/{id}` — get single application
  - `PUT /applications/{id}` — update application
  - `DELETE /applications/{id}` — delete application
- [x] Add filtering by status/company on list endpoint
- [x] Write Pytest unit tests for all endpoints
- [x] Test API manually with Swagger UI (`/docs`)
---

## Phase 3 — Frontend Shell (React)
- [x] Set up React Router with the following pages:
  - `/` — Dashboard
  - `/kanban` — Kanban Board
  - `/applications` — Table/List View
  - `/applications/new` — Add New Application
  - `/applications/:id` — Application Detail/Edit
- [x] Set up Redux store with `applicationsSlice`
- [x] Set up Axios instance with base URL from `.env`
- [x] Build reusable components:
  - `Navbar`
  - `ApplicationCard`
  - `StatusBadge`
  - `ApplicationForm`
  - `Modal`
---

## Phase 4 — Connect Frontend to Backend
- [x] Wire up Redux thunks/actions to FastAPI endpoints
- [x] Implement create, read, update, delete from the UI
- [x] Handle loading states and error messages
- [x] Add form validation on `ApplicationForm`
---

## Phase 5 — Kanban Board
- [x] Install `@dnd-kit/core` and `@dnd-kit/sortable`
- [x] Build 5 columns: Applied, Phone Screen, Interview, Offer, Rejected
- [x] Render `ApplicationCard` components in each column
- [x] Implement drag-and-drop to update status
- [x] Persist status changes to the backend on drop
---

## Phase 6 — Table / List View
- [x] Build sortable table (by date, company, status)
- [x] Add filter bar (by status, date range)
- [x] Add search by company or role name
- [x] Add pagination or infinite scroll
---

## Phase 7 — Dashboard & Stats
- [ ] Install `Recharts`
- [ ] Build stat cards:
  - Total applications
  - Response rate (%)
  - Interview conversion rate (%)
  - Offers received
- [ ] Build charts:
  - Applications over time (line chart)
  - Applications by status (pie/donut chart)
- [ ] Show most recent activity feed

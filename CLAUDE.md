# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Traditional Chinese (zh-TW) health diet tracking app with a Vue 3 frontend and Express/SQLite backend. Users can log daily food intake, set nutritional goals, and view weekly stats via charts.

## Commands

- `npm run dev` — Run both frontend (Vite on :5173) and backend (Express on :3001) concurrently
- `npm run dev:frontend` — Vite dev server only
- `npm run dev:server` — Backend only (uses nodemon + tsx for hot reload)
- `npm run build` — Type-check with vue-tsc then Vite build (frontend)
- `npm run build:server` — Compile server TypeScript to `dist-server/`

No test framework is configured.

## Architecture

**Monorepo-style single package** with separate frontend (`src/`) and backend (`server/`) directories.

### Frontend (`src/`)
- **Vue 3 + TypeScript** with Composition API, Pinia for state, Vue Router for navigation
- Path alias: `@/` → `src/`
- **Views**: TodayView (daily food log), FoodsView (food database + add custom), GoalsView (set daily targets), StatsView (weekly charts via Chart.js/vue-chartjs)
- **Stores** (Pinia, Composition API style): `food.ts`, `foodLog.ts`, `goal.ts` — each wraps corresponding API calls
- **API layer** (`src/api/index.ts`): Axios client with `/api` baseURL, organized into `foodsApi`, `foodLogsApi`, `goalsApi`
- Vite proxies `/api` requests to the backend at `localhost:3001`

### Backend (`server/`)
- **Express** server on port 3001 with three route modules: `foods`, `food-logs`, `goals`
- **better-sqlite3** with WAL mode; database file at project root (`data.db`)
- Schema auto-creates tables on startup and seeds default foods (24 common Taiwanese foods) and a default daily goal
- UUIDs (`uuid` v4) for all record IDs
- Separate tsconfig (`tsconfig.server.json`) targeting ES2020, outputs to `dist-server/`

### Data Model
- `foods` — food items with macros per serving (calories, protein, carbs, fat, fiber)
- `food_logs` — timestamped log entries linking to foods with serving amounts
- `daily_goals` — per-user daily nutritional targets (single "default" user)

## Key Conventions

- All UI text is in Traditional Chinese (繁體中文)
- Nutritional values are stored per `serving_size` (default 100g)
- Dates use `YYYY-MM-DD` string format throughout the API
- No authentication; single-user with hardcoded `user_id = 'default'`

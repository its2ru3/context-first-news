# Setup

## Prerequisites

- Node.js 18+
- Docker Desktop + Docker Compose (full stack mode only)

## Install

```bash
npm install
npm install --prefix frontend
npm install --prefix backend
```

## Run: Frontend Only

For UI-only work:

```bash
npm run dev --prefix frontend
```

URL:

- `http://localhost:3000`

You do not need Docker, PostgreSQL, Redis, `db:migrate`, or `db:seed`.

## Run: Full Stack

For frontend + backend + DB integration testing:

```bash
npm run docker:up
npm run db:migrate
npm run db:seed
npm run dev
```

URLs:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:3001/api`
- API docs: `http://localhost:3001/api/docs`

## Useful Commands

```bash
npm run docker:up
npm run docker:down
npm run db:migrate
npm run db:seed
npm run dev
npm run build
```

## Notes

- Backend requires PostgreSQL. If DB is not running, backend startup will fail.
- Redis is optional in local backend development. Disable it with:

```bash
set REDIS_ENABLED=false
npm run dev --prefix backend
```

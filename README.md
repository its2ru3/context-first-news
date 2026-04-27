# Context-First News

India-focused explainer product with one primary story per day per sector.

Core stack:

- Frontend: Next.js 14, TypeScript, Tailwind
- Backend: Node.js, Express, TypeScript
- Data: PostgreSQL
- Cache: Redis (optional in local backend dev)
- Orchestration: Docker Compose

Docs:

- `docs/PRODUCT_PRD.md`
- `docs/DESIGN_PRD.md`
- `docs/TECH_STACK.md`

## Run Modes

### 1) Frontend Only (UI work)

Use this when you are not testing backend APIs.

```bash
npm install --prefix frontend
npm run dev --prefix frontend
```

Open: `http://localhost:3000`

No Docker, DB, migrate, or seed needed for this mode.

### 2) Full Stack (frontend + backend + db + cache)

Use this when you are testing API/data flow.

```bash
npm install
npm install --prefix frontend
npm install --prefix backend
npm run docker:up
npm run db:migrate
npm run db:seed
npm run dev
```

Open:

- Frontend: `http://localhost:3000`
- Backend API root: `http://localhost:3001/api`
- API docs: `http://localhost:3001/api/docs`

## Main Routes

- `/`
- `/?sector=tech`
- `/stories/[slug]`

## Backend Endpoints

- `GET /health`
- `GET /api/sectors`
- `GET /api/stories`
- `GET /api/stories?sector=tech`
- `GET /api/stories/:slug`
- `GET /api/docs`

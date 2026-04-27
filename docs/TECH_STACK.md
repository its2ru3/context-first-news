# Context-First News: Tech Stack

## Stack Decision

This is the active stack for V1:

- Frontend: Next.js 14 App Router, TypeScript, Tailwind CSS
- Rendering: server-first with static generation where suitable
- Backend: Node.js + Express (TypeScript)
- Database: PostgreSQL
- Cache: Redis (optional in local dev)
- Services: Python Flask service scaffold for future NLP/context tasks

## Why This Stack

- Fast initial render and good SEO via Next.js server/static rendering.
- Strong path to future product features (auth, admin, subscriptions, APIs).
- Works for both frontend-only iteration and full-stack operation.

## Runtime Modes

Frontend-only mode:

- Run frontend without Docker/backend when doing UI work with local sample data.

Full-stack mode:

- Run PostgreSQL + Redis + backend when validating APIs/data flow.

Backend cache behavior:

- Redis is optional in local development.
- Use `REDIS_ENABLED=false` to disable cache dependency locally.

## Implementation Rules

- Keep public reading pages server-rendered or statically generated.
- Keep client JavaScript minimal; only interactive components should be client-side.
- Avoid heavy animation libraries unless there is a clear product need.
- Use `Next/Image` and fixed aspect ratios to reduce layout shift.
- Keep blur/backdrop effects limited to small UI surfaces.

## Current Data Strategy

- Frontend currently uses local sample sector/story data for rapid UI iteration.
- Backend exposes sector/story APIs and schema for eventual API-driven frontend data.

## Not Chosen (for now)

- Pure static-only stack (faster for simple brochure sites but weaker for planned platform features).
- Heavy UI framework lock-in that reduces editorial design flexibility.

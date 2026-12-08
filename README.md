# Todo App

A Next.js App Router starter for the todo app. It currently provides the authentication skeleton, a guarded empty `/tasks` page, and a database health endpoint.

## Setup

Requirements: Node.js 20.9 or newer, Corepack, and Docker Compose.

```sh
corepack pnpm install
cp .env.example .env
```

Set these variables in `.env` before starting the app:

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string, e.g. `postgresql://todoapp:todoapp@localhost:5432/todoapp` |
| `BETTER_AUTH_SECRET` | Better Auth secret, at least 32 characters |
| `BETTER_AUTH_URL` | App base URL, e.g. `http://127.0.0.1:3000` |

`.env.example` lists the variable names only. Real environment files are git-ignored; keep credentials out of source control.

## Preview

The preview helper starts PostgreSQL, applies migrations, and runs the Next.js dev server on the requested host and port:

```sh
bash .factory/preview.sh 127.0.0.1 3000
```

Set `BETTER_AUTH_URL` in `.env` to the same host and port. Open `http://127.0.0.1:3000/sign-in`; `/` routes according to the current session, `/tasks` requires a session, and `/api/health` checks PostgreSQL. Stop the app with Ctrl-C. The database container can be stopped separately with `docker compose down`.

## Scripts

Run project commands with `corepack pnpm`:

| Command | Purpose |
| --- | --- |
| `dev` | Run the Next.js development server |
| `build` / `start` | Build and serve the production app |
| `lint` | Run ESLint |
| `typecheck` | Run the TypeScript type check |
| `db:generate` | Generate a Drizzle migration from the schema |
| `db:migrate` | Apply Drizzle migrations |
| `test:unit` | Run unit and component tests; writes `reports/unit.xml` |
| `test:integration` | Run PostgreSQL integration tests; writes `reports/integration.xml` |
| `test:e2e` | Run Playwright tests in desktop and phone projects |

For database commands and integration tests, start PostgreSQL first (`docker compose up -d --wait`) and ensure `DATABASE_URL` points to it. Run `corepack pnpm db:migrate` to prepare the database. Integration tests use a template database and create isolated test databases, so the configured PostgreSQL user must be allowed to create and drop databases.

```sh
corepack pnpm test:unit
corepack pnpm test:integration
```

The Playwright configuration starts the app on port 3100. Install the Chromium browser before running e2e tests if it is not already available:

```sh
corepack pnpm exec playwright install chromium
corepack pnpm test:e2e
```

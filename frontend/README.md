# Dineo frontend

Dineo is a restaurant discovery and reservation application. The frontend uses Next.js App Router, React, and TypeScript. It includes public restaurant browsing, account registration and login, reservations, simulated payments, user dashboards, and administration pages.

## Run locally

From this directory, install dependencies and start the frontend:

```bash
npm ci
npm run dev
```

Set `NEXT_PUBLIC_API_URL` in `.env.local` to the backend origin, for example `http://localhost:8088`. The frontend appends its API paths, so do not include `/api`.

The backend setup, environment variables, and deployment instructions are in the repository's [DEPLOYMENT.md](../DEPLOYMENT.md).

## Build and type check

```bash
npm run typecheck
npm run build
```

## Browser tests

The Cypress and Playwright tests exercise existing frontend workflows. Start the backend and frontend with test configuration before running the relevant browser suite.

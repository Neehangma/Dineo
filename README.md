# Dineo

Dineo is a restaurant discovery and reservation system with a Next.js frontend and an Express, TypeScript, and MongoDB backend. It supports account registration and authentication, restaurant listings and reviews, reservations, simulated payments, email notifications, and administrator tools.

## Project structure

- `frontend/` — Next.js web application and browser tests
- `backend/` — Express API, Mongoose models, services, and backend tests
- `DEPLOYMENT.md` — local setup, environment variables, and deployment guide

## Run locally

1. Configure `backend/.env` from `backend/.env.example`, including a MongoDB URI and any email or AI credentials you need.
2. Configure `frontend/.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:8088`.
3. In `backend/`, run `npm ci` and `npm run dev`.
4. In `frontend/`, run `npm ci` and `npm run dev`.
5. Open `http://localhost:3000`.

For full setup, test, and deployment details, see [DEPLOYMENT.md](DEPLOYMENT.md), [frontend/README.md](frontend/README.md), and the scripts in each package manifest.

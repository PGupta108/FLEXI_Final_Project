# IFSD Invoice Generator (Fullstack)

## Structure
- `backend/` - Node.js + Express + MongoDB (Mongoose) API with JWT auth
- `frontend/` - React (Vite) SPA with Signup, Login, Home (protected), and AuthContext

## Setup

### Backend
1. `cd backend`
2. create `.env` (use `.env.example` if you like)
3. `npm install`
4. Ensure MongoDB is running, then:
   - `npm run dev` (recommended with nodemon)
   - server on `http://localhost:5000`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`
   - app will be on `http://localhost:5173`

## Flow
1. User signs up (`/signup`) → receives token & user stored in `localStorage`.
2. User logs in (`/login`) → token stored → redirected to `/home`.
3. `/home` fetches protected data from `GET /api/home` using `Authorization: Bearer <token>`.

## Next steps (suggested)
- Add Invoice model, CRUD routes, frontend pages to create/list invoices.
- Add PDF export, templates, and search/sort.
- Add better validation & UI components (Tailwind/Material UI).
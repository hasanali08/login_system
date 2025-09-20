FULL-STACK LOGIN SYSTEM
======================
Structure:
  /backend  -> Express + MongoDB (API)
  /frontend -> Vite + React (UI)

Quick start (dev):
  1. Install Node.js (v18+ recommended) and MongoDB.
  2. Start MongoDB (e.g., `mongod`).
  3. Backend:
     cd backend
     npm install
     copy .env.example to .env and set MONGO_URI and JWT_SECRET
     npm run dev
  4. Frontend:
     cd frontend
     npm install
     (optional) create .env with VITE_API_URL=http://localhost:5000/api
     npm run dev
  5. Open the frontend dev URL (usually http://localhost:5173)

Notes:
  - The backend uses ES modules (import/export). Node 18+ required or use `node --experimental-modules`.
  - Tailwind is included via CDN for quick styling (no Tailwind build required).

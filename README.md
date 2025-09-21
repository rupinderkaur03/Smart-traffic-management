# Niko Backend (generated)

This backend serves your uploaded static frontend and provides simple API endpoints with an in-memory store.
MongoDB is optional and can be enabled by setting MONGO_URI in the .env.

## Quick start

1. `cd niko-backend`
2. `npm install`
3. Create `.env` from `.env.example` if you want to change PORT or JWT_SECRET.
4. `mkdir uploads`
5. `npm run dev` or `npm start`
6. Open http://localhost:4000 to see the frontend served.

## Available API endpoints (in-memory fallback)

- POST /api/auth/register  { name, email, password }
- POST /api/auth/login     { email, password }
- GET  /api/profile        (requires Authorization: Bearer <token>)
- GET  /api/items
- GET  /api/items/:id
- POST /api/items          (requires auth)
- PUT  /api/items/:id      (requires auth)
- DELETE /api/items/:id    (requires auth)
- POST /api/upload         (form-data, field 'file')

Uploads are saved to `/uploads` and served at `/uploads/<filename>`.


Overhaul patch applied.
Files added/overwritten:
- server.js (overhauled entry)
- config/database.js
- middleware/errorHandler.js
- middleware/rateLimiter.js
- middleware/auth.js
- .env.example (template)
- README_OVERVIEW.md

Backups of overwritten files (if any) were created with suffix .bak_before_overhaul

Next steps:
1. Run `npm install` to install new dependencies.
2. Create .env from .env.example and fill values.
3. Start MongoDB and run `node server.js` or `npm run dev`.

If you want the frontend scaffolded (React + Tailwind) wired to this backend, tell me and I'll add it now.

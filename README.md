# Sacrament Meeting Planner
Responsive Next.js app for viewing and printing meeting programs.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Checks
```bash
npm run lint
npm run build
```

## Routes
- `/` landing page
- `/meetings` meeting archive
- `/meetings/current` current-Sunday redirect
- `/meetings/1` meeting detail
- `/api/meetings` collection JSON
- `/api/meetings?date=2026-11-08` date-filtered JSON
- `/api/meetings/1` one meeting
- `/api/meetings/abc` expected 400 response

Sample data is in `lib/meetings-db.ts`. It is in-memory and resets when the server restarts. Replace fictional names as appropriate before publishing.
\n\n## Week 04\nCreate, edit, and delete meeting records using Server Actions, Zod validation, accessible form feedback, and Neon PostgreSQL persistence. Admin routes are available under `/admin/meetings`.\n
## Week 05 authentication setup

1. Install dependencies with `npm install`.
2. Create the `admin_users` table in the connected Neon database (SQL is in the Week 05 instructions).
3. Generate a bcrypt password hash with the command in the assignment guide and insert your administrator account.
4. Add `AUTH_SECRET` and `NEXTAUTH_URL` to `.env.local` and to Vercel environment variables.
5. The `/admin` route group is protected by `auth()` in `app/(admin)/admin/layout.tsx`; unauthenticated visitors are redirected to `/login`.

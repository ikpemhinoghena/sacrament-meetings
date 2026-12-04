# Sacrament Meeting Planner

Palm Grove Ward meeting programs built with Next.js App Router, TypeScript, Neon PostgreSQL and Auth.js v5.

Public visitors can browse, search and print meeting programs. Authorized bishopric members can sign in at `/login` to create, edit and delete meetings. Credentials are stored in a separate `bishopric_users` table as bcrypt hashes. JWT sessions expire after eight hours.

## Local development

Run `npm install`. Configure `DATABASE_URL` for the existing Neon database and a cryptographically random `AUTH_SECRET` in the ignored `.env.local` file. Keep all environment files out of Git. The production project also needs `DATABASE_URL` and `AUTH_SECRET` in Vercel.

Run `npm run dev` and open http://localhost:3000.

## Administrator setup

Run `npm run setup:admin` in an interactive terminal. Enter the authorized member's email address and a password of at least 12 characters, up to 72 UTF-8 bytes. Password entry and confirmation are hidden. The command creates the authentication table if needed, hashes the password with bcrypt at cost 12, and inserts one account. Existing accounts and meeting records are not changed. Duplicate email addresses are rejected.

Use `npm run setup:admin -- --schema-only` to create the authentication table without creating an account. There is no public registration route.

## Authentication and metadata

`auth.config.ts` contains shared session and route authorization settings. `auth.ts` validates credentials with Zod, looks up the administrator in PostgreSQL and compares the bcrypt hash. `proxy.ts` redirects unauthenticated requests for `/meetings/new` and `/meetings/[id]/edit` to `/login`. Protected server rendering and every meeting mutation Server Action independently verify the session. Meeting API routes support public reads only.

The root layout defines the site title, title template, description, production metadata base and branded Open Graph image. The meeting archive has its own title and description. Login and management pages use noindex metadata.

## Checks

Run `npm run lint` and `npm run build` before deployment.

## Project links

- Repository: https://github.com/ikpemhinoghena/sacrament-meetings
- Production: https://sacrament-meetings-theta-dun.vercel.app

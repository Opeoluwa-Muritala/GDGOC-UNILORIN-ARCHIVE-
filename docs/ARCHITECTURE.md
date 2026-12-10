# Architecture

## Current stack

The repository's existing manifests and API implementation establish the MVP stack:

- **Frontend:** Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4 in `frontend/`.
- **Backend:** Express 5 and TypeScript in `backend/`, with PostgreSQL accessed through `pg`.
- **Uploads:** local disk by default, with optional Supabase Storage when its environment variables are configured.
- **Authentication:** none in the MVP.
- **API contract:** the implemented MVP contract is documented in the root [`API.md`](../API.md). The frontend reads its API origin from `NEXT_PUBLIC_API_URL`.
- **Staging/production hosting:** not selected yet.

The frontend is organized around route entry points in `frontend/src/app/`, feature UI in `frontend/src/features/`, and reusable API, types, and UI code in `frontend/src/shared/`. Static files served by Next.js stay in `frontend/public/`; imported assets belong in `frontend/src/assets/`.

## Component boundaries

- The archive feature fetches project summaries from `GET /api/projects` and uses the API's search, sort, and pagination parameters.
- Project detail fetches a project by UUID from `GET /api/projects/:id`.
- Project submission loads programme suggestions from `GET /api/programmes` and posts multipart form data to `POST /api/projects`.
- The frontend owns presentation and client-side form feedback. The API remains authoritative for validation, persistence, uploads, and errors.
- Keep API response and submission types in shared types; keep feature-only UI and state close to their feature.

## Decisions still open

Choose and document hosting/staging configuration before deploying. Authentication, editing/version history, review workflows, and admin tools remain outside the MVP API and should be designed when their delivery phases begin.

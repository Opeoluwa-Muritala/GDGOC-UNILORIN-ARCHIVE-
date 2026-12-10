# Build Archive frontend

The frontend is a Next.js App Router application. Route entry points are in `src/app/`; feature UI and API integration are in `src/features/` and `src/shared/`.

## Local development

Set the backend origin in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Run the frontend on port 3001 when the API is using port 3000:

```sh
npm run dev -- --port 3001
npm run lint
npm run build
```

## Routes

- `/` — searchable, sortable project archive with API pagination
- `/projects/[id]` — project details
- `/submit` — two-step project submission
- `/submitted/[id]` — submission confirmation

Project data, programme suggestions, and submissions use the backend API documented in [`../API.md`](../API.md); the frontend does not include sample project data.

# Build Archive contributor instructions

This file is the single source of truth for AI coding agents. Follow it together with the requirements in [docs/PRD.md](docs/PRD.md).

## Project summary

Build Archive is a public archive of projects built during GDGoC programmes. Visitors browse by programme and tenure and can submit projects. The MVP uses Next.js/React for the frontend and Express/PostgreSQL for the API; see `docs/ARCHITECTURE.md`.

## Architecture and folder map

The current application architecture and component boundaries are recorded in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Update it when an architectural decision changes.

- `frontend/src/app/` — Next.js routes and layouts
- `frontend/src/features/` — feature-specific UI
- `frontend/src/shared/` — shared API, types, and UI
- `backend/` — Express API and PostgreSQL integration
- `API.md` — implemented MVP API contract
- `docs/PRD.md` — product requirements and delivery phases
- `docs/ARCHITECTURE.md` — architecture and stack decision
- `.github/` — contribution templates, ownership, and workflow placeholders
- `.github/rulesets/` — branch-protection ruleset payloads

## Commands

Frontend commands from the repository root:

- `npm --prefix frontend run dev -- --port 3001` — start the frontend alongside the API on port 3000
- `npm --prefix frontend run lint` — lint the frontend
- `npm --prefix frontend run build` — production build

Backend commands from the repository root:

- `pnpm --dir backend dev` — start the API
- `pnpm --dir backend build` — compile the API
- `pnpm --dir backend typecheck` — type-check the API

There is no configured automated test command yet. Document new commands here and in `README.md`.

## Coding conventions

- Keep changes focused on one linked issue and meet its acceptance criteria.
- Follow the established language/framework conventions once the stack is selected.
- Validate user input and return clear errors; preserve existing project versions.
- Update the API contract and docs when behavior or interfaces change.
- Never add credentials, secret values, generated build output, or local uploads.

## Branch and PR rules

- Branch from `dev` with `feat/<issue#>-short-name`, `fix/...`, or `docs/...`.
- Use Conventional Commits.
- Never force push.
- Never commit directly to `main` or `dev`.
- Always open a PR to `dev`; only a `dev` → `main` PR releases to production.
- Always link the issue with `Closes #<number>` and keep each change scoped to one issue.
- Run lint and tests before finishing when they are configured; report unavailable checks explicitly.
- Obtain review approval and resolve all conversations before merging.
- Require one approval, dismiss stale approvals, resolve conversations, and preserve linear history as configured by the branch rulesets.

## Hard rules

- Never force push.
- Never commit directly to `main` or `dev`.
- Never commit secrets.
- Always open a PR to `dev` for work.
- Always link the issue.
- Keep changes scoped to one issue.
- Run lint and tests before finishing when configured.

## Out of scope

Do not implement comments, likes or public voting, notifications, analytics, or messaging. These are explicitly out of scope in the PRD.

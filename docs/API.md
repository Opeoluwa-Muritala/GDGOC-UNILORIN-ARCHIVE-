# API contract (backend/frontend handoff)

This is a stack-neutral handoff stub. Agree request/response schemas and authentication details before implementing dependent frontend work. The P0 contract covers public browse/detail and authenticated project submission.

## P0 endpoints to agree

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/programmes` | Public | List programmes and their tenures for filters and submission |
| `GET` | `/api/projects?programmeId=&tenureId=` | Public | List visible projects, filtered by programme and/or tenure |
| `GET` | `/api/projects/{projectId}` | Public | Return project detail and image/link metadata |
| `POST` | `/api/projects` | Contributor | Create a project with required metadata and image uploads |

## Submission contract requirements

Required fields: project name, team name, builders, programme, description, cover image, and at least one valid GitHub link or live link. Cover and optional extra images must be JPG/PNG, at most 5 MB each, with no more than four extra images. Invalid links and files return clear field-level errors. The cover image is required.

Authentication uses Google or GitHub sign-in with a contributor role. Public list and detail requests require no sign-in. Do not expose hidden or removed projects.

## Contract decisions to fill in

- Request encoding and multipart upload field names
- Exact JSON response shapes, identifiers, pagination, sorting, and empty states
- URL validation rules and canonical GitHub URL format
- Error envelope, HTTP status codes, and field error codes
- Authentication/session mechanism and authorization errors
- Upload storage URL behavior and image ordering
- Programme/tenure identifiers and year semantics

P1 adds owner edits, immutable version history, co-owner invites, app files, submission deadlines, and basic admin endpoints. P2 adds reviewer, scoring, ranking, import/export, and backup contracts. Define these when their issues begin.

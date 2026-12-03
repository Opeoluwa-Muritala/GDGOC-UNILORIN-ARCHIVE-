# Build Archive: GDGoC Project Archive Platform

**Product Requirements Document · Draft v2**
**Project deadline:** Friday, Dec 11, 2026 · **MVP (P0) complete:** Wednesday, Dec 9, 2026

## 1. Purpose and scope

Build Archive is the central platform for keeping records of projects built during the GDGoC tenure. It holds projects from the GDGoC team, community members, and outside participants who build with us in webinars, trainings, workshops, hackathons, and other programmes.

The archive has two jobs:

- **Documentation:** one place where every project from the tenure is recorded, accessible, and preserved, and can be browsed by year.
- **Showcase:** at the end of the tenure, reviewers score submitted projects, the platform ranks them, and the top three are published for the wrap-up programme.

### In scope

- Public browsing of the archive, filtered by programme and by year (tenure)
- Sign-in for contributors, who own the projects they submit
- Project submission with versions, images, links, and app file uploads
- Per-programme submission deadlines and review windows, set by an admin
- Reviewer assignment, scoring, weighted ranking, and top-three publishing
- Admin tools: roles, programmes, criteria, assignments, moderation, bulk import, CSV export
- Daily backups

### Out of scope for this version

- Comments, likes, or public voting
- Email or in-app notifications
- Project analytics (views, clicks)
- Messaging between users

> The tech stack is intentionally not specified here. Developers decide and record the choice in `docs/ARCHITECTURE.md`.

## 2. Success criteria

- Every project from the tenure is in the archive and available on the platform.
- Any visitor can browse projects by year and by programme without signing in.
- Every assigned review is completed before its deadline.
- The ranking is calculated by the platform, and the admin publishes the top three before the wrap-up programme.
- No critical defect is open when reviewers begin scoring.

## 3. Users and roles

| Role | Signs in | What they can do |
| --- | --- | --- |
| Visitor | No | Browse the archive, filter by programme and year, open project pages, see the published top three |
| Contributor | Yes (Google or GitHub) | Everything a visitor can, plus create projects, edit their own projects, submit new versions, invite co-owners |
| Reviewer | Yes | Everything a contributor can, plus score the projects assigned to them |
| Admin | Yes | Everything: manage programmes, deadlines, criteria, roles, assignments, moderation, import, export, publish top three |

### Project team roles (people building the platform)

| Role | Responsibility |
| --- | --- |
| Team lead | Coordination only: tracks progress, unblocks the team, owns deadlines |
| Backend developer | Data, APIs, storage, scoring, export, backups |
| Frontend developer | Pages and forms that connect to the APIs |
| UI/UX designer | User journeys, wireframes, design system, final screens |
| Tester | Joins at Phase 5 and tests the finished build |

## 4. Core concepts

| Term | Meaning |
| --- | --- |
| Tenure (session) | The year or leadership period a programme belongs to. Used as the second filter in the archive. |
| Programme | The webinar, training, hackathon, or event where a project was built. Each programme has its own submission deadline and review window. |
| Project | One entry in the archive, owned by one contributor account. |
| Version | One submission of a project's details; submitting again creates a new version while earlier versions are kept. |
| Criterion | One scoring category with a weight from 1 to 10. Admins can add more. |
| Review | One reviewer's set of scores for one version of one project. |

## 5. What a project entry contains

| Field | Required | Rules |
| --- | --- | --- |
| Project name | Yes | Plain text |
| Team name | Yes | Plain text |
| Builders | Yes | Names typed in by the owner. Builders listed by name do not need accounts. |
| Programme | Yes | Chosen from the admin-created list |
| Description | Yes | Short explanation of what the project does |
| GitHub link | At least one link or app file is required | Must be a valid GitHub repository URL |
| Live link | At least one link or app file is required | Must be a valid URL |
| Cover image | Yes | JPG or PNG, max 5 MB |
| Extra images | No | Up to 4 more, JPG or PNG, max 5 MB each |
| App file | No | For apps only. APK or zip, max 100 MB |

### Ownership

- The signed-in contributor who creates a project owns it.
- The owner can invite co-owners. Co-owners sign in and can edit the project and submit versions.
- Only owners and co-owners can edit a project or submit a new version. Admins can hide or remove any project.

## 6. How the platform works

| Stage | What happens | Edge cases and error states |
| --- | --- | --- |
| 1. Build | Participants build during GDGoC programmes | None |
| 2. Submit | Contributor signs in, fills the form, submits | Invalid link rejected with a clear message. Unsupported file type or oversized file rejected. Missing cover image blocks submission. Submission after the programme deadline is blocked. |
| 3. Archive | The project appears in the archive immediately | Admin can hide or remove a project afterward. Earlier versions are preserved when a new one is submitted. |
| 4. Freeze | Submissions close at the programme's deadline | The owner sees a clear "submissions closed" state. No new versions after the deadline. |
| 5. Review | Assigned reviewers score projects in the programme's review window | Reviewer can edit their score until their review deadline, then it locks. |
| 6. Rank | The platform calculates scores and ranks projects | Ties are broken by the highest score on the top-weighted criterion. If still tied, the admin picks manually. |
| 7. Showcase | Admin publishes the top three | Scores and rankings stay visible to admins only until the top three are published. |

## 7. Scoring and ranking rules

- Each reviewer scores every criterion out of 100.
- Each criterion has a weight from 1 to 10. Admins can add criteria and set weights.
- A reviewer's weighted score is: **Σ(score × weight) ÷ Σ(weights)**
- A project's final score is the average of its reviewers' weighted scores.

**Example:** Technical 80 (weight 10), Design 70 (weight 5), Documentation 90 (weight 2). The weighted score is (800 + 350 + 180) ÷ 17 = 78.2.

### Reviewer rules

- The admin grants the reviewer role and assigns specific projects to each reviewer.
- The system blocks assigning a reviewer to a project they own or co-own. Builders who are only typed in by name cannot be detected, so admins must check this manually.
- Each reviewer has one score record per project version, editable until their review deadline.
- Reviewers see which assigned projects they have completed and which are pending.
- Scores and rankings are visible to admins only until the admin publishes the top three.

## 8. Delivery priorities (deadline: Fri Dec 11, 2026)

Priority order for the remaining time. Everything below P0 starts only when P0 is done.

| Priority | Target | Scope |
| --- | --- | --- |
| **P0: MVP** | Wed Dec 9 | **Upload projects** and **display them**: foundation (database, file storage, API contract), minimum sign-in (Google/GitHub, contributor role), project submission with validation (fields, links, cover and extra images), public archive page with programme and year filters, project detail page, staging deploy, smoke test |
| **P1: Launch** | Fri Dec 11 | Owner edit, versions with history preserved, co-owner invites, app file upload, programme deadlines and submission freeze, basic admin (create programmes and tenures, hide or remove a project) |
| **P2: Post-launch** | After launch | Reviewer role, scoring, weighted ranking, top-three publishing, reviewer assignment with ownership check, criteria management, bulk CSV import, CSV export, daily backups |

### P0 schedule

| Dates | Focus |
| --- | --- |
| Dec 3 to 4 | Repo setup, schema, API contract, wireframes |
| Dec 5 to 7 | Upload and display, backend and frontend in parallel against the contract |
| Dec 8 | Integration, staging deploy, smoke test |
| Dec 9 | MVP freeze, bug fixes |
| Dec 10 to 11 | P1 if time allows, fixes, release `dev` → `main` |

**P0 done when:** a contributor can sign in, submit a project with a cover image and a link, and a visitor can find it by year and programme on staging.

## 9. Role plan by phase

Every phase ends only when its "Done when" line is true. Phases 1 and 2 map to P0 and P1 above. Phases 4 to 6 map to P2.

### Phase 1: Foundation

**Backend developer**

- Set up the database and file storage.
- Define the data structure for tenures, programmes, projects, versions, criteria, reviews, assignments, and roles.
- Write the API contract and share it with the frontend developer.

**Frontend developer**

- Set up the frontend project and routing.
- Review the API contract and list any missing requirements.

**UI/UX designer**

- Map the user journeys: browse, view a project, sign in, submit, add a version, review, admin.
- Plan navigation and page structure.
- Create wireframes for the major pages.
- Establish the design system: colours, typography, spacing, buttons, forms, reusable components.
- Prepare desktop and mobile designs.

**Done when:** the API contract is agreed by backend and frontend, and wireframes are approved by the team lead.

### Phase 2: Submission and archive

**Backend developer**

- Add sign-in with Google and GitHub, with the four roles.
- Build APIs to create projects, edit them, invite co-owners, and submit new versions.
- Support GitHub links, live links, images, and app file uploads.
- Validate links, image types and sizes, and app file types and sizes.
- Build APIs to list projects, filter by programme and tenure, and view project details and version history.
- Preserve all previous versions.
- Build the admin bulk import from a CSV file of existing projects and their links.

**Frontend developer**

- Build the sign-in flow, the submission form, and the owner's project edit page.
- Build the archive page with programme and year filters.
- Build the project detail page with description, links, images, and version history.
- Connect all pages to the APIs.

**UI/UX designer**

- Design the submission form, archive page, and project detail page.
- Design project cards, filters, forms, and error states.
- Deliver responsive layouts and prototypes where needed.
- Work with the frontend developer so the build follows the designs.

**Done when:** a contributor can sign in, submit a project with all field types, and a visitor can find it by year and programme.

### Phase 3: Submission freeze

**Backend developer**

- Let admins set each programme's submission deadline and review window.
- Block new versions after the programme's deadline.

**Frontend developer**

- Show the closed state on the submission form and project pages.

**Done when:** a submission attempted after the deadline is rejected with a clear message.

### Phase 4: Review and ranking

**Backend developer**

- Build the scoring system with admin-managed criteria and weights.
- Build admin assignment of reviewers to projects, with the ownership check.
- Keep one score record per reviewer per version, editable until the review deadline.
- Hide scores and rankings from everyone but admins until the top three are published.
- Calculate weighted scores, rankings, and tie-breaks.

**Frontend developer**

- Build the scoring form with a 0 to 100 input per criterion.
- Show reviewers their completed and pending assignments.
- Build the admin pages for criteria, assignments, the ranked list, and publishing the top three.
- Build the public top three display.

**UI/UX designer**

- Design the scoring interface, ranking page, and completed and pending indicators.
- Run a short usability check with two or three reviewers and share feedback.

**Done when:** a reviewer can score an assigned project and an admin can see the ranked list.

### Phase 5: Testing, dry run, and fixes

The tester joins here, after the main build is complete.

**Tester**

- Test sign-in, submission, versions, archive browsing and filters, freeze, assignment, scoring, and ranking.
- Check that invalid links, oversized images, and unsupported files are rejected.
- Verify the freeze works per programme.
- Confirm a reviewer cannot be assigned their own project, and that score edits lock at the deadline.
- Confirm scores stay hidden from everyone but admins before publishing.
- Check the weighted score against hand-calculated examples, including ties.
- Test with sample projects that use GitHub links, live links, images, and app files.
- Write a defect report separating critical from minor issues, and retest fixes.

**Backend and frontend developers:** fix critical issues.

**UI/UX designer:** fix visual and layout issues. No new screens at this stage.

**Done when:** no critical defect is open.

### Phase 6: Export, backups, and final sign-off

**Backend developer**

- Build the CSV export of project records and scores.
- Confirm the scoring and ranking calculations are correct.
- Set up daily backups and prove a backup can be restored.

**Tester**

- Run a short second test pass on the export and backups.
- Confirm scoring and ranking passed testing and give final approval before reviewers begin.

**Team lead:** confirm every phase is signed off.

**Done when:** the tester gives final approval.

## 10. Team handoffs

- **Backend to frontend:** the API contract is agreed before frontend work begins. Any change is communicated immediately.
- **Designer to frontend:** designs are delivered before implementation. The frontend developer raises questions as soon as they arise.
- **Developers to tester:** the tester receives a completed build and tests it against this document. Issues go to the responsible team member.
- **Team lead:** tracks every handoff and owns the deadlines.

## 11. Open items

| # | Open item | What it decides | Who settles it |
| --- | --- | --- | --- |
| 1 | Reviewer edit lock: this document uses the programme's review window end as the reviewer's deadline. Confirm, or set a deadline per reviewer. | Phase 4 scoring rules | Admin and team lead |
| 2 | What happens to a project when a co-owner or owner account is removed? | Ownership and edit rules | Team lead |
| 3 | Contributors without a Google or GitHub account | Whether anyone is excluded from submitting | Team lead |
| 4 | Who the first admin is, and how new admins are added | Phase 1 setup | Team lead |
| 5 | How many reviewers score each project | Fairness of the ranking | Admin |
| 6 | CSV import columns and file format | Phase 2 import | Backend developer with admin |
| 7 | Exact CSV export columns | Phase 6 export | Admin |
| 8 | Backup frequency beyond daily, and how long backups are kept | Phase 6 backup policy | Backend developer |
| 9 | Link checking: does a valid URL need to be reachable, or only well formed? | Validation rules | Backend developer |

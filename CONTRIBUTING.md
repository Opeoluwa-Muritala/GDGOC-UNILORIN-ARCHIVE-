# Contributing

## Pick an issue

Choose an open issue in the current milestone and priority. Confirm its acceptance criteria and dependencies before starting; ask in the issue if scope is unclear. Keep each branch and PR focused on one issue.

## Branches and commits

Branch from `dev`: `feat/<issue#>-short-name`, `fix/<issue#>-short-name`, or `docs/<issue#>-short-name`. Use Conventional Commits, for example `feat(#12): add archive filters` or `docs(#8): define API contract`.

Never commit directly to `main` or `dev`. Open all implementation PRs against `dev`; only release changes through a `dev` → `main` PR.

## Pull requests and review

Link the issue with `Closes #<number>`. Explain the change and how it was tested; include screenshots for visible UI changes. Request review from the relevant area owner. Resolve review conversations and address feedback before merging. Expect one approval and passing lint, build, and test checks when those checks are configured.

## Definition of done

- The issue's acceptance criteria are met and the change stays within its scope.
- Relevant lint and tests pass; explain any unavailable checks in the PR.
- Documentation and API contracts reflect behavior changes.
- No secrets or unrelated generated files are included.
- The PR is reviewed, conversations are resolved, and it targets `dev`.

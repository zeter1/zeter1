# Dashboard data contract / Методика статистики

The dashboard uses the curated public application catalog, not the profile repository. Data is public GitHub API data only; the user account is zeter1. No source code or program is executed from the application repositories.

## Sources and scope

- `GET /repos/{owner}/{repo}`, default branch HEAD: stars, forks, last push. `GET /users/zeter1`: public follower count.
- `GET /repos/{owner}/{repo}/commits?sha={captured HEAD}&author=zeter1`: paginate all reachable commits, count only linked GitHub login zeter1, deduplicate SHA across repositories. No email, commit message or private data is stored. The profile repo is excluded. Cached rows are reused only when HEAD is unchanged. History rewrites can decrease counts. A cap, denied response or partial listing yields unknown, not zero. UTC author dates, 7/30/90/365 inclusive dates; the current streak may end yesterday if today is not yet active. Months are the current calendar month plus eleven previous months; current month is partial. Calendar/streaks are not the complete GitHub contribution graph.
- `GET /repos/{owner}/{repo}/languages`: Linguist bytes; percentages are bytes, not lines or proficiency.
- `GET /repos/{owner}/{repo}/releases`: paginate public non-draft releases, classify by prerelease flag, sum the published asset download_count (including auxiliary assets; no source-archive or unique-user estimate). Large embedded asset lists are paginated separately.
- `GET /repos/{owner}/{repo}/pulls?state=all` and `/issues?state=all`: repository-wide records; PRs are excluded from issues; merged, open and closed-unmerged separated.
- `GET /repos/{owner}/{repo}/actions/runs?created=...`: 30 UTC days, completed unique run IDs, success/(success+failure), all other conclusions reported separately. A list truncated by API search caps is unknown; CI is not runtime assurance.
- `GET /repos/{owner}/{repo}/traffic/views` and `/traffic/clones`: API's available 14-day window, raw counts only, never add unique visitors across repos/days. Daily observation cache merges dates per repo, replaces overlaps, retains 365 days. The present snapshot is independent of historical retention.
- Coverage: inspect unexpired coverage-named artifacts of successful runs at the captured exact HEAD. Only parse a bounded zip containing exactly one supported summary (`coverage-summary.json`, Istanbul total.lines, or Cobertura `coverage.xml`, lines-covered/lines-valid). No code execution or extraction to filesystem. No aggregate percentage across different projects. Missing/ambiguous/expired reports are unknown.
- Growth: one actual snapshot per UTC date, up to 400 observations. Repeated same-day refresh replaces the day's observation. No backfill or extrapolation.

## Authentication and failure behavior

The scheduled workflow uses the standard GitHub token. Public reads may use anonymous fallback for permission errors. A repository secret named `DASHBOARD_READ_TOKEN` is optional, never printed or written to files. To collect traffic, configure a fine-grained PAT restricted to the intended public repositories with Administration: read, Metadata: read and, as needed, Contents, Actions, Issues and Pull requests: read. The separate standard GitHub token remains responsible for committing the refresh. Never use an account-wide write token or paste credentials into chat.

The collector has bounded retries, request budget, pagination and artifact size limits. Unknown individual metrics remain null; an aggregate requires complete coverage. If essential repository or release data cannot be retrieved, the previous metadata and dashboard are not overwritten. The cache and snapshots are committed only after generation and validation pass. Current public repository inventory can change; add new applications to data/projects.json with reviewed descriptions before counting them.

## Verification

Run `node --test scripts/dashboard.test.mjs`, `node scripts/refresh.mjs`, `node scripts/generate.mjs`, `node scripts/generate.mjs --check`, `python3 scripts/validate.py`. The real API refresh is tested on the dashboard branch before merge; the scheduled workflow runs on main every day at 05:35 UTC. Traffic and coverage may remain unavailable without permissions or reports. Do not equate successful collection with every metric being available.

Official API references: [commits](https://docs.github.com/en/rest/commits/commits), [repositories](https://docs.github.com/en/rest/repos/repos), [traffic](https://docs.github.com/en/rest/metrics/traffic), [releases](https://docs.github.com/en/rest/releases/releases), [workflow runs](https://docs.github.com/en/rest/actions/workflow-runs), [artifacts](https://docs.github.com/en/rest/actions/artifacts).

## Initial live verification (2026-12-09)

[Dashboard live API preview](https://github.com/zeter1/zeter1/actions/runs/48263768383) completed successfully, including the shared refresh script, generation, validation and push to the review branch. 215 API requests; complete commits, languages, releases, PRs, issues and CI for 16/16 projects. The standard token received HTTP 403 for views/clones; no supported exact-head coverage artifact was found. The first observation has been recorded; no history has been fabricated. The temporary branch-only preview workflow is removed from the final PR; the production schedule and manual trigger remain on main.

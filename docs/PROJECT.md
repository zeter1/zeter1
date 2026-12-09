# Profile repository

The `zeter1/zeter1` repository supplies the GitHub profile README and navigation for application users and technical reviewers. It has no application runtime or package manifest; the profile has dependency-free Node.js generation and Python XML/link validation.

## Owners

- `README.md` / `README_EN.md`: profile entrypoints, quick task selection, technical project summary and contacts.
- `USER_GUIDE.md` / `USER_GUIDE_EN.md`: choosing applications, release downloads, startup routes and user support.
- `PROJECTS.md` / `PROJECTS_EN.md`: technical project map.
- `REVIEW_GUIDE.md` / `REVIEW_GUIDE_EN.md`: technical review route and code/check entrypoints.
- `ENGINEERING.md` / `ENGINEERING_EN.md`: engineering practices and examples.
- `SUPPORT.md` / `SUPPORT_EN.md`: bug-report guidance.
- `CHANGELOG.md`: accepted documentation changes from the start of tracking.

Application source, prerequisites, release status, testing and licenses remain owned by their respective repositories. Refer to those owners rather than creating a second setup manual here.

## Verification

Use `git diff --check` to check patch formatting. Review relative file links against the candidate files, and external repository paths against the target Git tree. Review GitHub's rendered Markdown after publication. A release asset listing proves availability, not runtime correctness or that external tools are bundled.

No program is started when editing this repository. Browser application behavior, Windows executables, devices, media output and source-project CI are separate checks and are not established by profile documentation validation.

## Generated profile

`data/projects.json` is the curated bilingual catalog; `data/metadata.json` is the dated API snapshot. `scripts/generate.mjs` owns README and SVG generation. `scripts/refresh.mjs` fetches public repository metadata, up to 30 releases and 30 same-SHA runs; missing CI is unknown, not failure. A fetch failure leaves the prior snapshot unchanged. Run `node scripts/generate.mjs --check` and `python3 scripts/validate.py`. The scheduled workflow runs only on main and may require repository Actions write permission. No app is deployed by this workflow.

`docs/EVIDENCE.md` and `docs/EVIDENCE_EN.md` preserve the pinned technical cases and historical CI slice; archived profiles are under `docs/archive/`. `docs/BRANDING.md` describes the shared README standard; `data/projects.json` can be consumed by dkoles.com independently, without implying a deployed site change.

`docs/STATUS.md` and `docs/STATUS_EN.md` are generated dated release/CI snapshots. Main portfolio cards use permanent `/releases` and `/actions` links; all contact links are visible twice.

## Engineering dashboard

`data/dashboard.json` contains the dated snapshot and daily observed history. `data/dashboard-commits.json` caches only GitHub-linked author SHA/date pairs by repository HEAD; `data/dashboard-traffic.json` stores observed daily counts, not unique-user sums. `scripts/dashboard-render.mjs` generates theme-aware SVG panels and bilingual detail reports. Unknown or partial aggregates are never coerced to zero. See `docs/DASHBOARD_METHOD.md` for sources, permissions, cache boundaries and refresh verification.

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

## Documentation navigation

The profile links to three primary entrypoints: the project catalog and guides, technical portfolio and support center. The canonical changelog remains a repository file, not a profile navigation item. Existing filenames are retained. The user center covers task selection and setup; the technical portfolio links to PROJECTS, EVIDENCE and ENGINEERING; support links to SECURITY and CONTRIBUTING. Each application retains ownership of detailed instructions and its own changelog. The generated STATUS pages are the live dated source for release and CI state. Refreshing metrics must not silently rewrite curated engineering claims or historical evidence.

## Documentation atlas and refresh

- `data/docs-review.json` holds curated bilingual compatibility, privacy, diagnostics and architecture references pinned to the reviewed SHA for each curated project.
- `docs/ARCHITECTURE_ATLAS*.md`, `docs/TECHNOLOGY*.md`, `docs/COMPATIBILITY*.md`, `docs/DIAGNOSTICS*.md`, and `docs/ROADMAP*.md` are linked from the existing three routes, not from new profile links.
- The generator appends a documentation freshness section to STATUS in both languages on every refresh. A changed HEAD triggers a re-review flag, and missing API observations remain unknown. New projects are flagged rather than assigned invented technical content. A match is not a runtime test or a guarantee of complete documentation.
- When updating claims, inspect the actual source and README, update the reviewed SHA and both language pages together, and run the existing generator and validator. Preserve the historical evidence. Screenshots are pinned to public source revisions, not a claim about a different release.
- The static SVG banners use 640×128 view boxes and light/dark variants. Mermaid diagrams describe simplified logical responsibilities, not complete call graphs.

## Verification

Use `git diff --check` to check patch formatting. Review relative file links against the candidate files, and external repository paths against the target Git tree. Review GitHub's rendered Markdown after publication. A release asset listing proves availability, not runtime correctness or that external tools are bundled.

No program is started when editing this repository. Browser application behavior, Windows executables, devices, media output and source-project CI are separate checks and are not established by profile documentation validation.

## Generated profile

`data/projects.json` owns curated bilingual descriptions and image links. `data/metadata.json` is the dated API snapshot. `scripts/generate.mjs` owns README and SVG generation. `scripts/refresh.mjs` discovers the public inventory and reads paginated releases and exact-SHA runs. If an essential read fails, GitHub keeps the previous published snapshot. Run `node scripts/generate.mjs --check` and `python3 scripts/validate.py`. The refresh workflow publishes only from main, with repository Actions write permission. It runs daily, on manual dispatch and on changes to the collector in main.

`docs/EVIDENCE.md` and `docs/EVIDENCE_EN.md` preserve the pinned technical cases and historical CI slice; archived profiles are under `docs/archive/`. `docs/BRANDING.md` describes the shared README standard; `data/projects.json` can be consumed by dkoles.com independently, without implying a deployed site change.

`docs/STATUS.md` and `docs/STATUS_EN.md` are generated dated release/CI snapshots. Main portfolio cards use permanent `/releases` and `/actions` links; all contact links are visible twice.

## Engineering dashboard

`data/dashboard.json` contains the dated snapshot and history. `data/dashboard-commits.json` caches GitHub-linked author SHA/date pairs by repository HEAD. `data/dashboard-traffic.json` stores per-repository and per-day counts and unique counters supplied by GitHub. `scripts/dashboard-data.mjs` defines traffic windows and catalog membership. `scripts/dashboard-render.mjs` generates theme-aware SVG panels and bilingual detail reports. See `docs/DASHBOARD_METHOD.md` for sources, permissions, cache boundaries and refresh verification.

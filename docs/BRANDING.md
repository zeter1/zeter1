# ZeTer - Hybrid Engineering Portfolio + Software Brand

[Русский профиль](../README.md) · [English profile](../README_EN.md)

## Design / Дизайн

- Navy `#0b1321`, surface `#142133`, teal `#43d6c6`, violet `#a99bff`; light background `#eef4f7`.
- One accessible, theme-aware text banner with name and professional role; no duplicate text heading or decorative logo; accessible image alt text, single-column project sections, one visible heading per project, compact technology labels; avoid fake metrics and remote tracking counters.
- Use real screenshots only, sourced from a verified app or repository. Prefer commit-pinned screenshot URLs. Do not generate decorative project logos, placeholder screenshots or branded SVG cards.

- Profile hero: compact 640×160 SVG with a 42-unit name and 30-unit role, 640px display-width cap, matching light/dark and RU/EN versions. At a 320px content width, nominal text sizes are 21px and 15px; keep text within the canvas; omit both top and bottom taglines. Only name and professional role are shown; the full Russian role wraps onto two lines at the same font size.

## Application README contract / Стандарт README приложения

1. Product title and language navigation (RU / EN where supported).
2. One-line purpose; actual screenshot when available. Do not insert new decorative logos.
3. Primary action: verified web demo or Releases, clearly distinguishing stable and pre-release. Use persistent `/releases` links rather than fixed version tags; do not imply an EXE exists before publication. Keep the full public contacts visible at top and bottom; no collapsed sections. Render each contact and social profile on its own Markdown list line, in both languages and all project README files. Never combine several contacts on a single line.
4. Quick start, requirements, data handling and limitations.
5. Features, architecture, tests, release history and support.
6. Link back to [ZeTer portfolio](https://github.com/zeter1/zeter1) and [dkoles.com](https://dkoles.com/).

Preserve repository-specific rules, licensing, history, release/version policy, and technical proof. Make changes in independent branches/PRs; do not overwrite existing manuals. Do not claim that a passing workflow covers all runtime scenarios. Do not link to a missing English translation.

## Website integration / Интеграция сайта

`data/projects.json` is a public, curated data contract. A site can fetch it at `https://raw.githubusercontent.com/zeter1/zeter1/main/data/projects.json` after merge, using its own cache and fallback. Render localized `ru`/`en` fields, repo and verified demo links; use metadata only with its snapshot date. The website itself is outside this repository and is not changed here.

- When the hero design changes, use a new versioned asset filename in both languages and both themes, to avoid stale GitHub image caches. Keep previously published assets for compatibility.

- Email в контактах: `zeter11@gmail.com` в формате встроенного кода, без ссылки `mailto:`; правило действует в обеих языковых версиях профиля и проектов.

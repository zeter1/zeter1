# Profile documentation

This repository owns the GitHub profile and project navigation, not the application code.

- Read [docs/PROJECT.md](docs/PROJECT.md) for file ownership and verification boundaries.
- Keep Russian and English entrypoints equivalent. Preserve the separate user and technical-review routes.
- Verify project features, release availability and startup instructions against the relevant repository; avoid fixed project counts and unsupported proficiency claims.
- Release links must distinguish pre-release builds from stable releases. Do not infer that dependencies are bundled from the presence of an executable.
- Preserve public contact links and existing history. Display the email exactly as `zeter11@gmail.com` in inline code, never as a clickable link or mailto URL, in profile and project READMEs (both languages). Every contact and social profile must be on its own Markdown list line in both languages and both profile contact blocks; never combine contacts inline. Apply the same rule to project READMEs. Document accepted changes once in root CHANGELOG.md.

- Edit `data/projects.json` and `scripts/generate.mjs`, then run `node scripts/generate.mjs`; never hand-edit generated entrypoints.
- Run `node scripts/generate.mjs --check` and `python3 scripts/validate.py`; see `docs/BRANDING.md` and `docs/PROJECT.md`.
- Do not invent screenshots or report CI from a different SHA as current.

- Do not infer metrics from missing or partial API data. Preserve SHA-deduplicated account commit scope, date windows, and actual observation history; see `docs/DASHBOARD_METHOD.md`.

## Обязательный CHANGELOG

- Единственный журнал профиля - `CHANGELOG.md`. Прочитайте [правила](docs/CHANGELOG_GUIDE.md) и [шаблон](docs/CHANGELOG_TEMPLATE.md). Профиль не имеет номера версии продукта.
- Значимые изменения каталога, навигации, оформления, генерации или методики метрик фиксируйте на русском с причиной, пользой, подробностями и фактическими проверками; сохраните технические имена, прежние двуязычные сведения и ссылки на SHA. Плановый refresh без изменения методики не является новой записью.
- Сверьте с diff и выполните `python tools/check_changelog_contract.py`. Не переписывайте генерируемые README ради оформления журнала.

## Карточки проектов

- В строке технологий указывайте только основной технологический стек из `data/projects.json`; не добавляйте автоматически полученные языки GitHub, вспомогательные языки сборки и дубли. Сохраняйте языковую статистику во внутренних данных и инженерных отчётах.

- Типы `desktop`, `web`, `game`, `hybrid` задаются в `data/projects.json`; неизвестные проекты показываются как исходники. `data/cards.json` обновляется `scripts/refresh-cards.mjs`.
- Различайте HEAD, версию CHANGELOG, стабильный релиз и наличие Windows-артефакта. Desktop ведёт на Releases, ZIP веб-проектов и игр - на подтверждённую main. Не выдавайте исходники за готовую сборку.
- Не подменяйте отсутствующие данные нулями. Скриншоты только из публичных репозиториев.
- `node --test scripts/cards.test.mjs`; см. [автоматизация карточек](docs/PROJECT_CARDS.md).

- Кнопка «Что нового» / «What's new» ведёт исключительно на подтверждённый CHANGELOG проекта, никогда на коммиты. В карточках оставляйте только кнопку, без текстовых выдержек, заголовка раздела или пояснений. При отсутствии журнала кнопку не показывайте.

- Перед каталогом не выводите блоки «Недавно обновлены» и «Категории»; сохраняйте сами заголовки групп проектов.

- Баннер профиля должен оставаться читаемым на узком экране: компактный SVG 640×160, имя не менее 42 и должность не менее 30 единиц SVG; обе темы и языки. Не возвращайте широкий баннер с пустой правой частью или нижнюю строку с перечнем технологий.

- При изменении дизайна баннера обновляйте суффикс версии SVG в генераторе, обеих языковых версиях и проверках; старые ссылки сохраняйте для совместимости.

- В баннере только имя и должность. Русская формулировка: «Веб-разработчик и разработчик программного обеспечения» (две строки для мобильной читаемости). Не возвращайте верхнюю надпись ZETER / WEB & SOFTWARE PORTFOLIO.

- В карточках не отображайте лицензию, версию исходников, дату обновления, состояние, звёзды, скачивания файлов релизов, открытые Issues и CI / HEAD; сохраните платформу, стабильный релиз программ, технологии, технический обзор при наличии и кнопки. Внутренние метаданные и отдельные инженерные отчёты сохраняются.

## Документация экосистемы

- В нижней навигации профиля только каталог разработок и руководства, техническое портфолио и центр поддержки. CHANGELOG.md сохраняется, но не выводится отдельной ссылкой в профиле.
- Содержательные сведения проверяйте по README, исходникам и конкретному SHA. При изменении `data/docs-review.json` синхронизируйте русские и английские страницы. Сигнал о новом SHA в STATUS требует повторной проверки, но не означает, что сведения ошибочны.
- Используйте подтверждённые скриншоты, не придумывайте системные требования, результаты тестов, планы или сроки. Новые разделы связывайте из существующих трёх маршрутов. Главные README генерируются и не редактируются вручную.

# История изменений портфолио ZeTer

<!-- changelog-contract:v1 -->

Единственный журнал изменений профиля GitHub. Он описывает оформление, каталог, навигацию, панель инженерных метрик и документацию, а не подменяет CHANGELOG отдельных приложений. [Правила будущих записей](docs/CHANGELOG_GUIDE.md) · [Первоначальный текст](https://github.com/zeter1/zeter1/blob/018aca63e1edc4e553ef1edad774fb3954219c52/CHANGELOG.md).

**Крупные этапы:** в октябре улучшены двуязычная навигация, поддержка и ссылки на сборки; в ноябре–декабре добавлялись новые названия и онлайн-игры; 9 декабря развиты единый каталог и инженерная панель с измеряемыми метриками; в конце декабря обновлены материалы VoiceFlow, Video Translator и Forest Hunter. Плановое обновление показателей не является новой функцией портфолио.

## 2027-01-01 - Единый стиль тире в профиле

<!-- changelog-entry:v1 -->

**Причина:** пользователь попросил заменить длинное тире обычным дефисом.

**Изменение и польза:** унифицирована пунктуация русской и английской версий профиля, карточек, актуальной документации и отчётов.

**Подробности:** обновлены источники генерации и тесты; исторические архивы и исходные снимки данных не переписываются. Парсер сохраняет поддержку обоих разделителей в журналах проектов.

**Проверки:** проверено отсутствие длинного тире в изменённых текстах; полный запуск CI выполняется отдельно.

## 2027-01-01 - Расширенное профессиональное описание профиля

<!-- changelog-entry:v1 -->

**Причина:** прежнее краткое описание не отражало все направления разработки и подход к развитию продуктов ZeTer.

**Изменение и польза:** русское и английское вступления раскрывают веб-разработку, Windows-приложения, браузерные 3D-игры, искусственный интеллект, мультимедиа, автоматизацию, инструменты для бизнеса и системную диагностику. Отдельно описаны инженерные приоритеты, жизненный цикл продукта и цель разработки.

**Подробности:** обновлены оба README и их общий генератор; карточки, баннер, ссылки и метаданные не изменены. Локальная работа указана как применимый принцип, а не универсальная гарантия для всех проектов.

**Проверки:** сверены точечные замены в генераторе и обоих README, сохранность остального содержимого и соответствие двух языковых версий. Полный запуск проверок генерации выполняется отдельно в GitHub Actions.

## 2027-01-01 - Сокращение метаданных в карточках

<!-- changelog-entry:v1 -->

**Причина:** пользователь попросил убрать четыре поля из карточек, чтобы сделать каталог компактнее.

**Изменение и польза:** в обеих языковых версиях скрыты лицензия, версия исходников, дата обновления и состояние. Платформа, стабильный релиз программ, технологии, статистика, кнопки и скриншоты сохранены.

**Подробности:** изменён генератор, правила и валидатор; внутренний сбор метаданных и инженерные отчёты не изменены.

**Проверки:** в подготовленных README проверено удаление полей во всех 16 карточках каждого языка и сохранение кнопок. Добавлен регрессионный тест; полный запуск проверок выполняется в GitHub Actions.

## 2027-01-01 - Баннер только с именем и должностью

<!-- changelog-entry:v1 -->

**Причина:** пользователь попросил убрать верхнюю надпись бренда и написать должность по-русски полностью, без сокращения «ПО».

**Изменение и польза:** на баннере остаются имя и должность; русский текст «Веб-разработчик и разработчик программного обеспечения» размещён на двух строках без уменьшения шрифта. Английская формулировка сохранена.

**Подробности:** четыре SVG в версии `-v4`, генератор, альтернативный текст, валидатор и правила оформления обновлены. Размер 640×160 сохранён.

**Проверки:** сверены тексты и размеры подготовленных SVG, отсутствие обеих рекламных строк и ссылки двух README. Полные проверки генерации выполняются в GitHub Actions; фактическое отображение на смартфоне пока не проверено.

## 2027-01-01 - Компактный баннер без нижней строки

<!-- changelog-entry:v1 -->

**Причина:** пользователь попросил убрать нижнюю строку с перечнем направлений WEB, DESKTOP, MULTIMEDIA, LOCAL AI и 3D.

**Изменение и польза:** строка удалена во всех четырёх вариантах баннера; высота уменьшена до 160 единиц SVG без уменьшения имени или должности.

**Подробности:** обновлены генератор, ссылки RU/EN, версия изображений `-v3` и правила оформления. Старые файлы сохранены для совместимости.

**Проверки:** проверены параметры и отсутствие строки в подготовленных SVG; добавлена проверка в валидатор. Полная проверка генерации выполняется в GitHub Actions.

## 2027-01-01 - Обновление кешируемых баннеров профиля

<!-- changelog-entry:v1 -->

**Причина:** пользователь показал, что русский баннер на смартфоне отображался в старом размере, хотя английская версия уже была новой. Файлы на GitHub имели одинаковые новые размеры; вероятная причина - кеш старого SVG.

**Изменение и польза:** обе языковые версии и темы используют новые адреса баннеров с суффиксом `-v2`, чтобы браузер запрашивал обновлённые изображения.

**Подробности:** дизайн 640×200 сохранён, прежние SVG оставлены для совместимости. Генератор и проверки используют новые пути.

**Проверки:** сверены размеры SVG и ссылки обеих версий; проверка генерации выполняется в GitHub Actions. Отображение после смены адреса на устройстве пользователя ещё не подтверждено.

## 2027-01-01 - Читаемый баннер на мобильных устройствах

<!-- changelog-entry:v1 -->

**Причина:** прежний баннер 960×210 содержал много свободного места справа, а текст уменьшался вместе с изображением на узком экране.

**Изменение и польза:** компактный баннер 640×200 с более крупным именем и должностью сохраняет читаемость при уменьшении; сохранены светлая и тёмная темы и оба языка.

**Подробности:** имя 42 единицы SVG, должность 30, ширина изображения ограничена 640px; при ширине содержимого 320px расчётные размеры текста составляют 21 и 15px вместо 13 и 7,7px. Карточки не затронуты.

**Проверки:** проверены параметры и длины строк на доступном шрифте; добавлены проверки размеров и сохранения имени и должности. Реальный мобильный браузер не проверен, полная генерация проверяется в GitHub Actions.

## 2027-01-01 - Упрощение начала каталога

<!-- changelog-entry:v1 -->

**Причина:** списки недавно обновлённых проектов и категорий дублировали сведения каталога и занимали место перед карточками на мобильных устройствах.

**Изменение и польза:** оба списка удалены из русской и английской версий; после вводного текста сразу начинаются группы проектов.

**Подробности:** удалена генерация обоих списков. Заголовки групп, карточки и автоматический сбор дат обновления сохранены.

**Проверки:** в подготовленных README удалены по два блока, количество карточек сохранено; добавлен тест двух языковых версий. Полный запуск проверок выполняется в GitHub Actions.

## 2027-01-01 - Компактная история изменений в карточках

<!-- changelog-entry:v1 -->

**Причина:** текстовые выдержки из журналов дублировали кнопку и увеличивали длину карточек, особенно на мобильных устройствах.

**Изменение и польза:** в каждой карточке оставлена только кнопка «Что нового» / «What's new», ведущая в журнал соответствующего проекта. Версии, даты, статистика и галереи сохранены.

**Подробности:** текстовый блок удалён из генератора обеих языковых версий; сбор версии из CHANGELOG продолжает работать. Добавлен тест, запрещающий возврат текстовых выдержек.

**Проверки:** в подготовленных README проверено удаление 16 блоков в каждой версии и сохранение 16 кнопок; запуск регрессионных тестов и проверка воспроизводимости генерации выполняются в GitHub Actions.

## 2027-01-01 - Ссылки на журналы изменений

<!-- changelog-entry:v1 -->

**Причина:** при отсутствии подтверждённого журнала кнопка «Что нового» могла вести на историю коммитов, а не на пользовательский CHANGELOG.

**Изменение и польза:** кнопка в обеих языковых версиях ведёт только на файл журнала соответствующего проекта. Если журнал не обнаружен, кнопка скрыта и показано пояснение.

**Подробности:** сохранены ссылки на актуальную ветку; резервный переход на коммиты удалён. Добавлен регрессионный тест двух языков.

**Проверки:** по опубликованному снимку проверены 32 ссылки (16 в каждой языковой версии), все ведут на `main/CHANGELOG.md`. Запуск нового регрессионного теста - в GitHub Actions.

## 2027-01-01 - Автоматический каталог проектов

<!-- changelog-entry:v1 -->

**Причина:** прежние карточки не различали загрузку исходников и сборок и не показывали историю рядом с описанием.

**Изменение и польза:** единые двуязычные карточки с кнопками скачивания, запуска, истории, репозитория, инструкции и Issues; версия, дата, релиз, показатели и скриншоты формируются из снимка GitHub.

**Подробности:** почасовой отдельный сбор, ежедневный инженерный отчёт, ручной запуск и приём `repository_dispatch`; отправители требуют отдельной авторизации. Сборка не подтверждается номером версии, автоматические выдержки сохраняют исходный язык.

**Проверки:** при подготовке проверены 16 заголовков RU/EN, наличие ссылок Releases и main ZIP и рендеринг синтетических сценариев; Node/Python и GitHub Actions требуют отдельного запуска на опубликованном коммите.

## 2026-12-30 - Галерея Forest Hunter и запуск браузерных игр

**Причина и результат:** посетителю портфолио должно быть проще увидеть игровой процесс и перейти к игре, а не искать ссылку в других разделах.

- В двуязычном профиле добавлены галерея Forest Hunter и кнопки запуска игр в браузере.
- Источник: [коммит 9adbd46e](https://github.com/zeter1/zeter1/commit/9adbd46e). Наличие кнопки в профиле не является самостоятельной проверкой доступности внешнего сайта.

## 2026-12-25 - Переименование проекта ZeTer VoiceFlow

**Причина и результат:** единое имя продукта помогает находить правильную документацию и репозиторий.

- Название ZeTer VoiceFlow и ссылки обновлены в портфолио; исправлены ссылки на прежнее имя репозитория.
- Источники: [da0ec62c](https://github.com/zeter1/zeter1/commit/da0ec62c), [1d42486c](https://github.com/zeter1/zeter1/commit/1d42486c).

## 2026-12-21T22:06:04+03:00 - ZeTer Video Translator

- В обе языковые версии карточки добавлен снимок окна перевода.
- Both profile languages now show the video translation window.

## 2026-12-21 - ZeTer Video Translator

- Канонический адрес репозитория обновлён в двуязычном портфолио, каталоге, истории панели и исходных данных генератора; сохранены исторические значения метрик и ссылки на точные коммиты. / Updated the canonical repository URL across the bilingual portfolio, catalog, dashboard history and generation inputs; preserved historical metric values and pinned commit references.

## 2026-12-09T12:17:57+03:00 - Трафик и покрытие ZeTer / ZeTer traffic and coverage

- Добавлены дневные данные GitHub Traffic, периодические итоги и уникальные счётчики по репозиториям, а также графики популярности, доступности источников и покрытия. / Added daily GitHub Traffic, period totals and repository-scoped unique counts, with popularity, source availability and coverage charts.
- Сборщик находит публичные репозитории и читает покрытие строк, ветвей и результаты тестов из артефактов нужного SHA. История хранит состав каталога и ссылки на запуски. / The collector discovers public repositories and reads line coverage, branch coverage and test results from exact-SHA artifacts. History records repository scope and source runs.
- Обновление после изменений сборщика проходит через штатный Actions workflow с проверкой данных перед публикацией. / Collector changes trigger the existing Actions refresh with validation before publication.
- Исчерпание анонимного лимита GitHub помечает необязательные источники недоступными и сохраняет запросы с авторизацией. / Exhaustion of the anonymous GitHub quota leaves authenticated reads available and marks affected optional sources unavailable.

## 2026-12-09 - ZeTer Engineering Dashboard

- Расширенная двуязычная панель GitHub API: коммиты, активность, релизы, загрузки, языки, PR, Issues, CI, трафик, наблюдаемая история и покрытие при наличии отчётов. / Bilingual API dashboard: commits, activity, releases, downloads, languages, PRs, issues, CI, traffic, observed history and coverage when available.
- Собственные SVG для двух тем; неизвестные показатели явно обозначаются. / Native SVGs for both themes; unknown metrics are explicit.

## 2026-12-09 - ZeTer Hybrid Portfolio / Гибридное портфолио

- Двуязычный профиль: веб-разработчик и разработчик ПО, полный каталог публичных проектов, оригинальные скриншоты и проверяемые данные; с адаптивным баннером без декоративного логотипа и дублирующего текстового заголовка. / Bilingual profile: Web & Software Developer, complete public project catalog, original screenshots and verifiable data; theme-aware banner without decorative logos or duplicate text heading.
- Все разработки представлены в одном вертикальном столбце, без карточек в две колонки. / All projects are shown as full-width vertical sections, without a two-column grid.
- Постоянные ссылки на Releases, отдельный отчёт версий и CI; все контакты открыты сверху и снизу. / Permanent Releases links, separate versions and CI report; all contacts visible at top and bottom.
- Единый каталог JSON, генерация SVG и README, проверка и плановое обновление метаданных. / Shared JSON catalog, SVG and README generation, validation and scheduled metadata refresh.
- Сохранены исходные доказательства, история, руководства и контакты; добавлен стандарт оформления приложений. / Preserved evidence, history, guides and contacts; added repository documentation standard.

## 2026-12-09 - Инженерное портфолио / Engineering portfolio

- Перестроены русская и английская страницы профиля: профессиональное позиционирование, избранные проекты, инженерные кейсы, карта компетенций и датированный срез CI с привязкой к ревизиям. / Restructured both profile pages around professional positioning, selected projects, engineering case studies, technical expertise and dated, revision-specific CI evidence.
- Сохранены маршруты для пользователей и технических специалистов, публичные контакты и ссылки на полный каталог; отдельные руководства не изменены. / Preserved user and technical-review routes, public contacts and the full project catalog; standalone guides remain unchanged.
- Разграничены проверки текущей на дату среза ветки, более ранних коммитов и пропущенных этапов упаковки. / Distinguished snapshot-current branch checks, earlier revisions and skipped packaging stages.

## 2026-12-09 - Ссылки на тесты ZeTer Screen Recorder / Screen Recorder test links

- Исправлены ссылки на проверки сохранения и восстановления захвата в русских и английских README и руководствах технического обзора: файлы перенесены в `tests/`. / Fixed save-safety and capture-recovery links in both profile READMEs and technical review guides; the files are under `tests/`.
- Проверены целевые файлы в ветке `main` ZeTer Screen Recorder. / Verified both target files on the Screen Recorder `main` branch.

## 2026-12-02T20:14:17+03:00 - ZeTer Screen Recorder

- Обновлены название и ссылки на репозиторий и Windows-сборки в русских и английских материалах профиля.

## 2026-12-02T19:50:52+03:00 - Онлайн-версия Forest Hunter

- Добавлена ссылка на браузерную версию Forest Hunter в русских и английских README, руководстве пользователя и каталоге проектов.

## 2026-11-16T20:38:58+03:00 - Онлайн-версия CYBER RACE

- Добавлены ссылки на работающую онлайн-версию игры в русских и английских README, руководстве пользователя и каталоге проектов.

## 2026-11-03T19:10:40+03:00 - ZeTer Voice

- Обновлены название и ссылки программы в русских и английских каталогах профиля.


### 2026-10-31T15:38:25+03:00 - Новый домен сайта

- Изменено: действующие ссылки сайта и онлайн-приложений переведены на https://dkoles.com/ с сохранением путей страниц.

### 2026-10-22 - ZeTer Video Downloader в GitHub-профиле / Profile links refreshed

- Изменено: название **ZeTer Video Downloader** и адрес `https://github.com/zeter1/ZeTer-Video-Downloader` синхронизированы в двуязычных README, каталогах проектов, руководствах, инженерном обзоре и поддержке. / Updated the application name and repository URL across the Russian and English profile documentation.
- Добавлено: прямой переход к программе и её Windows Releases в быстрый выбор на главной странице профиля. / Added a direct application and Windows Releases entry to the top-level profile quick-selection tables.
- Исправлено: ссылки на соответствующие русскую и английскую инструкции быстрого старта. / Corrected links to the language-specific quick-start sections.
- Проверка: сравнение всех двенадцати обновляемых файлов с текущими SHA в `main`; проверка отсутствия устаревшего имени, URL и одинаковых целевых адресов в RU/EN. / Audited the twelve profile files for legacy names and URLs; checked matching RU/EN destinations.

Репозиторий документации не имеет номера версии продукта. Более ранняя история до доступных записей не реконструирована.

### 2026-10-11T22:19:08+03:00 - Ссылки на все сборки / Links to all builds

- Изменено: в USER_GUIDE.md и USER_GUIDE_EN.md ссылки ZeTer Media Converter ведут на все сборки; убрана привязка к v3.3.5 в тексте и таблице. / Both user guides link all ZeTer Media Converter builds; version-specific references were removed from the text and table.
- Проверка: проверены страница сборок, соответствие русской и английской правок, сохранность остальных строк таблиц и форматирование diff. / Checked the builds page, matching Russian and English edits, preservation of other table rows and diff formatting.

### 2026-10-11T15:47:35+03:00 - Результаты CI и обратная связь / CI results and feedback

- Изменено: в обеих версиях профиля три инженерных примера связаны напрямую с результатами GitHub Actions; добавлена проверка соответствия ветки, commit и сборки. / Both profile versions link three engineering examples directly to GitHub Actions results and explain matching the branch, commit and build.
- Добавлено: в обеих версиях поддержки - быстрые переходы, поиск похожих обращений и шаблон предложения функции. / Both support pages include section shortcuts, guidance for finding existing reports and a feature-request template.
- Изменено: перед отчётом нужно сохранить версию, ошибку и важные данные; обновление или очистка настроек для обращения не требуются. / Reporting starts with recording the version and error and preserving important data; updating or clearing settings is not required to report a problem.
- Проверка: проверены 12 публичных страниц, шесть языковых пар, 98 относительных файловых ссылок и 26 якорей; контакты, каталог и упоминания видеоредактора сохранены; новые страницы Actions доступны; git diff --check пройден. Репозитории приложений не менялись. / Checked 12 public pages, six language pairs, 98 relative file links and 26 anchors; contacts, catalog and video-editor references are preserved; new Actions destinations are accessible; git diff --check passed. Application repositories were not changed.

### 2026-10-11T15:27:21+03:00 - Проекты видны сразу / Projects visible by default

- Изменено: полный список проектов в README.md и README_EN.md показан без раскрывающегося блока. / The full project list in README.md and README_EN.md is displayed without an expandable section.
- Проверка: удалена только обёртка каталога в обеих версиях; текст, ссылки, переключатели языков и остальные раскрывающиеся блоки сохранены; git diff --check пройден. / Only the catalog wrapper was removed in both versions; text, links, language switches, and other expandable sections are preserved; git diff --check passed.

### 2026-10-11T15:22:51+03:00 - Компактный профиль и сквозная навигация / Compact profile and connected navigation

- Изменено: в обеих версиях профиля полный каталог, ссылки на код и проверки и список технологий свёрнуты в раскрывающиеся блоки; выбор программы и три инженерных примера остаются открытыми. / Both profile versions place the full catalog, code and check links, and technology list in expandable sections; task selection and three engineering examples remain visible.
- Добавлено: в начале десяти русских и английских страниц руководств - переходы к профилю, программам, техническому обзору и поддержке на выбранном языке. / Ten Russian and English guide pages now start with links to the profile, applications, technical review, and support in the selected language.
- Проверка: проверены 12 страниц, 98 относительных файловых ссылок, шесть языковых пар, сохранность исходного текста и оформление diff. Репозитории приложений не менялись. / Checked 12 pages, 98 relative file links, six language pairs, original text preservation, and patch formatting. Application repositories were not changed.

### 2026-10-11T15:15:43+03:00 - Компактная связь и безопасное обновление / Focused contacts and safe updates

- Изменено: в верхнем блоке обеих версий профиля оставлены Telegram и email; полный список контактов внизу сохранён. / The top contact block in both profile versions now contains Telegram and email; all footer contacts are preserved.
- Добавлено: в обеих версиях пользовательского руководства - маршрут безопасного обновления Windows-программ: резервная копия, сохранение прежней сборки, проверка новой версии на тестовых данных и граница совместимости общего хранилища. / Both user guides now cover safe Windows-app updates: backups, keeping the previous build, trying the new version with test data, and shared-storage compatibility.
- Проверка: проверены относительные ссылки, якоря, переключатели языков, сохранность контактов и разделов видеоредактора; проверка оформления diff пройдена. / Checked relative links, anchors, language switches, contact and video-editor section preservation; patch whitespace validation passed.

### 2026-10-11T15:05:24+03:00 - Удобный выбор и инженерные примеры / Navigation and engineering examples

- Изменено: быстрые переходы и три инженерных примера с задачами, решениями и проверками в обеих версиях профиля. / Added quick navigation and three engineering examples connecting tasks, decisions and checks in both profile versions.
- Исправлено: 16 ссылок из английского профиля и каталога ведут к английским инструкциям запуска. / Corrected 16 links from the English profile and catalog to English startup instructions.
- Добавлено: прямые ZIP-ссылки для браузерных проектов, онлайн-запуск BizPilot и пример проверки SHA-256 Windows-сборки; русская и английская версии синхронизированы. / Added browser-project ZIP links, BizPilot online launch and a Windows-build SHA-256 example; Russian and English versions are aligned.
- Проверка: проверены относительные ссылки и якоря, сохранность контактов и упоминаний видеоредактора; команда SHA-256 проверена на файле с известной суммой. / Checked relative links and anchors, preserved contacts and video-editor references; tested the SHA-256 command with a known-hash fixture.

### 2026-10-11T14:07:47+03:00 - Социальные сети и Telegram-группа / Social profiles and Telegram group

- Добавлено: VK, Instagram, TenChat, X, Threads, OK и Telegram-группа во всех восьми контактных блоках русской и английской документации. / Added VK, Instagram, TenChat, X, Threads, OK, and the Telegram group to all eight contact blocks in both languages.
- Изменено: группа обозначена как «обо мне, проекты и чат»; сохранены ранее опубликованные контакты, включая Facebook. Адреса всех контактов видны целиком. / The group is labelled as about me, projects and chat; existing contacts, including Facebook, are preserved. All contact URLs are displayed in full.
- Оформление: контакты показаны столбиком; ссылка на сообщение об ошибке вынесена в отдельный абзац.

### 2026-10-11T13:53:04+03:00 - Facebook в контактах / Facebook contact links

- Добавлено: ссылка на Facebook во всех восьми контактных блоках README, пользовательского руководства и поддержки на русском и английском. / Added Facebook to all eight contact blocks in the Russian and English profile, user guide, and support pages.

### 2026-10-11T13:47:10+03:00 - Быстрый просмотр и поддержка / Quick review and support

- Изменено: контакты и ссылка на поддержку доступны в начале русского и английского профиля. / Contact and support links are available near the top of both profile versions.
- Изменено: технический маршрут на пять минут предлагает выбрать проект по направлению и сопоставить код с проверкой. / The five-minute review selects a project by role and connects code to checks.
- Добавлено: готовый шаблон сообщения об ошибке и маршрут к Issues нужного проекта на русском и английском. / A copyable bug-report template and route to the relevant project's Issues in Russian and English.
- Проверка: проверены внутренние ссылки, языковые переключатели, целевые пути в GitHub и Markdown-рендер шести страниц. / Checked relative links, language switches, target GitHub paths, and Markdown rendering for six pages.

### 2026-10-11T12:14:55+03:00 - Профиль для пользователей и технического просмотра

- Добавлено: пользовательский каталог на русском и английском с выбором задачи, скачиванием и запуском.
- Изменено: README профиля разделяет пользовательский и технический маршруты; карта проектов включает видеоредактор с точным статусом выпуска.
- Добавлено: краткий AGENTS.md и каноническая карта владельцев документации.
- Изменено: краткое описание профиля и репозитория отражает Python и Web; закреплены шесть приложений и веб-проектов.

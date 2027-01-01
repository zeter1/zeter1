**Русский · [English](REVIEW_GUIDE_EN.md)**

[Профиль](README.md) · [Каталог и руководства](USER_GUIDE.md) · [Техническое портфолио](REVIEW_GUIDE.md) · [Поддержка](SUPPORT.md) · [Безопасность](SECURITY.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/portfolio-ru-dark.svg">
  <img src="assets/docs/portfolio-ru-light.svg" alt="Техническое портфолио" width="640">
</picture>

# Техническое портфолио ZeTer

**Содержание:** [Методология разработки с ИИ](#методология-разработки-с-ии) · [Направления разработки](#направления-разработки) · [Как оценивать качество](#как-оценивать-качество) · [Быстрый просмотр (5 минут)](#быстрый-просмотр-5-минут) · [Карта инженерных доказательств](#карта-инженерных-доказательств) · [Архитектурный обзор (15 минут)](#архитектурный-обзор-15-минут) · [Углублённый обзор (30 минут)](#углублённый-обзор-30-минут) · [Что считать сильным сигналом](#что-считать-сильным-сигналом) · [Дополнительная навигация](#дополнительная-навигация)


## Методология разработки с ИИ

ChatGPT и Codex помогают проектировать и реализовывать решения, но не заменяют инженерную ответственность.

1. Определение задачи, границ изменения и критериев приёмки.
2. Изучение кода, архитектуры, зависимостей и ранее принятых решений.
3. Воспроизводимый тест дефекта, изменение и регрессионная проверка.
4. Проверка diff, рисков для данных, совместимости, документации и журнала изменений.
5. Публикация через GitHub и проверка CI для конкретного SHA; ручная проверка среды, если необходима.

[Инженерные принципы](ENGINEERING.md) · [Атлас архитектуры](docs/ARCHITECTURE_ATLAS.md) · [Карта технологий](docs/TECHNOLOGY.md) · [Дорожная карта](docs/ROADMAP.md).

Для заказчика: начните с карты проектов и практических возможностей. Для технического специалиста: изучите архитектуру, исходный код и конкретные проверки.


Портфолио раскрывает архитектуру, тестируемость и сопровождение программ. Короткие маршруты ниже сохранены для технического собеседования; они не являются обязательным порядком чтения.

## Направления разработки

- Веб и графика: Photo Editor (Canvas, PSD/PSB, ICC), BizPilot (локальное состояние и денежные потоки).
- Windows: Screen Recorder (захват, FFmpeg), BSOD Investigator (дампы), ZeTer OS (Python/WebView), Video Editor (Rust/Tauri).
- ИИ и мультимедиа: Video Translator (локальный ASR, внешний перевод, проверка и сборка), VoiceFlow, Voice, Media Converter и Video Downloader.
- 3D-игры: Forest Hunter, CYBER RACE, ZAP ZONE (Three.js, игровое состояние, симуляция и AI).

[Карта всех проектов](PROJECTS.md) · [Инженерные кейсы](docs/EVIDENCE.md) · [Инженерный подход](ENGINEERING.md) · [Актуальные релизы и CI](docs/STATUS.md)

## Как оценивать качество

Сопоставляйте исходники, тесты и SHA запуска CI. Отдельно проверяйте EXE, оборудование и реальную производительность. ChatGPT/Codex не заменяют проверку кода, тестирование и фиксацию ограничений.


Этот файл даёт короткий маршрут по двум основным направлениям профиля: **Web Development** и **Python Development**. Цель - быстро перейти от описания к коду, архитектуре, тестам и проверяемым инженерным решениям.

## Быстрый просмотр (5 минут)

Выберите **один маршрут под вакансию**. Начните с одного проекта и сопоставьте конкретное решение с его проверкой.

#### Web / бизнес-приложения - **BizPilot**

**Код → проверка:** [`js/cashflow.js`](https://github.com/zeter1/BizPilot/blob/main/js/cashflow.js) → [`scripts/test-cashflow.mjs`](https://github.com/zeter1/BizPilot/blob/main/scripts/test-cashflow.mjs)
**На что обратить внимание:** Как финансовые расчёты отделены от интерфейса и какие граничные случаи проверяются.

#### Python / Windows - **ZeTer Screen Recorder**

**Код → проверка:** [`screen_recorder/`](https://github.com/zeter1/zeter-screen-recorder/tree/main/screen_recorder) → [`tests/verify_capture_recovery.py`](https://github.com/zeter1/zeter-screen-recorder/blob/main/tests/verify_capture_recovery.py) · [`tests/verify_save_safety.py`](https://github.com/zeter1/zeter-screen-recorder/blob/main/tests/verify_save_safety.py)
**На что обратить внимание:** Как устроены восстановление захвата и сохранение результата; какие сценарии покрывают проверки.

#### Web / графика - **ZeTer Photo Editor**

**Код → проверка:** [`src/adapters/`](https://github.com/zeter1/ZeTer-Photo-Editor/tree/main/src/adapters) → [`tests/color-management.test.mjs`](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/tests/color-management.test.mjs)
**На что обратить внимание:** Граница между форматом файла и внутренними данными изображения; проверки управления цветом.


За пять минут: **1)** прочитайте описание проекта; **2)** откройте код и соответствующую проверку из таблицы; **3)** посмотрите, что запускает workflow в `.github/workflows/`, и результат нужного запуска во вкладке **Actions**. Сверяйте ветку и commit: зелёный запуск другой ревизии не подтверждает текущую.

Этот маршрут помогает выбрать предмет для обсуждения. Он не заменяет подробный review или ручную проверку приложения. Для игр, локального AI и системной диагностики используйте карту ниже.

## Карта инженерных доказательств

#### Browser image architecture

**Проект:** ZeTer Photo Editor
**Куда смотреть:** [`src/adapters/`](https://github.com/zeter1/ZeTer-Photo-Editor/tree/main/src/adapters), [`tests/color-management.test.mjs`](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/tests/color-management.test.mjs), [CI](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/.github/workflows/ci.yml)
**Что показывает:** layered document model, PSD/PSB, typed pixel buffers, ICC/CMYK tests

#### WebGL/game architecture

**Проект:** ZAP ZONE
**Куда смотреть:** [`src/core/`](https://github.com/zeter1/ZAP-ZONE/tree/main/src/core), [`src/combat/`](https://github.com/zeter1/ZAP-ZONE/tree/main/src/combat), [`src/weapons/`](https://github.com/zeter1/ZAP-ZONE/tree/main/src/weapons), [validation](https://github.com/zeter1/ZAP-ZONE/blob/main/scripts/validate-structure.mjs), [CI](https://github.com/zeter1/ZAP-ZONE/blob/main/.github/workflows/validate.yml)
**Что показывает:** modular JavaScript, realtime loop, tactical AI, browser boot smoke test

#### Local-first web + runtime recovery

**Проект:** BizPilot
**Куда смотреть:** [`js/cashflow.js`](https://github.com/zeter1/BizPilot/blob/main/js/cashflow.js), [`scripts/test-cashflow.mjs`](https://github.com/zeter1/BizPilot/blob/main/scripts/test-cashflow.mjs), [`scripts/browser-smoke.sh`](https://github.com/zeter1/BizPilot/blob/main/scripts/browser-smoke.sh), [CI](https://github.com/zeter1/BizPilot/blob/main/.github/workflows/validate.yml)
**Что показывает:** state lifecycle, cash-flow contract, regression tests и реальный browser startup proof

#### Deterministic gameplay simulation

**Проект:** CYBER RACE
**Куда смотреть:** [`src/ai/opponent-brain.js`](https://github.com/zeter1/CYBER-RACE/blob/main/src/ai/opponent-brain.js), [`src/weapons/ballistics.js`](https://github.com/zeter1/CYBER-RACE/blob/main/src/weapons/ballistics.js), [`tests/scenarios.mjs`](https://github.com/zeter1/CYBER-RACE/blob/main/tests/scenarios.mjs), [`cyber-replay.json`](https://github.com/zeter1/CYBER-RACE/blob/main/tests/fixtures/cyber-replay.json), [CI](https://github.com/zeter1/CYBER-RACE/blob/main/.github/workflows/validate.yml)
**Что показывает:** seeded AI/attack/rocket replay + headless WebGL integration gate

#### Deterministic gameplay simulation

**Проект:** Forest Hunter
**Куда смотреть:** [`src/ai/boar-brain.js`](https://github.com/zeter1/ForestHunter/blob/main/src/ai/boar-brain.js), [`src/weapons/combat-rules.js`](https://github.com/zeter1/ForestHunter/blob/main/src/weapons/combat-rules.js), [`tests/scenarios.mjs`](https://github.com/zeter1/ForestHunter/blob/main/tests/scenarios.mjs), [`forest-replay.json`](https://github.com/zeter1/ForestHunter/blob/main/tests/fixtures/forest-replay.json), [CI](https://github.com/zeter1/ForestHunter/blob/main/.github/workflows/validate.yml)
**Что показывает:** seeded boar/combat/reload/deployable replay + headless WebGL integration gate

#### Multimedia recovery

**Проект:** ZeTer Screen Recorder
**Куда смотреть:** `screen_recorder/`, `tests/verify_capture_recovery.py`, `tests/verify_save_safety.py`
**Что показывает:** FFmpeg lifecycle, recovery, output safety

#### Windows diagnostics

**Проект:** BSOD Investigator
**Куда смотреть:** `bsod_investigator.py`, `docs/`, `--self-test`
**Что показывает:** crash evidence processing и reproducible self-check

#### Local speech-to-text

**Проект:** ZeTer VoiceFlow
**Куда смотреть:** `voiceflow.py`, `docs/`
**Что показывает:** faster-whisper, CPU/CUDA, Windows input

#### Long AI/multimedia workflow

**Проект:** ZeTer Video Translator
**Куда смотреть:** `videotranslator/`, `tests/`, `tools/`, `AGENTS.md`
**Что показывает:** checkpoints, recovery, staged processing

#### Hybrid desktop/web

**Проект:** ZeTer OS
**Куда смотреть:** `app/`, `tools/check_project.py`
**Что показывает:** Python/native bridge + modular JavaScript frontend

#### Windows media converter / standalone EXE

**Проект:** [ZeTer Media Converter](https://github.com/zeter1/ZeTer-Media-Converter)
**Куда смотреть:** [audio pipeline](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/videovaudio/audio/folder_workflow.py) · [video pipeline](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/videovaudio/video/folder_workflow.py) · [regressions](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/tools/test_audio_regressions.py) · [EXE CI](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/.github/workflows/build-windows.yml) · [релиз v3.3.5](https://github.com/zeter1/ZeTer-Media-Converter/releases/tag/v3.3.5)
**Что показывает:** subprocess lifecycle, recovery прежних MP3, валидация результатов, диагностические отчёты, headless smoke собранного EXE; полный GUI - NOT VERIFIED

#### Downloader/media pipeline

**Проект:** ZeTer Video Downloader
**Куда смотреть:** `src/`, `tests/`, `problem_log_validator.py`
**Что показывает:** format strategy, validation и diagnostics


## Архитектурный обзор (15 минут)

### 1. Сравнить Web-архитектуры

- **ZeTer Photo Editor** - крупный browser application с rendering, format adapters, masks, typed pixel data и persistence.
- **ZAP ZONE** - realtime Three.js application с выделенными runtime/gameplay modules.
- **BizPilot** - local-first business application с тестируемым cash-flow engine, regression suite и диагностируемым headless browser boot.
- **CYBER RACE / Forest Hunter** - после modularization добавлен replay layer: seeded fixtures прогоняют последовательности AI/combat кадров детерминированно, а headless WebGL boot остаётся финальным integration gate.

### 2. Сравнить Python-архитектуры

- `Screen-Recorder-Pro/screen_recorder/` - модульное Windows multimedia-приложение;
- `ZeTer-Video-Downloader/src/` - downloader с отдельными tests/scripts/docs;
- `ZeTer-Video-Translator/videotranslator/` - package structure длительного pipeline;
- `ZeTer-OS/app/` - hybrid Python + JavaScript boundary;
- `Vacancy-Parser-Pro` - scraper / GUI / logging responsibilities.

### 3. Изучить стратегию проверки

Сравнить уровни доказательств:
1. **syntax/compile**;
2. **unit/regression**;
3. **integration/self-test**;
4. **browser smoke/runtime**;
5. **manual Windows / GPU / audio verification**.

Главный принцип: утверждение должно соответствовать тому уровню проверки, который реально выполнен.

## Углублённый обзор (30 минут)

### A. Веб-графика - ZeTer Photo Editor

Проверить:
- модель документа, layers/groups/masks;
- separation render state vs editable source;
- PSD/PSB import/export;
- 16/32-bit typed buffers;
- ICC/CMYK path;
- crash autosave;
- regression tests и CI.

### B. WebGL / AI - ZAP ZONE

Проверить:
- разделение engine / weapons / combat / entities / progression / runtime;
- tactical AI;
- ballistics и weapon handling;
- browser boot smoke test;
- performance/recovery contracts.

### C. Мультимедиа Windows - ZeTer Screen Recorder

Проверить:
- FFmpeg command construction;
- capture/encoding selection;
- child-process lifecycle;
- capture recovery;
- save safety;
- что реально запускает GitHub Actions.

### D. Системная диагностика - BSOD Investigator

Проверить:
- как dump/Event Log/driver data превращаются в evidence model;
- как отделяются сильные и слабые сигналы;
- историю независимых сбоев;
- safe self-test.

### E. Локальный ИИ - ZeTer VoiceFlow

Проверить:
- audio → faster-whisper pipeline;
- CPU/CUDA paths;
- stable-fragment insertion;
- Windows input fallbacks;
- границу между CI-verifiable и hardware/runtime-dependent поведением.

## Что считать сильным сигналом

**Web:** state lifecycle, rendering budgets, module boundaries, graceful degradation, persistence, browser smoke tests.

**Python:** process lifecycle, WinAPI integration, recovery, external-tool validation, structured diagnostics.

**Для обоих направлений:** tests, CI, documentation, ограничение scope изменений и честное обозначение того, что ещё не проверено.

## Дополнительная навигация

- [Главный профиль](README.md)
- [Карта проектов](PROJECTS.md)
- [Инженерный подход](ENGINEERING.md)
- [Поддержка и диагностика](SUPPORT.md)

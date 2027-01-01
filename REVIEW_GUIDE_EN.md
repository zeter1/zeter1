**[Русский](REVIEW_GUIDE.md) · English**

[Profile](README_EN.md) · [Applications and guides](USER_GUIDE_EN.md) · [Technical portfolio](REVIEW_GUIDE_EN.md) · [Support](SUPPORT_EN.md) · [Security](SECURITY_EN.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/portfolio-en-dark.svg">
  <img src="assets/docs/portfolio-en-light.svg" alt="Technical portfolio" width="640">
</picture>

# ZeTer technical portfolio

**On this page:** [AI-assisted development methodology](#ai-assisted-development-methodology) · [Development areas](#development-areas) · [How to assess quality](#how-to-assess-quality) · [5-minute review](#5-minute-review) · [Engineering evidence map](#engineering-evidence-map) · [15-minute review](#15-minute-review) · [30-minute review](#30-minute-review) · [Strong signals to look for](#strong-signals-to-look-for) · [More navigation](#more-navigation)


## AI-assisted development methodology

ChatGPT and Codex assist with design and implementation but do not replace engineering responsibility.

1. Define scope, constraints and acceptance criteria.
2. Inspect code, architecture, dependencies and prior decisions.
3. Reproduce the defect, implement the change and run regressions.
4. Review diffs, data risks, compatibility, documentation and changelog.
5. Publish through GitHub and check exact-SHA CI; perform manual environment checks when required.

[Engineering principles](ENGINEERING_EN.md) · [Architecture atlas](docs/ARCHITECTURE_ATLAS_EN.md) · [Technology map](docs/TECHNOLOGY_EN.md) · [Roadmap](docs/ROADMAP_EN.md).

For customers: start with project purpose and practical capabilities. For technical reviewers: inspect architecture, code and specific verification.


This portfolio explains architecture, testability and maintenance. Short review routes below are retained for technical interviews, but are not mandatory reading order.

## Development areas

- Web and graphics: Photo Editor (Canvas, PSD/PSB, ICC), BizPilot (local state and cash flow).
- Windows: Screen Recorder (capture, FFmpeg), BSOD Investigator (dumps), ZeTer OS (Python/WebView), Video Editor (Rust/Tauri).
- AI and media: Video Translator (local ASR, external translation, validation and assembly), VoiceFlow, Voice, Media Converter and Video Downloader.
- 3D games: Forest Hunter, CYBER RACE, ZAP ZONE (Three.js, game state, simulation and AI).

[Full project map](PROJECTS_EN.md) · [Engineering cases](docs/EVIDENCE_EN.md) · [Engineering practices](ENGINEERING_EN.md) · [Current releases and CI](docs/STATUS_EN.md)

## How to assess quality

Match source, tests and CI run SHA. Verify binaries, hardware and real performance separately. ChatGPT/Codex do not replace code review, testing or documenting limitations.


This page provides a short route through the two main tracks of the profile: **Web Development** and **Python Development**. The goal is to move quickly from a description to code, architecture, tests, and verifiable engineering decisions.

## 5-minute review

Choose **one route relevant to the role**. Start with one project and compare a concrete implementation with its checks.

#### Web / business applications - **BizPilot**

**Code → checks:** [`js/cashflow.js`](https://github.com/zeter1/BizPilot/blob/main/js/cashflow.js) → [`scripts/test-cashflow.mjs`](https://github.com/zeter1/BizPilot/blob/main/scripts/test-cashflow.mjs)
**What to inspect:** How financial calculations are separated from the UI, and which edge cases are checked.

#### Python / Windows - **ZeTer Screen Recorder**

**Code → checks:** [`screen_recorder/`](https://github.com/zeter1/zeter-screen-recorder/tree/main/screen_recorder) → [`tests/verify_capture_recovery.py`](https://github.com/zeter1/zeter-screen-recorder/blob/main/tests/verify_capture_recovery.py) · [`tests/verify_save_safety.py`](https://github.com/zeter1/zeter-screen-recorder/blob/main/tests/verify_save_safety.py)
**What to inspect:** Capture recovery and output saving, and the scenarios covered by the checks.

#### Web / graphics - **ZeTer Photo Editor**

**Code → checks:** [`src/adapters/`](https://github.com/zeter1/ZeTer-Photo-Editor/tree/main/src/adapters) → [`tests/color-management.test.mjs`](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/tests/color-management.test.mjs)
**What to inspect:** The boundary between file formats and internal image data; color-management checks.


In five minutes: **1)** read the project description; **2)** open its code and corresponding checks from the table; **3)** inspect what the workflow in `.github/workflows/` runs, and the relevant result under **Actions**. Match the branch and commit: a green run for another revision does not verify the current one.

This route identifies a topic for discussion. It does not replace a detailed review or manual application testing. For games, local AI, and system diagnostics, use the map below.

## Engineering evidence map

#### Browser image architecture

**Project:** ZeTer Photo Editor
**Where to look:** [`src/adapters/`](https://github.com/zeter1/ZeTer-Photo-Editor/tree/main/src/adapters), [`tests/color-management.test.mjs`](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/tests/color-management.test.mjs), [CI](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/.github/workflows/ci.yml)
**What it demonstrates:** layered document model, PSD/PSB, typed pixel buffers, ICC/CMYK tests

#### WebGL/game architecture

**Project:** ZAP ZONE
**Where to look:** [`src/core/`](https://github.com/zeter1/ZAP-ZONE/tree/main/src/core), [`src/combat/`](https://github.com/zeter1/ZAP-ZONE/tree/main/src/combat), [`src/weapons/`](https://github.com/zeter1/ZAP-ZONE/tree/main/src/weapons), [validation](https://github.com/zeter1/ZAP-ZONE/blob/main/scripts/validate-structure.mjs), [CI](https://github.com/zeter1/ZAP-ZONE/blob/main/.github/workflows/validate.yml)
**What it demonstrates:** modular JavaScript, real-time loop, tactical AI, browser boot smoke test

#### Local-first web + runtime recovery

**Project:** BizPilot
**Where to look:** [`js/cashflow.js`](https://github.com/zeter1/BizPilot/blob/main/js/cashflow.js), [`scripts/test-cashflow.mjs`](https://github.com/zeter1/BizPilot/blob/main/scripts/test-cashflow.mjs), [`scripts/browser-smoke.sh`](https://github.com/zeter1/BizPilot/blob/main/scripts/browser-smoke.sh), [CI](https://github.com/zeter1/BizPilot/blob/main/.github/workflows/validate.yml)
**What it demonstrates:** state lifecycle, cash-flow contract, regression tests, and real browser startup proof

#### Deterministic gameplay simulation

**Project:** CYBER RACE
**Where to look:** [`src/ai/opponent-brain.js`](https://github.com/zeter1/CYBER-RACE/blob/main/src/ai/opponent-brain.js), [`src/weapons/ballistics.js`](https://github.com/zeter1/CYBER-RACE/blob/main/src/weapons/ballistics.js), [`tests/scenarios.mjs`](https://github.com/zeter1/CYBER-RACE/blob/main/tests/scenarios.mjs), [`cyber-replay.json`](https://github.com/zeter1/CYBER-RACE/blob/main/tests/fixtures/cyber-replay.json), [CI](https://github.com/zeter1/CYBER-RACE/blob/main/.github/workflows/validate.yml)
**What it demonstrates:** seeded AI/attack/rocket replay plus a headless WebGL integration gate

#### Deterministic gameplay simulation

**Project:** Forest Hunter
**Where to look:** [`src/ai/boar-brain.js`](https://github.com/zeter1/ForestHunter/blob/main/src/ai/boar-brain.js), [`src/weapons/combat-rules.js`](https://github.com/zeter1/ForestHunter/blob/main/src/weapons/combat-rules.js), [`tests/scenarios.mjs`](https://github.com/zeter1/ForestHunter/blob/main/tests/scenarios.mjs), [`forest-replay.json`](https://github.com/zeter1/ForestHunter/blob/main/tests/fixtures/forest-replay.json), [CI](https://github.com/zeter1/ForestHunter/blob/main/.github/workflows/validate.yml)
**What it demonstrates:** seeded boar/combat/reload/deployable replay plus a headless WebGL integration gate

#### Multimedia recovery

**Project:** ZeTer Screen Recorder
**Where to look:** `screen_recorder/`, `tests/verify_capture_recovery.py`, `tests/verify_save_safety.py`
**What it demonstrates:** FFmpeg lifecycle, recovery, output safety

#### Windows diagnostics

**Project:** BSOD Investigator
**Where to look:** `bsod_investigator.py`, `docs/`, `--self-test`
**What it demonstrates:** crash-evidence processing and reproducible self-check

#### Local speech-to-text

**Project:** ZeTer VoiceFlow
**Where to look:** `voiceflow.py`, `docs/`
**What it demonstrates:** faster-whisper, CPU/CUDA, Windows input

#### Long AI/multimedia workflow

**Project:** ZeTer Video Translator
**Where to look:** `videotranslator/`, `tests/`, `tools/`, `AGENTS.md`
**What it demonstrates:** checkpoints, recovery, staged processing

#### Hybrid desktop/web

**Project:** ZeTer OS
**Where to look:** `app/`, `tools/check_project.py`
**What it demonstrates:** Python/native bridge + modular JavaScript frontend

#### Windows media converter / standalone EXE

**Project:** [ZeTer Media Converter](https://github.com/zeter1/ZeTer-Media-Converter)
**Where to look:** [audio pipeline](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/videovaudio/audio/folder_workflow.py) · [video pipeline](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/videovaudio/video/folder_workflow.py) · [regressions](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/tools/test_audio_regressions.py) · [EXE CI](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/.github/workflows/build-windows.yml) · [v3.3.5 release](https://github.com/zeter1/ZeTer-Media-Converter/releases/tag/v3.3.5)
**What it demonstrates:** subprocess lifecycle, previous-MP3 recovery, output validation, diagnostics, packaged-EXE headless smoke; full GUI NOT VERIFIED

#### Downloader/media pipeline

**Project:** ZeTer Video Downloader
**Where to look:** `src/`, `tests/`, `problem_log_validator.py`
**What it demonstrates:** format strategy, validation, and diagnostics


## 15-minute review

### 1. Compare Web architectures

- **ZeTer Photo Editor** - a large browser application with rendering, format adapters, masks, typed pixel data, and persistence.
- **ZAP ZONE** - a real-time Three.js application with separated runtime/gameplay modules.
- **BizPilot** - a local-first business application with a testable cash-flow engine, regression suite, and diagnosable headless browser boot.
- **CYBER RACE / Forest Hunter** - beyond modularization, seeded replay fixtures exercise deterministic AI/combat frame sequences while headless WebGL boot remains the final integration gate.

### 2. Compare Python architectures

- `Screen-Recorder-Pro/screen_recorder/` - modular Windows multimedia application;
- `ZeTer-Video-Downloader/src/` - downloader with separate tests/scripts/docs;
- `ZeTer-Video-Translator/videotranslator/` - package structure for a long-running pipeline;
- `ZeTer-OS/app/` - hybrid Python + JavaScript boundary;
- `Vacancy-Parser-Pro` - scraper / GUI / logging responsibilities.

### 3. Review the verification strategy

Compare evidence levels:
1. **syntax/compile**;
2. **unit/regression**;
3. **integration/self-test**;
4. **browser smoke/runtime**;
5. **manual Windows / GPU / audio verification**.

The key rule: a claim should match the level of verification that was actually performed.

## 30-minute review

### A. Web graphics - ZeTer Photo Editor

Inspect:
- document model, layers/groups/masks;
- render state vs editable source separation;
- PSD/PSB import/export;
- 16/32-bit typed buffers;
- ICC/CMYK path;
- crash autosave;
- regression tests and CI.

### B. WebGL / AI - ZAP ZONE

Inspect:
- engine / weapons / combat / entities / progression / runtime boundaries;
- tactical AI;
- ballistics and weapon handling;
- browser boot smoke test;
- performance/recovery contracts.

### C. Windows multimedia - ZeTer Screen Recorder

Inspect:
- FFmpeg command construction;
- capture/encoding selection;
- child-process lifecycle;
- capture recovery;
- save safety;
- what GitHub Actions actually execute.

### D. System diagnostics - BSOD Investigator

Inspect:
- how dump/Event Log/driver data become an evidence model;
- how strong and weak signals are separated;
- history across independent crashes;
- safe self-test.

### E. Local AI - ZeTer VoiceFlow

Inspect:
- audio → faster-whisper pipeline;
- CPU/CUDA paths;
- stable-fragment insertion;
- Windows input fallbacks;
- the boundary between CI-verifiable and hardware/runtime-dependent behavior.

## Strong signals to look for

**Web:** state lifecycle, rendering budgets, module boundaries, graceful degradation, persistence, browser smoke tests.

**Python:** process lifecycle, WinAPI integration, recovery, external-tool validation, structured diagnostics.

**Across both:** tests, CI, documentation, constrained change scope, and honest labeling of what is not yet verified.

## More navigation

- [Main profile](README_EN.md)
- [Project map](PROJECTS_EN.md)
- [Engineering approach](ENGINEERING_EN.md)
- [Support and diagnostics](SUPPORT_EN.md)

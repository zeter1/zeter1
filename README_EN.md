**Язык / Language:** [Русский](README.md) · **English**

# Dmitry Kolesnichenko

### Software Developer · Python / JavaScript / TypeScript

I build **web and desktop applications, multimedia systems, automation tools and local AI software**. My engineering focus is modular architecture, user-data integrity, system API integration and verifiable behavior under failure.

Core stack: **Python, JavaScript/TypeScript, HTML/CSS, FFmpeg, Windows API**. Selected projects also use Rust, Tauri, React, Canvas, WebGL, Three.js and Whisper/CUDA.

**[Portfolio & live demos](https://dkoles.com/) · [LinkedIn](https://www.linkedin.com/in/zeter/) · [Telegram](https://t.me/zeter1) · [Email](mailto:zeter11@gmail.com)**

**For employers:** [5 / 15 / 30-minute technical review](REVIEW_GUIDE_EN.md) · **For users:** [choose, download and run an application](USER_GUIDE_EN.md).

---

## Selected projects

Six projects illustrating different engineering challenges. Code and verification links refer to specific revisions; product links lead to their repositories.

| Project | Engineering focus | Explore |
| --- | --- | --- |
| **[ZeTer Photo Editor](https://github.com/zeter1/ZeTer-Photo-Editor)** | Browser image editor: PSD/PSB, high-bit-depth images, ICC/CMYK, layers, masks and Web Workers. | [Architecture](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/docs/architecture/BOUNDARIES.md) · [Tests](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/tests/color-management.test.mjs) · [Live demo](https://dkoles.com/servisi/PhotoEditor/index.html) |
| **[Zeter Video Editor](https://github.com/zeter1/zeter-video-editor)** | Multitrack video editor with Rust, Tauri, React and TypeScript: media engine, project model, job system and frame-accurate seeking. Pre-release development stage; no public release yet. | [Workspace](https://github.com/zeter1/zeter-video-editor/blob/9d171a064f17e1e8750d7b7fbc78c777ac1db49e/Cargo.toml) · [Status](https://github.com/zeter1/zeter-video-editor/blob/9d171a064f17e1e8750d7b7fbc78c777ac1db49e/PROJECT_STATUS.md) |
| **[ZeTer Screen Recorder](https://github.com/zeter1/zeter-screen-recorder)** | Windows screen and audio recorder: FFmpeg, WinAPI, Desktop Duplication, NVENC, capture recovery and safe output publication. | [Architecture](https://github.com/zeter1/zeter-screen-recorder/blob/7371ca3f011ade4e8bdbb5afc638fd7358b66da5/Docs/architecture_contract.json) · [Tests](https://github.com/zeter1/zeter-screen-recorder/blob/7371ca3f011ade4e8bdbb5afc638fd7358b66da5/tests/verify_save_safety.py) · [Builds (check status)](https://github.com/zeter1/zeter-screen-recorder/releases) |
| **[Video Translator Pro](https://github.com/zeter1/Video-Translator-Pro)** | Multi-stage video processing: Whisper → translation → TTS → FFmpeg; checkpoints, caching and long-running job recovery. | [Architecture](https://github.com/zeter1/Video-Translator-Pro/blob/fdcc0461ada5574478ded9e76d1d588976b16f3b/docs/ARCHITECTURE.md) · [Tests](https://github.com/zeter1/Video-Translator-Pro/blob/fdcc0461ada5574478ded9e76d1d588976b16f3b/tests/test_atomic_video_publish.py) · [Builds (check status)](https://github.com/zeter1/Video-Translator-Pro/releases) |
| **[ZeTer OS](https://github.com/zeter1/ZeTer-OS)** | Local-first workspace: JavaScript interface, Python/pywebview bridge, atomic state persistence, backups and migrations. | [Architecture](https://github.com/zeter1/ZeTer-OS/blob/761e3d29c8778b7d4f2659ff11a6bc03a63baff6/docs/ARCHITECTURE.md) · [Verification](https://github.com/zeter1/ZeTer-OS/blob/761e3d29c8778b7d4f2659ff11a6bc03a63baff6/docs/TESTING.md) · [Live demo](https://dkoles.com/zeteros/index.html) |
| **[CYBER RACE](https://github.com/zeter1/CYBER-RACE)** | Three.js/WebGL racing game: modular simulation, seeded replay, trajectory interpolation and adaptive graphics quality. | [Architecture](https://github.com/zeter1/CYBER-RACE/blob/3cd24e2e11ac1cb344e6b6bf4e411e0a30b11b8a/docs/ARCHITECTURE.md) · [Tests](https://github.com/zeter1/CYBER-RACE/blob/3cd24e2e11ac1cb344e6b6bf4e411e0a30b11b8a/tests/lap-ghost.mjs) · [Live demo](https://dkoles.com/Games/cyber-race/index.html) |

Windows builds may be marked as pre-releases. Source, published builds and web deployment may differ; consult each project's README and Releases for requirements and release status.

## Engineering case studies

### Safe video publication

Partial copies, disk exhaustion and filename collisions must not corrupt user output. Video Translator Pro separates publication from candidate preparation and validation; tests simulate copy failures and destination collisions. Screen Recorder verifies preservation of original segments using SHA-256.

**Code and evidence:** [Video Translator Pro — atomic publication](https://github.com/zeter1/Video-Translator-Pro/blob/fdcc0461ada5574478ded9e76d1d588976b16f3b/tests/test_atomic_video_publish.py) · [Screen Recorder — save safety](https://github.com/zeter1/zeter-screen-recorder/blob/7371ca3f011ade4e8bdbb5afc638fd7358b66da5/tests/verify_save_safety.py).

### System boundaries and side effects

VoiceFlow separates text recognition from Windows insertion through TextInsertionPort and VoiceActionPort. Text is committed as delivered only after a successful desktop action; core logic can be tested without a microphone or CUDA.

**Code and evidence:** [VoiceFlow — delivery ports](https://github.com/zeter1/VoiceFlow/blob/b6c11cf7971ccd3d04dc8a979c0854513870e766/docs/DELIVERY_PORTS.md).

### Graphics and state correctness

Photo Editor checks ICC transforms, actual Chromium pixel results, Undo/Redo and document isolation during background work. Controller responsibilities are documented separately from UI composition.

**Code and evidence:** [Architecture boundaries](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/docs/architecture/BOUNDARIES.md) · [Color management tests](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/tests/color-management.test.mjs) · [70c7a1f0](https://github.com/zeter1/ZeTer-Photo-Editor/actions/runs/48249765946).

### Reproducible simulation

CYBER RACE best-lap ghost tests check interpolation at 30, 60 and 144 FPS, best-result selection and rejection of invalid laps. These are logic checks, not a claim about real performance on every GPU.

**Code and evidence:** [CYBER RACE — lap ghost regression](https://github.com/zeter1/CYBER-RACE/blob/3cd24e2e11ac1cb344e6b6bf4e411e0a30b11b8a/tests/lap-ghost.mjs).

### Evidence-based diagnostics

BSOD Investigator combines crash dumps, Event Log and driver metadata into a structured model with confidence scoring; a diagnostic hypothesis is not presented as a proven cause. BizPilot separates cash-flow calculations from UI.

**Code and evidence:** [BSOD architecture](https://github.com/zeter1/BSOD-Investigator/blob/1f9f13d863bbac9d0f2185889ea35795c675b247/docs/ARCHITECTURE.md) · [BizPilot cash-flow engine](https://github.com/zeter1/BizPilot/blob/dbf46945bf313306fa56762b22a85bddfc5e007e/js/cashflow.js).

## Technical expertise & projects

| Domain | Projects | Technologies & approaches |
| --- | --- | --- |
| **Graphics & video** | [ZeTer Photo Editor](https://github.com/zeter1/ZeTer-Photo-Editor) · [Zeter Video Editor](https://github.com/zeter1/zeter-video-editor) · [ZeTer Screen Recorder](https://github.com/zeter1/zeter-screen-recorder) · [ZeTer Video Downloader](https://github.com/zeter1/ZeTer-Video-Downloader) · [ZeTer Media Converter](https://github.com/zeter1/ZeTer-Media-Converter) | Canvas, PSD/PSB, Rust/Tauri, FFmpeg, WinAPI |
| **Local AI & speech** | [VoiceFlow](https://github.com/zeter1/VoiceFlow) · [Video Translator Pro](https://github.com/zeter1/Video-Translator-Pro) · [ZeTer Voice](https://github.com/zeter1/ZeTer-Voice) | Whisper, CUDA, TTS, COM/SAPI, background pipelines |
| **Web & hybrid applications** | [BizPilot](https://github.com/zeter1/BizPilot) · [ZeTer OS](https://github.com/zeter1/ZeTer-OS) | JavaScript, local-first, domain logic, pywebview, backup/recovery |
| **3D & simulation** | [ZAP ZONE](https://github.com/zeter1/ZAP-ZONE) · [CYBER RACE](https://github.com/zeter1/CYBER-RACE) · [Forest Hunter](https://github.com/zeter1/ForestHunter) | Three.js, WebGL, state machines, deterministic scenarios |
| **System tools & automation** | [BSOD Investigator](https://github.com/zeter1/BSOD-Investigator) · [Windows PC Locker](https://github.com/zeter1/Windows-PC-Locker) · [Vacancy Parser Pro](https://github.com/zeter1/Vacancy-Parser-Pro) | WinAPI, WinDbg/CDB, SQLite, source adapters, Excel |

**Full technical map:** [PROJECTS_EN.md](PROJECTS_EN.md).

## Verifiable software quality

The following is a GitHub Actions snapshot as of **9 December 2026**. For each of the six projects, a successful run matched the `main` commit SHA at review time. Links lead to specific runs and their results, not a generic badge.

| Project | Successful run / SHA | Completed checks |
| --- | --- | --- |
| ZeTer Photo Editor | [70c7a1f0](https://github.com/zeter1/ZeTer-Photo-Editor/actions/runs/48249765946) | Chromium `file://`, PSD16/PSB32, Undo/Redo, isolation and cancellation |
| Zeter Video Editor | [9d171a06](https://github.com/zeter1/zeter-video-editor/actions/runs/47623334632) | Rust and frontend tests, WebView2 E2E, A/V sync, debug bundle smoke |
| ZeTer Screen Recorder | [7371ca3f](https://github.com/zeter1/zeter-screen-recorder/actions/runs/47542304287) | Python 3.12/3.13, architecture contracts, isolated verification |
| Video Translator Pro | [fdcc0461](https://github.com/zeter1/Video-Translator-Pro/actions/runs/43923984586) | Compilation and offline regression tests; packaging skipped in this run |
| ZeTer OS | [761e3d29](https://github.com/zeter1/ZeTer-OS/actions/runs/48252379499) | Privacy regressions and project verification; EXE build skipped |
| CYBER RACE | [3cd24e2e](https://github.com/zeter1/CYBER-RACE/actions/runs/44522291028) | Gameplay contracts, seeded replay, adaptive-quality logic checks |

For VoiceFlow and BizPilot, successful runs in the reviewed history refer to earlier revisions:
[VoiceFlow · 0f3a1847](https://github.com/zeter1/VoiceFlow/actions/runs/36166293436) · [BizPilot · 72e660e4](https://github.com/zeter1/BizPilot/actions/runs/41202316944).
They do not validate the source current at the snapshot date. Successful CI does not establish correctness for every scenario, hardware configuration or the provenance of a downloaded EXE. For current status, inspect Actions, branch, commit and completed jobs.

## Engineering approach

- Separate domain logic, UI, persistence and external integrations.
- Design for recovery, cancellation and user-data protection.
- Document architecture boundaries and reproducible regressions; validate the output, not merely the absence of exceptions.
- Use ChatGPT/Codex as development tools; review changes through diffs, automated tests and manual scenarios when Windows, a browser or hardware is required.

[More on engineering practices](ENGINEERING_EN.md) · [Technical review route](REVIEW_GUIDE_EN.md).

## User documentation

Looking for an application? Start with the user guide:

- [Browser applications and games](USER_GUIDE_EN.md#browser-applications-and-games)
- [Windows applications, downloads and setup](USER_GUIDE_EN.md#windows-applications)
- [Safely updating Windows applications](USER_GUIDE_EN.md#safely-updating-a-windows-application)
- [Report a bug](SUPPORT_EN.md) · [Report a vulnerability privately](SECURITY_EN.md) · [Contribute a fix](CONTRIBUTING_EN.md)

Download builds from official Releases. Check Release/Pre-release status, requirements and published checksums; do not disable Windows protections to run an unverified file.

## Contact

Discuss a role, technical challenge or collaboration:

[Email](mailto:zeter11@gmail.com) · [LinkedIn](https://www.linkedin.com/in/zeter/) · [Telegram](https://t.me/zeter1) · [Website](https://dkoles.com/)

<details>
<summary>Other public profiles and community</summary>

[Facebook](https://www.facebook.com/zeter1) · [VK](https://vk.ru/zeter1) · [Instagram](https://www.instagram.com/zeter1992/) · [TenChat](https://tenchat.ru/zeter) · [X](https://x.com/zeter1) · [Threads](https://www.threads.com/@zeter1992) · [OK](https://ok.ru/zeter1) · [Telegram group](https://t.me/zeterchat)

</details>

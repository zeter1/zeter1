**[Русский](EVIDENCE.md) · English**

[Profile](../README_EN.md) · [Applications and guides](../USER_GUIDE_EN.md) · [Technical portfolio](../REVIEW_GUIDE_EN.md) · [Support](../SUPPORT_EN.md) · [Security](../SECURITY_EN.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/docs/evidence-en-dark.svg">
  <img src="../assets/docs/evidence-en-light.svg" alt="Engineering cases" width="640">
</picture>

# Engineering decisions and software quality

**On this page:** [Engineering case studies](#engineering-case-studies) · [Detailed technical reviews](#detailed-technical-reviews) · [Historical verification snapshot](#historical-verification-snapshot)


[Architecture atlas](ARCHITECTURE_ATLAS_EN.md) · [Technology map](TECHNOLOGY_EN.md) · [Current CI](STATUS_EN.md)


Cases connect a problem, decision, source code and observed verification. Pinned SHAs are historical evidence, not a promise of current state. The [automatically refreshed report](STATUS_EN.md) shows releases and CI for the latest snapshot. [Engineering practices](../ENGINEERING_EN.md).

**How to read:** problem → decision → evidence → verification boundary.


## Engineering case studies

### Safe video publication

Partial copies, disk exhaustion and filename collisions must not corrupt user output. ZeTer Video Translator separates publication from candidate preparation and validation; tests simulate copy failures and destination collisions. Screen Recorder verifies preservation of original segments using SHA-256.

**Code and evidence:** [ZeTer Video Translator - atomic publication](https://github.com/zeter1/ZeTer-Video-Translator/blob/fdcc0461ada5574478ded9e76d1d588976b16f3b/tests/test_atomic_video_publish.py) · [Screen Recorder - save safety](https://github.com/zeter1/zeter-screen-recorder/blob/7371ca3f011ade4e8bdbb5afc638fd7358b66da5/tests/verify_save_safety.py).

### System boundaries and side effects

ZeTer VoiceFlow separates text recognition from Windows insertion through TextInsertionPort and VoiceActionPort. Text is committed as delivered only after a successful desktop action; core logic can be tested without a microphone or CUDA.

**Code and evidence:** [ZeTer VoiceFlow - delivery ports](https://github.com/zeter1/ZeTer-VoiceFlow/blob/b6c11cf7971ccd3d04dc8a979c0854513870e766/docs/DELIVERY_PORTS.md).

### Graphics and state correctness

Photo Editor checks ICC transforms, actual Chromium pixel results, Undo/Redo and document isolation during background work. Controller responsibilities are documented separately from UI composition.

**Code and evidence:** [Architecture boundaries](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/docs/architecture/BOUNDARIES.md) · [Color management tests](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/tests/color-management.test.mjs) · [70c7a1f0](https://github.com/zeter1/ZeTer-Photo-Editor/actions/runs/48249765946).

### Reproducible simulation

CYBER RACE best-lap ghost tests check interpolation at 30, 60 and 144 FPS, best-result selection and rejection of invalid laps. These are logic checks, not a claim about real performance on every GPU.

**Code and evidence:** [CYBER RACE - lap ghost regression](https://github.com/zeter1/CYBER-RACE/blob/3cd24e2e11ac1cb344e6b6bf4e411e0a30b11b8a/tests/lap-ghost.mjs).

### Evidence-based diagnostics

BSOD Investigator combines crash dumps, Event Log and driver metadata into a structured model with confidence scoring; a diagnostic hypothesis is not presented as a proven cause. BizPilot separates cash-flow calculations from UI.

**Code and evidence:** [BSOD architecture](https://github.com/zeter1/BSOD-Investigator/blob/1f9f13d863bbac9d0f2185889ea35795c675b247/docs/ARCHITECTURE.md) · [BizPilot cash-flow engine](https://github.com/zeter1/BizPilot/blob/dbf46945bf313306fa56762b22a85bddfc5e007e/js/cashflow.js).

### Translation exchange and subtitles

The current Video Translator README documents local transcription, ZIP task export to external AI, import validation and dubbing or subtitle assembly. Missing parts can be exported again. This is a documented workflow, not a newly executed test.

[README](https://github.com/zeter1/ZeTer-Video-Translator#readme) · [Actions](https://github.com/zeter1/ZeTer-Video-Translator/actions)

### Recovery and diagnostics

Media Converter documents media output validation and FFmpeg/FFprobe diagnostics. Specific hardware requires separate checks. [README](https://github.com/zeter1/ZeTer-Media-Converter#readme)

## Detailed technical reviews

Materials are tied to inspected source trees; presence of a test does not mean it was executed during this documentation update.

### ZeTer Video Translator: ZIP exchange and translation validation

**Problem:** Long videos require splitting without losing segment identity.

**Approach:** Task export/import, segment IDs and completeness checks before assembly.

**Architecture:** [Diagram and source](ARCHITECTURE_ATLAS_EN.md#zeter-video-translator)

**Review material:** [tests/test_chatgpt_zip_exchange.py](https://github.com/zeter1/ZeTer-Video-Translator/blob/2fdd9047ae3e60e020dc1797fa9403da8b03c582/tests/test_chatgpt_zip_exchange.py) · [Actions](https://github.com/zeter1/ZeTer-Video-Translator/actions)

**Limitation:** External AI answer quality and real video synchronization require separate testing.

### ZeTer VoiceFlow: Safe text insertion

**Problem:** Recognized text should not be inserted into an unintended window.

**Approach:** Separate transcription from delivery; validate target window and desktop insertion.

**Architecture:** [Diagram and source](ARCHITECTURE_ATLAS_EN.md#zeter-voiceflow)

**Review material:** [tests/test_desktop_delivery.py](https://github.com/zeter1/ZeTer-VoiceFlow/blob/a5499365783744ced2f3302dc235b7c99341e380/tests/test_desktop_delivery.py) · [Actions](https://github.com/zeter1/ZeTer-VoiceFlow/actions)

**Limitation:** One test cannot guarantee behavior of every Windows application or microphone.

### ZeTer Photo Editor: Editing boundaries

**Problem:** Commands and background operations can conflict with document state.

**Approach:** Document controllers, Canvas compositing and ownership boundaries per architecture contract.

**Architecture:** [Diagram and source](ARCHITECTURE_ATLAS_EN.md#zeter-photo-editor)

**Review material:** [docs/architecture/BOUNDARIES.md](https://github.com/zeter1/ZeTer-Photo-Editor/blob/fdc01e6606692cdb5769c3e0d8b36c748685fd29/docs/architecture/BOUNDARIES.md) · [Actions](https://github.com/zeter1/ZeTer-Photo-Editor/actions)

**Limitation:** An architecture document alone does not establish passing tests or performance.

### Forest Hunter: Game logic boundaries

**Problem:** Complex game rules and rendering need independent verification.

**Approach:** Separate gameplay loop, AI, combat and economy rules.

**Architecture:** [Diagram and source](ARCHITECTURE_ATLAS_EN.md#forest-hunter)

**Review material:** [docs/ARCHITECTURE.md](https://github.com/zeter1/ForestHunter/blob/87cc23d1bd4efd541499a8807843e8aa14a5c43d/docs/ARCHITECTURE.md) · [Actions](https://github.com/zeter1/ForestHunter/actions)

**Limitation:** Real FPS, mouse behavior and hardware require separate testing.

### ZeTer Screen Recorder: Capture recovery

**Problem:** Capture failure should not destroy original segments without validation.

**Approach:** Dedicated capture recovery and save-safety checks.

**Architecture:** [Diagram and source](ARCHITECTURE_ATLAS_EN.md#zeter-screen-recorder)

**Review material:** [tests/verify_capture_recovery.py](https://github.com/zeter1/zeter-screen-recorder/blob/7aca3ea8f770fa9519c7e4d8f121e1c95a222cc8/tests/verify_capture_recovery.py) · [Actions](https://github.com/zeter1/zeter-screen-recorder/actions)

**Limitation:** Specific monitors, audio devices and drivers need real environment checks.

### ZeTer OS: State storage boundaries

**Problem:** Browser and desktop shell use distinct storage.

**Approach:** Explicit state boundary, backup and export.

**Architecture:** [Diagram and source](ARCHITECTURE_ATLAS_EN.md#zeter-os)

**Review material:** [docs/ARCHITECTURE.md](https://github.com/zeter1/ZeTer-OS/blob/4001f9a746af09715df9d1aed89cd8f09c1378f3/docs/ARCHITECTURE.md) · [Actions](https://github.com/zeter1/ZeTer-OS/actions)

**Limitation:** A diagram does not establish recovery of every user's data.

## Historical verification snapshot

The following is a GitHub Actions snapshot as of **9 December 2026**. For each of the six projects, a successful run matched the `main` commit SHA at review time. Links lead to specific runs and their results, not a generic badge.

#### ZeTer Photo Editor

**Successful run / SHA:** [70c7a1f0](https://github.com/zeter1/ZeTer-Photo-Editor/actions/runs/48249765946)
**Completed checks:** Chromium `file://`, PSD16/PSB32, Undo/Redo, isolation and cancellation

#### Zeter Video Editor

**Successful run / SHA:** [9d171a06](https://github.com/zeter1/zeter-video-editor/actions/runs/47623334632)
**Completed checks:** Rust and frontend tests, WebView2 E2E, A/V sync, debug bundle smoke

#### ZeTer Screen Recorder

**Successful run / SHA:** [7371ca3f](https://github.com/zeter1/zeter-screen-recorder/actions/runs/47542304287)
**Completed checks:** Python 3.12/3.13, architecture contracts, isolated verification

#### ZeTer Video Translator

**Successful run / SHA:** [fdcc0461](https://github.com/zeter1/ZeTer-Video-Translator/actions/runs/43923984586)
**Completed checks:** Compilation and offline regression tests; packaging skipped in this run

#### ZeTer OS

**Successful run / SHA:** [761e3d29](https://github.com/zeter1/ZeTer-OS/actions/runs/48252379499)
**Completed checks:** Privacy regressions and project verification; EXE build skipped

#### CYBER RACE

**Successful run / SHA:** [3cd24e2e](https://github.com/zeter1/CYBER-RACE/actions/runs/44522291028)
**Completed checks:** Gameplay contracts, seeded replay, adaptive-quality logic checks


For ZeTer VoiceFlow and BizPilot, successful runs in the reviewed history refer to earlier revisions:
[ZeTer VoiceFlow · 0f3a1847](https://github.com/zeter1/ZeTer-VoiceFlow/actions/runs/36166293436) · [BizPilot · 72e660e4](https://github.com/zeter1/BizPilot/actions/runs/41202316944).
They do not validate the source current at the snapshot date. Successful CI does not establish correctness for every scenario, hardware configuration or the provenance of a downloaded EXE. For current status, inspect Actions, branch, commit and completed jobs.

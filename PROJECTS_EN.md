**[Русский](PROJECTS.md) · English**

[Profile](README_EN.md) · [Applications and guides](USER_GUIDE_EN.md) · [Technical portfolio](REVIEW_GUIDE_EN.md) · [Support](SUPPORT_EN.md) · [Security](SECURITY_EN.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/ecosystem-en-dark.svg">
  <img src="assets/docs/ecosystem-en-light.svg" alt="Ecosystem map" width="640">
</picture>

# ZeTer ecosystem map

**On this page:** [Visual map](#visual-map) · [Graphics & media](#graphics--media) · [AI & speech](#ai--speech) · [Productivity](#productivity) · [System tools](#system-tools) · [3D & simulation](#3d--simulation) · [Example workflows](#example-workflows)


## Visual map

```mermaid
flowchart TD
  Z["ZeTer"]
  Z --> media["Graphics and media (6)"]
  media --> media0["ZeTer Photo Editor"]
  media --> media1["Zeter Video Editor"]
  media --> media2["ZeTer Screen Recorder"]
  media --> media3["ZeTer Video Downloader"]
  media --> media4["ZeTer Media Converter"]
  media --> media5["ZeTer Audio Sync"]
  Z --> speech["AI and speech (3)"]
  speech --> speech0["ZeTer Video Translator"]
  speech --> speech1["ZeTer VoiceFlow"]
  speech --> speech2["ZeTer Voice"]
  Z --> workspace["Productivity (3)"]
  workspace --> workspace0["ZeTer OS"]
  workspace --> workspace1["BizPilot"]
  workspace --> workspace2["Vacancy Parser Pro"]
  Z --> systems["System tools (2)"]
  systems --> systems0["BSOD Investigator"]
  systems --> systems1["Windows PC Locker"]
  Z --> games["3D games (3)"]
  games --> games0["CYBER RACE"]
  games --> games1["ZAP ZONE"]
  games --> games2["Forest Hunter"]
```

Grouping by purpose, not automatic integration.

[Architecture atlas for all projects](docs/ARCHITECTURE_ATLAS_EN.md) · [Technology map](docs/TECHNOLOGY_EN.md) · [Roadmap](docs/ROADMAP_EN.md)


Products are grouped by purpose. Shared technologies do not imply shared storage or automatic integration.

[Technical portfolio](REVIEW_GUIDE_EN.md) · [Engineering cases](docs/EVIDENCE_EN.md) · [Current releases and CI](docs/STATUS_EN.md)

## Graphics & media

### [ZeTer Photo Editor](https://github.com/zeter1/ZeTer-Photo-Editor)

Edit images, text, layers and masks in the browser. Open index.html or start.bat locally; Python and Node.js are not needed for normal use. Save editable projects separately.

**Technologies:** JavaScript · Canvas · ICC · PSD/PSB

**What to inspect:** Document model, Canvas 2D compositing, layers and masks, PSD/PSB, 16/32-bit buffers, ICC/CMYK, Undo/Redo and state persistence.

[Technical material](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/docs/architecture/BOUNDARIES.md)

### [Zeter Video Editor](https://github.com/zeter1/zeter-video-editor)

Multitrack Windows editing with Rust/Tauri/React/FFmpeg. In development: check build availability and PROJECT_STATUS; source code is not an installer.

**Technologies:** Rust · Tauri · React · TypeScript · FFmpeg

**What to inspect:** Rust/Tauri and React boundaries, editing timeline, A/V synchronization, FFmpeg, WebView2 testing.

[Technical material](https://github.com/zeter1/zeter-video-editor/blob/9d171a064f17e1e8750d7b7fbc78c777ac1db49e/PROJECT_STATUS.md)

### [ZeTer Screen Recorder](https://github.com/zeter1/zeter-screen-recorder)

Screen/audio capture, screenshots and recording management. Windows x64; NVENC requires a compatible NVIDIA GPU and driver; use CPU otherwise. Test audio before recording.

**Technologies:** Python · FFmpeg · WinAPI · NVENC

**What to inspect:** Capture and encoder selection, FFmpeg process lifecycle, capture recovery and safe publication.

[Technical material](https://github.com/zeter1/zeter-screen-recorder/blob/7371ca3f011ade4e8bdbb5afc638fd7358b66da5/Docs/architecture_contract.json)

### [ZeTer Video Downloader](https://github.com/zeter1/ZeTer-Video-Downloader)

Video/audio download queue, quality, subtitles when available and network strategies. Requires source access and permission to download.

**Technologies:** Python · yt-dlp · FFmpeg

**What to inspect:** Job queue, network strategies, yt-dlp and FFmpeg calls, history persistence and diagnostics.

### [ZeTer Media Converter](https://github.com/zeter1/ZeTer-Media-Converter)

Windows 10/11 x64; video to MP3 and merge into MP4 using FFmpeg. Check free disk space and write permissions.

**Technologies:** Python · Tkinter · FFmpeg

**What to inspect:** FFmpeg/FFprobe, processing lifecycle, integrity checks and output diagnostics.

[Technical material](https://github.com/zeter1/ZeTer-Media-Converter/blob/4a9f9af710dd70c3bd05ca47688e616ac35f6da5/docs/ARCHITECTURE.md)

### [ZeTer Audio Sync](https://github.com/zeter1/ZeTer-Audio-Sync)

A Windows application for automatic synchronization of video with separately recorded audio. Detects audio matches and offsets, replaces camera audio with external recordings, and falls back to camera audio during gaps.

A separate mode organizes copies of matching videos and recordings into folders while preserving originals. Includes batch processing, an audio timeline and local state storage.

[README](https://github.com/zeter1/ZeTer-Audio-Sync/blob/main/README_EN.md) · [Releases](https://github.com/zeter1/ZeTer-Audio-Sync/releases)

## AI & speech

### [ZeTer Video Translator](https://github.com/zeter1/ZeTer-Video-Translator)

Local Whisper/TinyASR transcription → ZIP task export to external AI → import and review → dubbing and/or subtitles. Russian dubbing; other target languages for subtitles. TinyASR supports EN/RU/UK. External AI access is not included in the EXE.

**Technologies:** Python · Whisper · TinyASR · TTS · FFmpeg

**What to inspect:** Transcription orchestration, task splitting, segment identifiers and import validation, Pause Sync, subtitles, job recovery and output publication.

[Technical material](https://github.com/zeter1/ZeTer-Video-Translator/blob/fdcc0461ada5574478ded9e76d1d588976b16f3b/docs/ARCHITECTURE.md)

### [ZeTer VoiceFlow](https://github.com/zeter1/ZeTer-VoiceFlow)

Dictation, editing and insertion in Windows applications. Check microphone, models and target window; requirements depend on the model.

**Technologies:** Python · Whisper · GigaAM · WebView2 · Windows API

**What to inspect:** Audio → ASR → text pipeline, desktop insertion boundary, CPU/CUDA selection and side-effect validation.

[Technical material](https://github.com/zeter1/ZeTer-VoiceFlow/blob/b6c11cf7971ccd3d04dc8a979c0854513870e766/docs/DELIVERY_PORTS.md)

### [ZeTer Voice](https://github.com/zeter1/ZeTer-Voice)

Speech synthesis and MP3 export on Windows 10/11 x64. SAPI uses system voices; Silero operates locally after model installation.

**Technologies:** Python · Windows SAPI · FFmpeg

**What to inspect:** Engine and voice selection, speech lifecycle, MP3 export, settings and diagnostics.

## Productivity

### [ZeTer OS](https://github.com/zeter1/ZeTer-OS)

Workspace shell with windows and local data, not a Windows replacement. Desktop requires WebView2 Runtime; browser and desktop storage differ. Use export and backups.

**Technologies:** JavaScript · Python · pywebview

**What to inspect:** Shared browser shell and Python/WebView2 boundary, state management, export and recovery.

[Technical material](https://github.com/zeter1/ZeTer-OS/blob/761e3d29c8778b7d4f2659ff11a6bc03a63baff6/docs/ARCHITECTURE.md)

### [BizPilot](https://github.com/zeter1/BizPilot)

Small-business CRM and finance; data stays in the current browser. No server synchronization; export a ZIP from Your Data before clearing browser storage.

**Technologies:** JavaScript · localStorage

**What to inspect:** Local state management, separation of financial calculations from UI, export and recovery.

[Technical material](https://github.com/zeter1/BizPilot/blob/dbf46945bf313306fa56762b22a85bddfc5e007e/js/cashflow.js)

### [Vacancy Parser Pro](https://github.com/zeter1/Vacancy-Parser-Pro)

Job search, filtering, deduplication, statistics and Excel export. Source availability depends on the network and sites.

**Technologies:** Python · Tkinter · Excel

**What to inspect:** Source separation, filtering, deduplication, GUI, Excel export and diagnostics.

## System tools

### [BSOD Investigator](https://github.com/zeter1/BSOD-Investigator)

Analyze Windows dumps, events and drivers with confidence estimates. Windows 10/11; follow debugging-tool instructions. A hypothesis is not a proven cause.

**Technologies:** Python · WinDbg/CDB · Event Log

**What to inspect:** Diagnostic evidence model, dump and event analysis, confidence estimation and incident history.

[Technical material](https://github.com/zeter1/BSOD-Investigator/blob/1f9f13d863bbac9d0f2185889ea35795c675b247/docs/ARCHITECTURE.md)

### [Windows PC Locker](https://github.com/zeter1/Windows-PC-Locker)

Lock Windows and prevent sleep. Check power settings and build status: a pre-release is not a stable release.

**Technologies:** Python · WinAPI · WTS

**What to inspect:** WinAPI/WTS, power state, lock lifecycle and safe self-test.

## 3D & simulation

### [CYBER RACE](https://github.com/zeter1/CYBER-RACE)

3D racing and car combat; WebGL, JavaScript, keyboard, gamepad or touch controls. Reduce graphics quality if frame rate is low.

**Technologies:** JavaScript · Three.js · WebGL

**What to inspect:** Deterministic scenarios, opponent AI, ballistics, replay, lap ghost and graphics quality.

[Technical material](https://github.com/zeter1/CYBER-RACE/blob/3cd24e2e11ac1cb344e6b6bf4e411e0a30b11b8a/docs/ARCHITECTURE.md)

### [ZAP ZONE](https://github.com/zeter1/ZAP-ZONE)

5v5 browser shooter with bots. Desktop browser, keyboard, mouse, WebGL and internet for the CDN.

**Technologies:** JavaScript · Three.js · WebGL

**What to inspect:** Engine, weapon and combat boundaries, tactical AI, WebGL and smoke tests.

### [Forest Hunter](https://github.com/zeter1/ForestHunter)

Hunting, contracts, trade, progression and 3D exploration. Requires a compatible WebGL browser; controls in README.

**Technologies:** JavaScript · Three.js · WebGL

**What to inspect:** Game state, boar AI, combat and economy boundaries; separate scenario and performance verification.

## Example workflows

- Video Downloader → Video Translator → Media Converter: manually transfer permitted media.
- Photo Editor → Screen Recorder → editing: prepare graphics and demonstrations; check Video Editor availability separately.
- VoiceFlow → BizPilot or ZeTer OS: dictation and work organization without automatic synchronization.

**[Русский](USER_GUIDE.md) · English**

[Profile](README_EN.md) · [Applications and guides](USER_GUIDE_EN.md) · [Technical portfolio](REVIEW_GUIDE_EN.md) · [Support](SUPPORT_EN.md) · [Security](SECURITY_EN.md) · [History](CHANGELOG.md)

# ZeTer applications and user guides

Choose a product and open its official guide, demo or download. Detailed requirements and instructions belong to each repository. Versions and checks are refreshed in a separate report.

[Installation and updates](#installation-and-updates) · [Support](SUPPORT_EN.md) · [Security and data](SECURITY_EN.md) · [Current releases and CI](docs/STATUS_EN.md)

## Graphics & media

### ZeTer Photo Editor

**Purpose:** Layered image editor with masks and color management.

Edit images, text, layers and masks in the browser. Open index.html or start.bat locally; Python and Node.js are not needed for normal use. Save editable projects separately.

[Open in browser](https://dkoles.com/servisi/PhotoEditor/index.html) · [Source ZIP](https://github.com/zeter1/ZeTer-Photo-Editor/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/ZeTer-Photo-Editor#readme) · [What's new](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/CHANGELOG.md)

### Zeter Video Editor

**Purpose:** Multitrack video editor for Windows; see the repository for development status and features.

Multitrack Windows editing with Rust/Tauri/React/FFmpeg. In development: check build availability and PROJECT_STATUS; source code is not an installer.

[Builds and releases](https://github.com/zeter1/zeter-video-editor/releases) · [Guide and requirements](https://github.com/zeter1/zeter-video-editor#readme) · [What's new](https://github.com/zeter1/zeter-video-editor/blob/main/CHANGELOG.md)

### ZeTer Screen Recorder

**Purpose:** Screen and audio recording, screenshots and capture recovery.

Screen/audio capture, screenshots and recording management. Windows x64; NVENC requires a compatible NVIDIA GPU and driver; use CPU otherwise. Test audio before recording.

[Builds and releases](https://github.com/zeter1/zeter-screen-recorder/releases) · [Guide and requirements](https://github.com/zeter1/zeter-screen-recorder#readme) · [What's new](https://github.com/zeter1/zeter-screen-recorder/blob/main/CHANGELOG.md)

### ZeTer Video Downloader

**Purpose:** Queued video and audio downloads and processing.

Video/audio download queue, quality, subtitles when available and network strategies. Requires source access and permission to download.

[Builds and releases](https://github.com/zeter1/ZeTer-Video-Downloader/releases) · [Guide and requirements](https://github.com/zeter1/ZeTer-Video-Downloader#readme) · [What's new](https://github.com/zeter1/ZeTer-Video-Downloader/blob/main/CHANGELOG.md)

### ZeTer Media Converter

**Purpose:** Media conversion, merging and output verification.

Windows 10/11 x64; video to MP3 and merge into MP4 using FFmpeg. Check free disk space and write permissions.

[Builds and releases](https://github.com/zeter1/ZeTer-Media-Converter/releases) · [Guide and requirements](https://github.com/zeter1/ZeTer-Media-Converter#readme) · [What's new](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/CHANGELOG.md)

## AI & speech

### ZeTer Video Translator

**Purpose:** Speech recognition, translation, video dubbing and subtitles with Pause Sync.

Local Whisper/TinyASR transcription → ZIP task export to external AI → import and review → dubbing and/or subtitles. Russian dubbing; other target languages for subtitles. TinyASR supports EN/RU/UK. External AI access is not included in the EXE.

[Builds and releases](https://github.com/zeter1/ZeTer-Video-Translator/releases) · [Guide and requirements](https://github.com/zeter1/ZeTer-Video-Translator#readme) · [What's new](https://github.com/zeter1/ZeTer-Video-Translator/blob/main/CHANGELOG.md)

### ZeTer VoiceFlow

**Purpose:** Local dictation and text insertion into the active Windows field.

Dictation, editing and insertion in Windows applications. Check microphone, models and target window; requirements depend on the model.

[Builds and releases](https://github.com/zeter1/ZeTer-VoiceFlow/releases) · [Guide and requirements](https://github.com/zeter1/ZeTer-VoiceFlow#readme) · [What's new](https://github.com/zeter1/ZeTer-VoiceFlow/blob/main/CHANGELOG.md)

### ZeTer Voice

**Purpose:** Text-to-speech and MP3 export on Windows.

Speech synthesis and MP3 export on Windows 10/11 x64. SAPI uses system voices; Silero operates locally after model installation.

[Builds and releases](https://github.com/zeter1/ZeTer-Voice/releases) · [Guide and requirements](https://github.com/zeter1/ZeTer-Voice#readme) · [What's new](https://github.com/zeter1/ZeTer-Voice/blob/main/CHANGELOG.md)

## Productivity

### ZeTer OS

**Purpose:** Local-first workspace with windows, tasks and files.

Workspace shell with windows and local data, not a Windows replacement. Desktop requires WebView2 Runtime; browser and desktop storage differ. Use export and backups.

[Open in browser](https://dkoles.com/zeteros/index.html) · [Builds and releases](https://github.com/zeter1/ZeTer-OS/releases) · [Source ZIP](https://github.com/zeter1/ZeTer-OS/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/ZeTer-OS#readme) · [What's new](https://github.com/zeter1/ZeTer-OS/blob/main/CHANGELOG.md)

### BizPilot

**Purpose:** Local-first CRM, orders, invoices and cash-flow forecasting.

Small-business CRM and finance; data stays in the current browser. No server synchronization; export a ZIP from Your Data before clearing browser storage.

[Open in browser](https://dkoles.com/portfolio/bizpilot/index.html) · [Source ZIP](https://github.com/zeter1/BizPilot/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/BizPilot#readme) · [What's new](https://github.com/zeter1/BizPilot/blob/main/CHANGELOG.md)

### Vacancy Parser Pro

**Purpose:** Job aggregation, filtering, deduplication and export.

Job search, filtering, deduplication, statistics and Excel export. Source availability depends on the network and sites.

[Builds and releases](https://github.com/zeter1/Vacancy-Parser-Pro/releases) · [Guide and requirements](https://github.com/zeter1/Vacancy-Parser-Pro#readme) · [What's new](https://github.com/zeter1/Vacancy-Parser-Pro/blob/main/CHANGELOG.md)

## System tools

### BSOD Investigator

**Purpose:** Windows crash investigation with confidence-rated diagnostic hypotheses.

Analyze Windows dumps, events and drivers with confidence estimates. Windows 10/11; follow debugging-tool instructions. A hypothesis is not a proven cause.

[Builds and releases](https://github.com/zeter1/BSOD-Investigator/releases) · [Guide and requirements](https://github.com/zeter1/BSOD-Investigator#readme) · [What's new](https://github.com/zeter1/BSOD-Investigator/blob/main/CHANGELOG.md)

### Windows PC Locker

**Purpose:** Windows session locking and sleep prevention during background work.

Lock Windows and prevent sleep. Check power settings and build status: a pre-release is not a stable release.

[Builds and releases](https://github.com/zeter1/Windows-PC-Locker/releases) · [Guide and requirements](https://github.com/zeter1/Windows-PC-Locker#readme) · [What's new](https://github.com/zeter1/Windows-PC-Locker/blob/main/CHANGELOG.md)

## 3D & simulation

### CYBER RACE

**Purpose:** 3D racing, car combat, AI opponents and replay.

3D racing and car combat; WebGL, JavaScript, keyboard, gamepad or touch controls. Reduce graphics quality if frame rate is low.

[Play in browser](https://dkoles.com/Games/cyber-race/index.html) · [Source ZIP](https://github.com/zeter1/CYBER-RACE/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/CYBER-RACE#readme) · [What's new](https://github.com/zeter1/CYBER-RACE/blob/main/CHANGELOG.md)

### ZAP ZONE

**Purpose:** Browser-based team 3D FPS with AI bots.

5v5 browser shooter with bots. Desktop browser, keyboard, mouse, WebGL and internet for the CDN.

[Play in browser](https://dkoles.com/Games/ZAP_ZONE/index.html) · [Source ZIP](https://github.com/zeter1/ZAP-ZONE/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/ZAP-ZONE#readme) · [What's new](https://github.com/zeter1/ZAP-ZONE/blob/main/CHANGELOG.md)

### Forest Hunter

**Purpose:** 3D game with contracts, progression and a boss.

Hunting, contracts, trade, progression and 3D exploration. Requires a compatible WebGL browser; controls in README.

[Play in browser](https://dkoles.com/Games/ForestHunter/index.html) · [Source ZIP](https://github.com/zeter1/ForestHunter/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/ForestHunter#readme) · [What's new](https://github.com/zeter1/ForestHunter/blob/main/CHANGELOG.md)

## Installation and updates

### Windows

1. Open the project's Releases page. Choose a stable release if available; pre-releases may be unstable. Do not download random executables if no build is available.
2. Read requirements and release notes. Under Assets download the Windows package, not Source code. Extract the entire ZIP into a writable folder.
3. Verify any published SHA-256: `Get-FileHash -Algorithm SHA256 "path-to-file"`. Do not disable Windows protections.
4. Launch as described in README; install required models or components as documented.
5. Back up files and settings before updating; close the program. A separate EXE folder does not guarantee separate data. Test the new version on a sample task.

### Browser

Open the online version or extract the source ZIP. Local startup may use index.html or an HTTP server. Back up data before clearing site storage. Online and local state may be separate.

## Frequently asked questions

**Why is there no stable build?** The project may be browser-based, in development or pre-release only. Check Releases.

**Is internet required?** Model downloads, external AI, CDN and remote sources may require connectivity even when processing is local.

**Where are changes listed?** Consult each project's CHANGELOG. [Portfolio history](CHANGELOG.md) describes profile changes only.

**What if the program fails?** The [support center](SUPPORT_EN.md) helps prepare diagnostics.

**Can I use programs together?** For example, download permitted media, translate and process it. This is a manual workflow, not automatic integration.

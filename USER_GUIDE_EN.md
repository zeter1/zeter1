**[Русский](USER_GUIDE.md) · English**

[Profile](README_EN.md) · [Applications and guides](USER_GUIDE_EN.md) · [Technical portfolio](REVIEW_GUIDE_EN.md) · [Support](SUPPORT_EN.md) · [Security](SECURITY_EN.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/guide-en-dark.svg">
  <img src="assets/docs/guide-en-light.svg" alt="Projects & guides" width="640">
</picture>

# ZeTer project catalog and user guides

**On this page:** [Find a project by task](#find-a-project-by-task) · [Graphics & media](#graphics--media) · [AI & speech](#ai--speech) · [Productivity](#productivity) · [System tools](#system-tools) · [3D & simulation](#3d--simulation) · [Practical workflows](#practical-workflows) · [Installation and updates](#installation-and-updates) · [Frequently asked questions](#frequently-asked-questions)


Choose a product and open its official guide, demo or download. Detailed requirements and instructions belong to each repository. Versions and checks are refreshed in a separate report.

[Installation and updates](#installation-and-updates) · [Support](SUPPORT_EN.md) · [Security and data](SECURITY_EN.md) · [Current releases and CI](docs/STATUS_EN.md)

## Find a project by task

Choose an action to jump to the project description below.

- [Edit photos and graphics](#zeter-photo-editor) - ZeTer Photo Editor
- [Edit video](#zeter-video-editor) - Zeter Video Editor
- [Record screen and audio](#zeter-screen-recorder) - ZeTer Screen Recorder
- [Translate video and create subtitles](#zeter-video-translator) - ZeTer Video Translator
- [Organize a workspace](#zeter-os) - ZeTer OS
- [Play 3D racing](#cyber-race) - CYBER RACE
- [Dictate and edit text](#zeter-voiceflow) - ZeTer VoiceFlow
- [Investigate a Windows crash](#bsod-investigator) - BSOD Investigator
- [Manage customers and finances](#bizpilot) - BizPilot
- [Play a team shooter](#zap-zone) - ZAP ZONE
- [Explore a 3D world and hunt](#forest-hunter) - Forest Hunter
- [Convert text to speech](#zeter-voice) - ZeTer Voice
- [Download media](#zeter-video-downloader) - ZeTer Video Downloader
- [Convert and merge media](#zeter-media-converter) - ZeTer Media Converter
- [Synchronize video and audio](#zeter-audio-sync) - ZeTer Audio Sync
- [Configure PC lock and sleep](#windows-pc-locker) - Windows PC Locker
- [Find and filter jobs](#vacancy-parser-pro) - Vacancy Parser Pro

[Compatibility and system requirements](docs/COMPATIBILITY_EN.md) · [Diagnostics reference](docs/DIAGNOSTICS_EN.md)

## Graphics & media

### ZeTer Photo Editor

**Compatibility:** Modern browser, Canvas; normal use does not require Python/Node.js.

**Purpose:** A feature-rich browser-based image editor for photo editing, retouching, design and layered documents. It supports layers, masks, color correction, filters, effects, text and vector tools, PSD/PSB workflows and its own editable project format.

AI-assisted background and object removal, undo/redo history and recovery of unsaved documents complement the editing tools. Images are processed in the browser without requiring uploads to an external server for normal editing.

Edit images, text, layers and masks in the browser. Open index.html or start.bat locally; Python and Node.js are not needed for normal use. Save editable projects separately.

[Open in browser](https://dkoles.com/servisi/PhotoEditor/index.html) · [Source ZIP](https://github.com/zeter1/ZeTer-Photo-Editor/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/ZeTer-Photo-Editor#readme) · [What's new](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/CHANGELOG.md)

### Zeter Video Editor

**Compatibility:** Windows; WebView2 and development dependencies per project guide. Public stable build not confirmed.

**Purpose:** A multitrack video editor for Windows designed for YouTube, TikTok, Shorts, Reels and other content platforms.

The project combines conventional editing, audio tracks, transitions, text and color correction with local AI for automatic subtitles, silence removal and highlight detection. Hardware acceleration is part of the design. The project is undergoing post-MVP stabilization; a stable public release has not yet been confirmed.

Multitrack Windows editing with Rust/Tauri/React/FFmpeg. In development: check build availability and PROJECT_STATUS; source code is not an installer.

[Builds and releases](https://github.com/zeter1/zeter-video-editor/releases) · [Guide and requirements](https://github.com/zeter1/zeter-video-editor#readme) · [What's new](https://github.com/zeter1/zeter-video-editor/blob/main/CHANGELOG.md)

### ZeTer Screen Recorder

**Compatibility:** Windows x64; NVENC requires a compatible NVIDIA GPU and driver; CPU alternatives per README.

[<img src="https://raw.githubusercontent.com/zeter1/zeter-screen-recorder/7aca3ea8f770fa9519c7e4d8f121e1c95a222cc8/Docs/screenshots/01-screen-recording.png" alt="ZeTer Screen Recorder - repository screenshot" width="640">](https://raw.githubusercontent.com/zeter1/zeter-screen-recorder/7aca3ea8f770fa9519c7e4d8f121e1c95a222cc8/Docs/screenshots/01-screen-recording.png)

Screenshot is pinned to a source revision; the current release may look different.

**Purpose:** A versatile screen recording and screenshot application for tutorials, learning materials and software demonstrations.

Record selected regions or monitors, microphone and system audio, with NVIDIA hardware acceleration, hotkeys, cursor highlighting and on-screen annotations. Built-in tools let users trim recordings, create GIF animations and manage saved media without separate editing software.

Screen/audio capture, screenshots and recording management. Windows x64; NVENC requires a compatible NVIDIA GPU and driver; use CPU otherwise. Test audio before recording.

[Builds and releases](https://github.com/zeter1/zeter-screen-recorder/releases) · [Guide and requirements](https://github.com/zeter1/zeter-screen-recorder#readme) · [What's new](https://github.com/zeter1/zeter-screen-recorder/blob/main/CHANGELOG.md)

### ZeTer Video Downloader

**Compatibility:** Windows x64; connectivity and source access. Bundled tools documented in SUPPORT; source needs its own environment.

[<img src="https://raw.githubusercontent.com/zeter1/ZeTer-Video-Downloader/08abe74c73a0551b6a1a4079632fdc6d2cc385f7/docs/screenshots/download-queue.jpg" alt="ZeTer Video Downloader - repository screenshot" width="640">](https://raw.githubusercontent.com/zeter1/ZeTer-Video-Downloader/08abe74c73a0551b6a1a4079632fdc6d2cc385f7/docs/screenshots/download-queue.jpg)

Screenshot is pinned to a source revision; the current release may look different.

**Purpose:** An application for downloading and automatically processing video from YouTube, Vimeo and Dailymotion. Queue multiple videos, save MP4 files at up to Full HD and automatically extract MP3 audio.

Features include parallel downloads, video list import, available subtitles, audio merging, duplicate detection, retrying failed downloads and detailed diagnostics. Download availability depends on the source and network.

Video/audio download queue, quality, subtitles when available and network strategies. Requires source access and permission to download.

[Builds and releases](https://github.com/zeter1/ZeTer-Video-Downloader/releases) · [Guide and requirements](https://github.com/zeter1/ZeTer-Video-Downloader#readme) · [What's new](https://github.com/zeter1/ZeTer-Video-Downloader/blob/main/CHANGELOG.md)

### ZeTer Media Converter

**Compatibility:** Windows 10/11 x64; disk space for input/output and write access.

**Purpose:** A batch media conversion and merging application. Convert videos to MP3, assemble long audio courses, and combine multiple videos into MP4 files with configurable video and audio quality.

It supports automatic discovery of files in folders, processing queues, splitting long recordings into parts of up to ten hours, output verification and protection of previously saved results. Particularly useful for educational courses, lectures, webinars and large video collections.

Windows 10/11 x64; video to MP3 and merge into MP4 using FFmpeg. Check free disk space and write permissions.

[Builds and releases](https://github.com/zeter1/ZeTer-Media-Converter/releases) · [Guide and requirements](https://github.com/zeter1/ZeTer-Media-Converter#readme) · [What's new](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/CHANGELOG.md)

### ZeTer Audio Sync

Windows; write access and disk space for input/output. Source version: Python 3.13, NumPy, PySide6 Essentials, FFmpeg and FFprobe.

Choose a mode and folders, find matches or organize recordings. Check the timeline and output.

[README](https://github.com/zeter1/ZeTer-Audio-Sync/blob/main/README_EN.md) · [Releases](https://github.com/zeter1/ZeTer-Audio-Sync/releases)

## AI & speech

### ZeTer Video Translator

**Compatibility:** Windows; ASR model, memory and storage for models/media; voice only for dubbing. External translation requires access to the selected service.

[<img src="https://raw.githubusercontent.com/zeter1/ZeTer-Video-Translator/2fdd9047ae3e60e020dc1797fa9403da8b03c582/docs/screenshots/home.png" alt="ZeTer Video Translator - repository screenshot" width="640">](https://raw.githubusercontent.com/zeter1/ZeTer-Video-Translator/2fdd9047ae3e60e020dc1797fa9403da8b03c582/docs/screenshots/home.png)

Screenshot is pinned to a source revision; the current release may look different.

**Purpose:** An AI-assisted application for translating foreign-language video, producing dubbed audio and creating subtitles.

It performs local speech recognition with Whisper or TinyASR, prepares tasks for manual translation in ChatGPT, Codex or Qwen, and imports and validates the returned translations. It supports Russian dubbing, subtitles in a selected language, multiple-video processing and Pause Sync alignment with the video. Designed for courses, lectures, interviews and technical demonstrations.

Local Whisper/TinyASR transcription → ZIP task export to external AI → import and review → dubbing and/or subtitles. Russian dubbing; other target languages for subtitles. TinyASR supports EN/RU/UK. External AI access is not included in the EXE.

[Builds and releases](https://github.com/zeter1/ZeTer-Video-Translator/releases) · [Guide and requirements](https://github.com/zeter1/ZeTer-Video-Translator#readme) · [What's new](https://github.com/zeter1/ZeTer-Video-Translator/blob/main/CHANGELOG.md)

### ZeTer VoiceFlow

**Compatibility:** Windows x64; microphone, installed model, CPU or compatible CUDA per README.

[<img src="https://raw.githubusercontent.com/zeter1/ZeTer-VoiceFlow/a5499365783744ced2f3302dc235b7c99341e380/docs/Screenshots/01-dictation.png" alt="ZeTer VoiceFlow - repository screenshot" width="640">](https://raw.githubusercontent.com/zeter1/ZeTer-VoiceFlow/a5499365783744ced2f3302dc235b7c99341e380/docs/Screenshots/01-dictation.png)

Screenshot is pinned to a source revision; the current release may look different.

**Purpose:** An intelligent voice input and text processing system for Windows that lets users replace typing with natural speech.

It supports local Whisper and GigaAM speech recognition, multiple text styles, voice commands, custom dictionaries, templates and text insertion into the active application. A built-in editor and optional local AI help prepare documents, messages, articles, coding tasks and prompts for AI agents.

Dictation, editing and insertion in Windows applications. Check microphone, models and target window; requirements depend on the model.

[Builds and releases](https://github.com/zeter1/ZeTer-VoiceFlow/releases) · [Guide and requirements](https://github.com/zeter1/ZeTer-VoiceFlow#readme) · [What's new](https://github.com/zeter1/ZeTer-VoiceFlow/blob/main/CHANGELOG.md)

### ZeTer Voice

**Compatibility:** Windows 10/11 x64; installed SAPI voice or Silero model, connectivity for model download.

[<img src="https://raw.githubusercontent.com/zeter1/ZeTer-Voice/26f955826b499b074c1df638e1fa7328a3571a16/docs/screenshots/zeter-voice-editor-20261123.jpg" alt="ZeTer Voice - repository screenshot" width="640">](https://raw.githubusercontent.com/zeter1/ZeTer-Voice/26f955826b499b074c1df638e1fa7328a3571a16/docs/screenshots/zeter-voice-editor-20261123.jpg)

Screenshot is pinned to a source revision; the current release may look different.

**Purpose:** A text-to-speech application for listening to written material and creating MP3 audio files.

It supports Windows system voices, local Silero neural voices and online Microsoft Edge TTS. Work with multiple texts in tabs, open text documents and capture selected text from other applications using hotkeys. Useful for listening to or narrating articles, books, notes, scripts and educational material.

Speech synthesis and MP3 export on Windows 10/11 x64. SAPI uses system voices; Silero operates locally after model installation.

[Builds and releases](https://github.com/zeter1/ZeTer-Voice/releases) · [Guide and requirements](https://github.com/zeter1/ZeTer-Voice#readme) · [What's new](https://github.com/zeter1/ZeTer-Voice/blob/main/CHANGELOG.md)

## Productivity

### ZeTer OS

**Compatibility:** Modern browser or Windows x64 with WebView2 Runtime.

**Purpose:** A digital workspace with an operating-system-style interface, bringing everyday productivity and information management tools together.

It includes desktops, windows, an application menu, file management, notes, tasks, a calendar and backup tools. It supports local data storage and interface personalization. Available in the browser and as a Windows application, it is not a replacement for the operating system itself.

Workspace shell with windows and local data, not a Windows replacement. Desktop requires WebView2 Runtime; browser and desktop storage differ. Use export and backups.

[Open in browser](https://dkoles.com/zeteros/index.html) · [Builds and releases](https://github.com/zeter1/ZeTer-OS/releases) · [Source ZIP](https://github.com/zeter1/ZeTer-OS/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/ZeTer-OS#readme) · [What's new](https://github.com/zeter1/ZeTer-OS/blob/main/CHANGELOG.md)

### BizPilot

**Compatibility:** Modern browser, JavaScript, localStorage, Blob.

**Purpose:** A browser-based workspace for managing a small business, independent work and customer relationships.

It combines CRM, orders, deals, sales, invoices, income and expenses, service catalogs and financial analytics. Cash-flow forecasting, a calendar, notes, reminders and backups are included. Data is stored locally in the browser without requiring a server. Designed for entrepreneurs, freelancers and independent professionals.

Small-business CRM and finance; data stays in the current browser. No server synchronization; export a ZIP from Your Data before clearing browser storage.

[Open in browser](https://dkoles.com/portfolio/bizpilot/index.html) · [Source ZIP](https://github.com/zeter1/BizPilot/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/BizPilot#readme) · [What's new](https://github.com/zeter1/BizPilot/blob/main/CHANGELOG.md)

### Vacancy Parser Pro

**Compatibility:** Windows; network and source availability, Python for source use per guide.

**Purpose:** An application for automated job discovery, aggregation and analysis across multiple online sources.

It provides filters for profession, location, salary, experience, work arrangement and publication date. It removes duplicates, displays source-level statistics, saves search profiles and exports results to Excel. It helps streamline job searches, organize employer listings and review the job market.

Job search, filtering, deduplication, statistics and Excel export. Source availability depends on the network and sites.

[Builds and releases](https://github.com/zeter1/Vacancy-Parser-Pro/releases) · [Guide and requirements](https://github.com/zeter1/Vacancy-Parser-Pro#readme) · [What's new](https://github.com/zeter1/Vacancy-Parser-Pro/blob/main/CHANGELOG.md)

## System tools

### BSOD Investigator

**Compatibility:** Windows 10/11; CDB/WinDbg per guide; access to diagnostic data.

**Purpose:** An engineering tool for investigating Windows crashes and possible causes of blue screens of death (BSOD).

It analyzes memory dumps via Microsoft CDB/WinDbg, system event logs, driver information and crash history. It combines diagnostic evidence, proposes possible causes and rates confidence in its hypotheses. Intended for system administrators, support specialists and users troubleshooting computers.

Analyze Windows dumps, events and drivers with confidence estimates. Windows 10/11; follow debugging-tool instructions. A hypothesis is not a proven cause.

[Builds and releases](https://github.com/zeter1/BSOD-Investigator/releases) · [Guide and requirements](https://github.com/zeter1/BSOD-Investigator#readme) · [What's new](https://github.com/zeter1/BSOD-Investigator/blob/main/CHANGELOG.md)

### Windows PC Locker

**Compatibility:** Windows; check builds and power settings. Source requires Python per README.

**Purpose:** A Windows utility for locking the computer while long-running background processes continue.

It can prevent automatic sleep during downloads, video processing, computations and other lengthy tasks. It includes a safety timer and power-management controls. It relies on standard Windows security mechanisms without replacing the system lock screen or storing user passwords.

Lock Windows and prevent sleep. Check power settings and build status: a pre-release is not a stable release.

[Builds and releases](https://github.com/zeter1/Windows-PC-Locker/releases) · [Guide and requirements](https://github.com/zeter1/Windows-PC-Locker#readme) · [What's new](https://github.com/zeter1/Windows-PC-Locker/blob/main/CHANGELOG.md)

## 3D & simulation

### CYBER RACE

**Compatibility:** JavaScript, WebGL; keyboard, gamepad or touch controls. HTTP launch recommended.

[<img src="https://raw.githubusercontent.com/zeter1/CYBER-RACE/a0665b5e3585b1cfa5a756eb3e5a07f40511c82b/docs/screenshots/01-nitro-overtake.jpg" alt="CYBER RACE - repository screenshot" width="640">](https://raw.githubusercontent.com/zeter1/CYBER-RACE/a0665b5e3585b1cfa5a756eb3e5a07f40511c82b/docs/screenshots/01-nitro-overtake.jpg)

Screenshot is pinned to a source revision; the current release may look different.

**Purpose:** A fast-paced browser-based 3D game combining racing, vehicular combat and vehicle progression.

Compete in races and championships against AI opponents using weapons, nitro boosts and pickups. Explore different tracks, a garage, multiple vehicle classes, engine, tire and armor upgrades, contracts and rewards. Keyboard, gamepad and touch controls are supported.

3D racing and car combat; WebGL, JavaScript, keyboard, gamepad or touch controls. Reduce graphics quality if frame rate is low.

[Play in browser](https://dkoles.com/Games/cyber-race/index.html) · [Source ZIP](https://github.com/zeter1/CYBER-RACE/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/CYBER-RACE#readme) · [What's new](https://github.com/zeter1/CYBER-RACE/blob/main/CHANGELOG.md)

### ZAP ZONE

**Compatibility:** Desktop browser, JavaScript, WebGL, keyboard and mouse; CDN connectivity.

[<img src="https://raw.githubusercontent.com/zeter1/ZAP-ZONE/34cec5c77934dc8dc27abdd3b50cbe63a7649c7b/docs/screenshots/01-rifle-firefight.jpg" alt="ZAP ZONE - repository screenshot" width="640">](https://raw.githubusercontent.com/zeter1/ZAP-ZONE/34cec5c77934dc8dc27abdd3b50cbe63a7649c7b/docs/screenshots/01-rifle-firefight.jpg)

Screenshot is pinned to a source revision; the current release may look different.

**Purpose:** A tactical browser-based 3D first-person shooter featuring 5v5 team battles with adaptive AI allies and opponents.

Gameplay combines zone capture, varied weapons, ballistics, teamwork and tactical decisions. AI characters use cover, suppression and flanking maneuvers and adapt to the player's actions. Single-player matches showcase complex game systems built with modern web technologies.

5v5 browser shooter with bots. Desktop browser, keyboard, mouse, WebGL and internet for the CDN.

[Play in browser](https://dkoles.com/Games/ZAP_ZONE/index.html) · [Source ZIP](https://github.com/zeter1/ZAP-ZONE/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/ZAP-ZONE#readme) · [What's new](https://github.com/zeter1/ZAP-ZONE/blob/main/CHANGELOG.md)

### Forest Hunter

**Compatibility:** Desktop browser with WebGL, keyboard and mouse; requirements and controls per README.

[<img src="https://raw.githubusercontent.com/zeter1/ForestHunter/87cc23d1bd4efd541499a8807843e8aa14a5c43d/docs/screenshots/camp-bizon.jpg" alt="Forest Hunter - repository screenshot" width="640">](https://raw.githubusercontent.com/zeter1/ForestHunter/87cc23d1bd4efd541499a8807843e8aa14a5c43d/docs/screenshots/camp-bizon.jpg)

Screenshot is pinned to a source revision; the current release may look different.

**Purpose:** An atmospheric browser-based 3D first-person game blending hunting, survival, forest exploration, tactical combat and character progression.

Explore the world, track enemies, complete contracts, collect trophies, trade with NPCs and acquire weapons and equipment. Features include an economy and reputation system, character upgrades, multiple AI enemy types, interactive buildings, traps and dynamic environmental effects. The ultimate goal is to defeat the Alpha Boar.

Hunting, contracts, trade, progression and 3D exploration. Requires a compatible WebGL browser; controls in README.

[Play in browser](https://dkoles.com/Games/ForestHunter/index.html) · [Source ZIP](https://github.com/zeter1/ForestHunter/archive/refs/heads/main.zip) · [Guide and requirements](https://github.com/zeter1/ForestHunter#readme) · [What's new](https://github.com/zeter1/ForestHunter/blob/main/CHANGELOG.md)

## Practical workflows

### Translate a foreign-language video course

1. Video Downloader - download permitted media.
2. Video Translator - transcribe, export a task to external AI, import translation and create subtitles or dubbing.
3. Media Converter - merge MP4 or create MP3 if needed.

### Create learning material

Photo Editor - graphics; Screen Recorder - capture; Voice - narration; Video Translator - translation and subtitles.

### Organize a workday

VoiceFlow - dictation; BizPilot - customers and finances; ZeTer OS - local workspace.

These are sequential workflows with manual transfer, not built-in integrations.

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

**Where are changes listed?** Consult each project's CHANGELOG.

**What if the program fails?** The [support center](SUPPORT_EN.md) helps prepare diagnostics.

**Can I use programs together?** For example, download permitted media, translate and process it. This is a manual workflow, not automatic integration.

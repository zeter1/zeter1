**Язык / Language:** [Русский](USER_GUIDE.md) · **English**

[Profile](README_EN.md) · **Applications** · [Technical review](REVIEW_GUIDE_EN.md) · [Support](SUPPORT_EN.md) · [Security](SECURITY_EN.md) · [Evidence](docs/EVIDENCE_EN.md)

# Choose, download, and get started

Choose your task below. Project names link to source and README instructions; **Builds** links lead to published Windows files. For a technical assessment, use the separate [code and verification review route](REVIEW_GUIDE_EN.md).

Jump to: [browser applications and games](#browser-applications-and-games) · [Windows applications](#windows-applications) · [verify a downloaded file](#verifying-a-downloaded-file) · [safe updates](#safely-updating-a-windows-application) · [report a problem](#reporting-a-problem).

## Browser applications and games

| Project | Purpose | Getting started |
|---|---|---|
| [ZeTer Photo Editor](https://github.com/zeter1/ZeTer-Photo-Editor) | Image editing, layers, selections, drawing, and effects | [Download ZIP](https://github.com/zeter1/ZeTer-Photo-Editor/archive/refs/heads/main.zip) · [Instructions](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/README_EN.md#get-started). Extract it, open `start.bat` or `index.html`. Ordinary use does not require Python or Node.js. |
| [BizPilot](https://github.com/zeter1/BizPilot) | Small-business clients, tasks, deals, income, and expenses | [Launch online](https://dkoles.com/portfolio/bizpilot/index.html) · [Download ZIP](https://github.com/zeter1/BizPilot/archive/refs/heads/main.zip) · [Instructions](https://github.com/zeter1/BizPilot/blob/main/README_EN.md#get-started). Locally: extract it, open `index.html` in a modern browser. |
| [ZAP ZONE](https://github.com/zeter1/ZAP-ZONE) | Browser 3D shooter with bots | [Download ZIP](https://github.com/zeter1/ZAP-ZONE/archive/refs/heads/main.zip) · [Startup and controls](https://github.com/zeter1/ZAP-ZONE/blob/main/README_EN.md#get-started). Requires a modern desktop browser with WebGL; see its README for resource-loading requirements. |
| [CYBER RACE](https://github.com/zeter1/CYBER-RACE) | Armed-car racing game | [Play online](https://dkoles.com/Games/cyber-race/index.html) · [Download ZIP](https://github.com/zeter1/CYBER-RACE/archive/refs/heads/main.zip) · [Startup and controls](https://github.com/zeter1/CYBER-RACE/blob/main/README_EN.md#get-started). For a local copy, an HTTP server is recommended; the command is documented in its README. |
| [Forest Hunter](https://github.com/zeter1/ForestHunter) | 3D hunting and survival game | [Play online](https://dkoles.com/Games/ForestHunter/index.html) · [Download ZIP](https://github.com/zeter1/ForestHunter/archive/refs/heads/main.zip) · [Startup and controls](https://github.com/zeter1/ForestHunter/blob/main/README_EN.md#get-started). A local HTTP server is recommended; the command is documented in its README. |

**Download a source ZIP:** open the repository → green **Code** button → **Download ZIP** → extract the entire folder. The image editor and BizPilot do not require an npm build for ordinary use. Game WebGL and network-library requirements are documented in their own READMEs.

BizPilot stores its workspace in the browser. Export a ZIP backup from its data section before clearing browser storage or changing browsers. The online version and a local copy do not synchronize: use ZIP export and import to transfer data. Save image-editor projects to files; emergency autosave does not replace your own copy.

## Windows applications

Release status varies by project: builds may be regular releases or marked **Pre-release**. Check the builds page for the current version and release status. Each application's README owns its prerequisites and known limitations.

| Task | Application and instructions | Download |
|---|---|---|
| Record the screen and audio, take screenshots | [ZeTer Screen Recorder](https://github.com/zeter1/zeter-screen-recorder/blob/main/README_EN.md#download-and-run-on-windows) | [Builds](https://github.com/zeter1/zeter-screen-recorder/releases) |
| Dictate text into Windows applications | [ZeTer VoiceFlow](https://github.com/zeter1/ZeTer-VoiceFlow/blob/main/README_EN.md#download-and-run-on-windows) | [Builds](https://github.com/zeter1/ZeTer-VoiceFlow/releases) |
| Translate and voice over videos | [ZeTer Video Translator](https://github.com/zeter1/ZeTer-Video-Translator/blob/main/README_EN.md#download-and-run-on-windows) | [Builds](https://github.com/zeter1/ZeTer-Video-Translator/releases) |
| Download videos or extract MP3 audio | [ZeTer Video Downloader](https://github.com/zeter1/ZeTer-Video-Downloader/blob/main/README_EN.md#quick-start) | [Builds](https://github.com/zeter1/ZeTer-Video-Downloader/releases) |
| Convert video lessons to MP3 and merge video courses | [ZeTer Media Converter](https://github.com/zeter1/ZeTer-Media-Converter) | [All builds](https://github.com/zeter1/ZeTer-Media-Converter/releases) |
| Convert text to speech and MP3 | [ZeTer Voice](https://github.com/zeter1/ZeTer-Voice/blob/main/README_EN.md#download-and-run-on-windows) | [Builds](https://github.com/zeter1/ZeTer-Voice/releases) |
| Find vacancies, deduplicate, and export to Excel | [Vacancy Parser Pro](https://github.com/zeter1/Vacancy-Parser-Pro/blob/main/README_EN.md#download-and-run-on-windows) | [Builds](https://github.com/zeter1/Vacancy-Parser-Pro/releases) |
| Investigate Windows blue-screen causes | [BSOD Investigator](https://github.com/zeter1/BSOD-Investigator/blob/main/README_EN.md#download-and-run-on-windows) | [Builds](https://github.com/zeter1/BSOD-Investigator/releases) |
| Lock a Windows session and control sleep prevention | [Windows PC Locker](https://github.com/zeter1/Windows-PC-Locker/blob/main/README_EN.md#download-and-run-on-windows) | [Builds](https://github.com/zeter1/Windows-PC-Locker/releases) |
| Organize notes, tasks, and a local workspace | [ZeTer OS](https://github.com/zeter1/ZeTer-OS/blob/main/README_EN.md#download-and-run-on-windows) | [Launch online](https://dkoles.com/zeteros/index.html) · [Builds](https://github.com/zeter1/ZeTer-OS/releases) |

**ZeTer Media Converter:** Windows 10/11 x64 standalone EXE with Python, FFmpeg, and FFprobe bundled. It is not Authenticode-signed. Download from the [official builds page](https://github.com/zeter1/ZeTer-Media-Converter/releases) and verify its SHA-256 checksum.

### Downloading a ready-made application

1. Follow its **Builds** link and read the release notes.
2. Under **Assets**, select the application `.exe` or Windows-build `.zip`. **Source code** is not a ready-made application.
3. Extract the entire archive and keep accompanying files beside the executable. Follow the application's README.
4. If a SHA-256 checksum file is published, use it to verify download integrity.

A ready-made build may differ from the current source revision. FFmpeg, speech models, Windows voices, GPU drivers, and external-service requirements depend on the application. An `.exe` alone does not establish that every component is bundled. Source startup is documented separately in each project's README.

### Verifying a downloaded file

ZeTer Screen Recorder provides an EXE and a checksum file, so it can be used as an example:

1. Download `Screen-Recorder-Pro.exe` and `Screen-Recorder-Pro.sha256.txt` from **the same release** in [Releases](https://github.com/zeter1/zeter-screen-recorder/releases).
2. Open PowerShell in the folder containing these files and run:

```powershell
Get-FileHash -LiteralPath '.\Screen-Recorder-Pro.exe' -Algorithm SHA256
```

3. Compare **Hash** with the SHA-256 value in the downloaded `.sha256.txt`: all 64 characters must match, ignoring letter case. If they differ, do not run the file; download it again from the same release.

The command reads the file without launching the application. A match confirms agreement with the published checksum; it does not replace checking the download source or a digital signature. For another application, use its filename and checksum from the same release.

## Safely updating a Windows application

1. Read the new release notes and the application's README for changes, requirements, and data-migration instructions.
2. Finish current operations, save the result, and back up important data using the application's own tools. Fully close the application before copying files.
3. Keep the previous build. If the README supports running from an extracted folder, extract the new version into a separate folder; for an installer, follow the project's instructions.
4. Verify the checksum if provided, then try the new version with a copy or a small test file. Check opening, the main operation, and saving the result.
5. Transfer working data only as described in the README. If the new version does not suit your needs, close it and return to the previous build with the data backup made before updating.

A separate application folder does not guarantee separate storage: versions may share settings or a database. The project's documentation must establish whether data from the new version is compatible with the old one. If migration instructions are missing, [ask the developer](SUPPORT_EN.md) before opening your only copy of important data.

## Video editor under development

[Zeter Video Editor](https://github.com/zeter1/zeter-video-editor) is a Windows video editor built with Tauri, React, TypeScript, Rust, and FFmpeg, with multi-track editing and local projects. There is no ready-made public build in GitHub Releases yet. Start with its [README](https://github.com/zeter1/zeter-video-editor#readme) and [current status](https://github.com/zeter1/zeter-video-editor/blob/main/PROJECT_STATUS.md); developer instructions describe source startup.

## Reporting a problem

Open **Issues** in the relevant project. Include the version, Windows or browser details, steps, expected result, and actual result. Provide a small example without personal files or secrets; see the [bug-report guide](SUPPORT_EN.md).

**Potential security vulnerability:** if an issue could expose data, grant unauthorized access, or cause dangerous code execution, do not post exploit details in a public issue. Follow the [private security reporting guide](SECURITY_EN.md); any repository-specific policy takes precedence.

Contact:

- [https://t.me/zeter1](https://t.me/zeter1)
- [zeter11@gmail.com](mailto:zeter11@gmail.com)
- [https://www.facebook.com/zeter1](https://www.facebook.com/zeter1)
- [https://vk.ru/zeter1](https://vk.ru/zeter1)
- [https://www.instagram.com/zeter1992/](https://www.instagram.com/zeter1992/)
- [https://tenchat.ru/zeter](https://tenchat.ru/zeter)
- [https://x.com/zeter1](https://x.com/zeter1)
- [https://www.threads.com/@zeter1992](https://www.threads.com/@zeter1992)
- [https://ok.ru/zeter1](https://ok.ru/zeter1)
- [https://t.me/zeterchat](https://t.me/zeterchat) — Telegram group: about me, projects and chat

Technical detail: [project map](PROJECTS_EN.md) · [engineering approach](ENGINEERING_EN.md).

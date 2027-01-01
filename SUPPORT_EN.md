**[Русский](SUPPORT.md) · English**

[Profile](README_EN.md) · [Applications and guides](USER_GUIDE_EN.md) · [Technical portfolio](REVIEW_GUIDE_EN.md) · [Support](SUPPORT_EN.md) · [Security](SECURITY_EN.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/support-en-dark.svg">
  <img src="assets/docs/support-en-light.svg" alt="Support center" width="640">
</picture>

# ZeTer support center

**On this page:** [Troubleshoot step by step](#troubleshoot-step-by-step) · [Before opening an issue](#before-opening-an-issue) · [Copyable template](#copyable-template) · [How to suggest a feature](#how-to-suggest-a-feature) · [A useful bug report](#a-useful-bug-report) · [What should not be published](#what-should-not-be-published) · [Project-specific diagnostics](#project-specific-diagnostics) · [Security reports](#security-reports) · [Contribute improvements](#contribute-improvements)


[Diagnostics and log reference for all 16 projects](docs/DIAGNOSTICS_EN.md) · [Compatibility](docs/COMPATIBILITY_EN.md) · [Security](SECURITY_EN.md)

Choose a symptom, preserve working data and locate the relevant project. Exact log paths and recovery procedures depend on the build.


## Troubleshoot step by step

**Cannot download:** check Releases, release type, Assets and connectivity. Avoid unknown copies.

**Cannot start:** check requirements, extract the full archive, verify components and free space. Do not disable Windows protections.

**Freeze or error:** preserve sources and working data. Record stage, time, version, settings and recent log lines. Reproduce on a small safe sample.

**Updating:** back up first and follow the [guide](USER_GUIDE_EN.md).

**Logs:** locate the folder or in-app log feature documented in README. Send only the relevant diagnostic session; redact personal paths, tokens and file contents. Review archives before sharing.

**Choose the project for your report:**

- [ZeTer Photo Editor - Issues](https://github.com/zeter1/ZeTer-Photo-Editor/issues)
- [Zeter Video Editor - Issues](https://github.com/zeter1/zeter-video-editor/issues)
- [ZeTer Screen Recorder - Issues](https://github.com/zeter1/zeter-screen-recorder/issues)
- [ZeTer Video Translator - Issues](https://github.com/zeter1/ZeTer-Video-Translator/issues)
- [ZeTer OS - Issues](https://github.com/zeter1/ZeTer-OS/issues)
- [CYBER RACE - Issues](https://github.com/zeter1/CYBER-RACE/issues)
- [ZeTer VoiceFlow - Issues](https://github.com/zeter1/ZeTer-VoiceFlow/issues)
- [BSOD Investigator - Issues](https://github.com/zeter1/BSOD-Investigator/issues)
- [BizPilot - Issues](https://github.com/zeter1/BizPilot/issues)
- [ZAP ZONE - Issues](https://github.com/zeter1/ZAP-ZONE/issues)
- [Forest Hunter - Issues](https://github.com/zeter1/ForestHunter/issues)
- [ZeTer Voice - Issues](https://github.com/zeter1/ZeTer-Voice/issues)
- [ZeTer Video Downloader - Issues](https://github.com/zeter1/ZeTer-Video-Downloader/issues)
- [ZeTer Media Converter - Issues](https://github.com/zeter1/ZeTer-Media-Converter/issues)
- [Windows PC Locker - Issues](https://github.com/zeter1/Windows-PC-Locker/issues)
- [Vacancy Parser Pro - Issues](https://github.com/zeter1/Vacancy-Parser-Pro/issues)


Jump to: [bug-report template](#copyable-template) · [suggest a feature](#how-to-suggest-a-feature) · [project diagnostics](#project-specific-diagnostics) · [report a vulnerability](#security-reports).

Some of the main repositories use structured GitHub Issue Forms. Whether or not a form is available, the goal of a bug report is the same: provide enough context to reproduce the problem and distinguish an application bug from a browser, environment, external-tool, or data issue.

**Where to report:** find the application in the [user catalog](USER_GUIDE_EN.md), open its repository → **Issues** → **New issue**. Use the provided form if available; otherwise copy the template below. This routes the report to the correct project. To contact me without a public report:

- [zeter11@gmail.com](mailto:zeter11@gmail.com)
- [https://t.me/zeter1](https://t.me/zeter1)
- [https://www.facebook.com/zeter1](https://www.facebook.com/zeter1)
- [https://vk.ru/zeter1](https://vk.ru/zeter1)
- [https://www.instagram.com/zeter1992/](https://www.instagram.com/zeter1992/)
- [https://tenchat.ru/zeter](https://tenchat.ru/zeter)
- [https://x.com/zeter1](https://x.com/zeter1)
- [https://www.threads.com/@zeter1992](https://www.threads.com/@zeter1992)
- [https://ok.ru/zeter1](https://ok.ru/zeter1)
- [https://t.me/zeterchat](https://t.me/zeterchat) - Telegram group: about me, projects and chat

## Before opening an issue

1. Record the exact version or commit, startup method, and error message. Preserve important data first; do not update the application or clear settings just to submit a report.
2. Read the README and search the project's **Issues**, including closed reports, for the exact error message or feature name. If you find the same problem, add your version and scenario to the existing report.
3. If the application creates diagnostic files, preserve the latest failing session before repeated runs or cleanup.
4. Remove personal information, secrets, and any data that should not be public from logs and attachments.

## Copyable template

Fill in the fields you know; say when something is unknown. For a long operation, include the stage and approximate failure time. Attach a screenshot or small log excerpt only after checking for personal data.

```text
Application and version / commit:
Startup method: ready-made build / source / browser
Windows or browser and its version:
Steps to reproduce:
1.
2.
Expected result:
Actual result and exact error message:
Frequency: always / sometimes / once
Settings, stage, and failure time (if relevant):
Minimal example or safe diagnostic excerpt:
```

## How to suggest a feature

Open the relevant project's **Issues**, check for a similar suggestion, and choose a feature-request form if one is available. Describe the user's task and the outcome that would make the feature useful; an interface example can be attached separately.

```text
Application:
Task I want to accomplish:
How I do it now and what gets in the way:
Desired outcome:
Example without personal data:
```

If no matching issue exists, open a new one. Keep one bug or feature per issue so the details and outcome are easier to track. Issues are public; use the contacts above for private details.

## A useful bug report

A strong report usually includes:

- application version or revision;
- platform and environment: browser/version for Web projects, Windows version for desktop projects;
- exact reproduction steps;
- actual result;
- expected result;
- settings that affect the scenario;
- a small relevant diagnostic excerpt;
- whether the problem reproduces consistently.

Instead of:

> the application does not work

a more useful report would be:

> Windows 11 24H2, revision X. With NVENC and system audio selected, recording starts but FFmpeg exits after 8–10 seconds. CPU encoding works with the same settings. A relevant diagnostic-log excerpt is attached.

## What should not be published

Do not publish unless explicitly necessary and reviewed first:

- passwords;
- API keys;
- OAuth tokens;
- cookies;
- private URLs;
- real crash dumps without inspecting them first;
- personal documents, audio, or video;
- an entire application user-data directory;
- logs containing private conversations or dictated text.

## Project-specific diagnostics

### ZeTer Photo Editor

Include browser/version, launch mode (`file://` or HTTP), document/format type, image size, PSD/PSB bit depth/color mode when relevant, exact reproduction steps, and DevTools Console errors. For import/export bugs, a minimal reproducible file without private content is especially useful.

### BizPilot

Include browser, affected section, action sequence, and whether the issue involves `localStorage`, ZIP import/export, or demo mode. Preserve a backup before clearing browser storage if the data matters.

### ZAP ZONE

Include browser, GPU/WebGL environment, graphics/FPS settings, gameplay situation, and Console errors. For AI or weapon issues, include the exact weapon, player action, and the point where behavior diverges from expectations.

### CYBER RACE

Include browser, GPU/WebGL environment, quality mode, approximate FPS, race stage, and whether the issue involves AI, weapons, Web Audio, or WebGL context loss.

### Forest Hunter

Include browser, GPU/WebGL environment, graphics quality, weapon/perks/enemy type, and exact action sequence. For performance problems, approximate FPS and the number of active enemies/objects are useful.

### ZeTer Screen Recorder

Useful details include capture/encoding settings, audio devices, FFmpeg context, timing information, and GPU/monitor information.

### BSOD Investigator

A safe diagnostic summary, CDB/WinDbg version, and symbol-related messages are useful. A crash dump should not be uploaded automatically to a public issue.

### ZeTer VoiceFlow

Include the Whisper model, CPU/CUDA mode, compute type, microphone, and the subsystem where the problem occurs: hotkey, capture, inference, or text insertion.

### ZeTer Video Translator

Report the mode (dubbing, original audio with subtitles or both), stage (Whisper/TinyASR, ZIP export, external AI, translation import/validation, TTS, Pause Sync, FFmpeg or recovery), model, language, version and error time. Use the task log and README. Do not attach private video, full transcripts or task archives without redaction.

### ZeTer OS

Specify desktop/web mode and the affected module. Do not attach application state or backups containing personal data.

### Vacancy Parser Pro

Include the vacancy source, search parameters, and a safe summary of the diagnostic session.

### ZeTer Video Downloader

Include the site, video/MP3 mode, requested quality, yt-dlp version, and the relevant FFmpeg/yt-dlp message. Do not publish cookies or private URLs.

### ZeTer Voice

Report voice and SAPI/Silero engine, playback or MP3 export, audio device, version and redacted diagnostics. Review problem-log recording and retention settings.

### Windows PC Locker

Include sleep-prevention settings, timer configuration, and the lock/unlock sequence. Use the built-in `--self-test` for a safe baseline check.

## Security reports

For potential vulnerabilities where public disclosure could create additional risk, follow the corresponding repository's `SECURITY.md` instructions and use a private contact path first.

## Contribute improvements

[Suggest a feature, test a build or contribute code](CONTRIBUTING_EN.md).

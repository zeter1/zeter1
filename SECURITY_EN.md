**[Русский](SECURITY.md) · English**

[Profile](README_EN.md) · [Applications and guides](USER_GUIDE_EN.md) · [Technical portfolio](REVIEW_GUIDE_EN.md) · [Support](SUPPORT_EN.md) · [Security](SECURITY_EN.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/security-en-dark.svg">
  <img src="assets/docs/security-en-light.svg" alt="Security & privacy" width="640">
</picture>

# ZeTer security and privacy

**On this page:** [Project privacy profiles](#project-privacy-profiles) · [Practical security](#practical-security) · [Where data is processed](#where-data-is-processed) · [Report privately](#report-privately) · [Follow-up](#follow-up) · [AI models and third-party components](#ai-models-and-third-party-components)


## Project privacy profiles

Documentation summary, not an independent audit. Before deleting data, back up, close the application and follow version-specific documentation. Do not delete shared system folders.

### ZeTer Photo Editor

Images and projects; normal processing in browser. Save projects as files; export before clearing storage.

[README](https://github.com/zeter1/ZeTer-Photo-Editor#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#zeter-photo-editor)

### Zeter Video Editor

Local media and .vcut projects; preserve inputs and working data. Exact paths depend on build.

[README](https://github.com/zeter1/zeter-video-editor#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#zeter-video-editor)

### ZeTer Screen Recorder

Local recordings and diagnostics; logs may contain paths, device names and FFmpeg commands. Back up recordings.

[README](https://github.com/zeter1/zeter-screen-recorder#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#zeter-screen-recorder)

### ZeTer Video Translator

Video, transcripts, checkpoints and TTS cache. Transcription is local; users transfer exported text to external AI. Do not upload confidential text without permission.

[README](https://github.com/zeter1/ZeTer-Video-Translator#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#zeter-video-translator)

### ZeTer OS

Browser IndexedDB and Windows local file use distinct storage. Export backups; clearing browser storage can delete data.

[README](https://github.com/zeter1/ZeTer-OS#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#zeter-os)

### CYBER RACE

Settings, championship and checkpoints in localStorage; preserve data before clearing site storage. Local library and CDN fallback documented.

[README](https://github.com/zeter1/CYBER-RACE#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#cyber-race)

### ZeTer VoiceFlow

Local dictation and history; model downloads may require internet. Check target window and redact private speech from diagnostics.

[README](https://github.com/zeter1/ZeTer-VoiceFlow#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#zeter-voiceflow)

### BSOD Investigator

Dumps and events may include sensitive information. Working data in `%LOCALAPPDATA%/BSODInvestigator`; do not share dumps.

[README](https://github.com/zeter1/BSOD-Investigator#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#bsod-investigator)

### BizPilot

Customers, finances and tasks in localStorage; no server sync. Export ZIP from Your Data; do not disclose real financial data.

[README](https://github.com/zeter1/BizPilot#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#bizpilot)

### ZAP ZONE

Browser game settings and state; check saves before clearing. CDN loading needs connectivity.

[README](https://github.com/zeter1/ZAP-ZONE#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#zap-zone)

### Forest Hunter

Browser game settings and saves; check recovery options before clearing. Performance diagnostics documented in repository.

[README](https://github.com/zeter1/ForestHunter#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#forest-hunter)

### ZeTer Voice

Text, settings, unfinished jobs and MP3 backups. Remove private text from logs; keep backups.

[README](https://github.com/zeter1/ZeTer-Voice#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#zeter-voice)

### ZeTer Video Downloader

URLs, history and media; do not share cookies, private URLs or unchecked logs. Download permitted content.

[README](https://github.com/zeter1/ZeTer-Video-Downloader#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#zeter-video-downloader)

### ZeTer Media Converter

Local media, operations and diagnostic paths; review logs before sharing. Preserve inputs until validation.

[README](https://github.com/zeter1/ZeTer-Media-Converter#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#zeter-media-converter)

### Windows PC Locker

Power settings and diagnostics. Locking does not replace password/PIN; redact personal data.

[README](https://github.com/zeter1/Windows-PC-Locker#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#windows-pc-locker)

### Vacancy Parser Pro

Remote source queries, results and exports. Do not disclose tokens, cookies or personal data from job listings.

[README](https://github.com/zeter1/Vacancy-Parser-Pro#readme) · [Diagnostics](docs/DIAGNOSTICS_EN.md#vacancy-parser-pro)


## Practical security

- Download via official Releases and [catalog links](USER_GUIDE_EN.md). Do not disable SmartScreen, antivirus or other protections to run unverified builds.
- Check version, provenance and any published SHA-256. Missing signatures or checksums do not establish safety.
- Back up before updating or clearing browser storage.

## Where data is processed

**Photo Editor:** ordinary editing in the browser; save projects separately.

**BizPilot / ZeTer OS:** local state; browser and desktop storage differ. Use export and backups.

**Video Translator:** local transcription; users transfer exported text to their chosen external AI. Check confidentiality, service terms and permission to transfer. Do not include secrets in tasks.

**VoiceFlow / Voice:** local recognition or speech synthesis in applicable modes; model downloads may require internet.

**Downloader / Vacancy Parser:** access remote sources; do not share cookies, private URLs or credentials. Games may load libraries over the network.

**Screen Recorder / Media Converter / Video Editor:** protect input/output media and logs. **BSOD Investigator:** dumps may contain sensitive information. **Windows PC Locker:** locking does not replace account security.

This is an overview of documented scenarios, not an independent audit. Consult the specific version's README for precise conditions.


This is a general reporting route for projects listed on the `zeter1` profile. A repository-specific `SECURITY.md`, if present, takes precedence. This document does not imply that every project has the same maintenance status or that distributed binaries are code-signed.

## Report privately

If an issue might expose data, trigger unintended code execution, bypass a security boundary, or destroy user files, **do not post exploit steps, credentials, dumps, tokens, or personal information in a public issue**.

Email [zeter11@gmail.com](mailto:zeter11@gmail.com) with subject “Security: project name” and include:

1. Repository, version, release or commit, and affected operating system/browser.
2. The suspected impact and minimal, safe reproduction steps on **your own test data**.
3. Observed versus expected behavior, plus what you have and have not verified.
4. If needed, a redacted log excerpt or screenshot free of secrets.

Do not send live passwords, API keys, customer data, or other people's files. Do not probe systems you do not own or have authorization to test. Agree on a secure transfer method before sending any sensitive artifact.

## Follow-up

The maintainer may ask for more details, evaluate impact, and prepare a fix with a regression test. **There is no guaranteed response time, bug bounty, or SLA.** Please avoid disclosing weaponizable details publicly until disclosure has been coordinated.

For ordinary bugs, feature suggestions, or installation issues, use [support](SUPPORT_EN.md). For contributions, see [contributing](CONTRIBUTING_EN.md).

## AI models and third-party components

Check download source, model license, dependency version and published checksums. Local execution does not guarantee model downloads or optional network features are disabled. Do not transfer secrets to external services; verify terms separately.

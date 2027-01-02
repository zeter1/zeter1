**[Русский](ARCHITECTURE_ATLAS.md) · English**

[Profile](../README_EN.md) · [Catalog](../USER_GUIDE_EN.md) · [Technical portfolio](../REVIEW_GUIDE_EN.md) · [Support](../SUPPORT_EN.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/docs/architecture-en-dark.svg">
  <img src="../assets/docs/architecture-en-light.svg" alt="Architecture atlas" width="640">
</picture>

# ZeTer architecture atlas

Simplified responsibility diagrams based on documented components and inspected source trees on 1 January 2027. Arrows represent logical flow, not a complete call graph. Links are pinned to revisions; current code may differ.

## ZeTer Photo Editor

```mermaid
flowchart TD
  N0["UI and commands"]
  N1["Document controllers"]
  N2["Canvas, Worker, storage"]
  N0 --> N1
  N1 --> N2
```

**Stack:** JavaScript · Canvas · ICC · PSD/PSB

[Source at reviewed revision](https://github.com/zeter1/ZeTer-Photo-Editor/blob/fdc01e6606692cdb5769c3e0d8b36c748685fd29/docs/architecture/BOUNDARIES.md) · [Source tree](https://github.com/zeter1/ZeTer-Photo-Editor/tree/fdc01e6606692cdb5769c3e0d8b36c748685fd29) · [Actions](https://github.com/zeter1/ZeTer-Photo-Editor/actions)

## Zeter Video Editor

```mermaid
flowchart TD
  N0["React: editing"]
  N1["Tauri: command boundary"]
  N2["Rust, FFmpeg"]
  N0 --> N1
  N1 --> N2
```

**Stack:** Rust · Tauri · React · TypeScript · FFmpeg

[Source at reviewed revision](https://github.com/zeter1/zeter-video-editor/blob/93e374a05d1a3189a64905a9a969938fa42b45fd/PROJECT_STATUS.md) · [Source tree](https://github.com/zeter1/zeter-video-editor/tree/93e374a05d1a3189a64905a9a969938fa42b45fd) · [Actions](https://github.com/zeter1/zeter-video-editor/actions)

## ZeTer Screen Recorder

```mermaid
flowchart TD
  N0["Screen and audio sources"]
  N1["Recording control"]
  N2["FFmpeg, file publication"]
  N0 --> N1
  N1 --> N2
```

**Stack:** Python · FFmpeg · WinAPI · NVENC

[Source at reviewed revision](https://github.com/zeter1/zeter-screen-recorder/blob/7aca3ea8f770fa9519c7e4d8f121e1c95a222cc8/Docs/architecture_contract.json) · [Source tree](https://github.com/zeter1/zeter-screen-recorder/tree/7aca3ea8f770fa9519c7e4d8f121e1c95a222cc8) · [Actions](https://github.com/zeter1/zeter-screen-recorder/actions)

## ZeTer Video Translator

```mermaid
flowchart TD
  N0["Local ASR"]
  N1["ZIP / external AI"]
  N2["Import, TTS, subtitles"]
  N3["FFmpeg / MP4"]
  N0 --> N1
  N1 --> N2
  N2 --> N3
```

**Stack:** Python · Whisper · TinyASR · TTS · FFmpeg

[Source at reviewed revision](https://github.com/zeter1/ZeTer-Video-Translator/blob/2fdd9047ae3e60e020dc1797fa9403da8b03c582/tests/test_chatgpt_zip_exchange.py) · [Source tree](https://github.com/zeter1/ZeTer-Video-Translator/tree/2fdd9047ae3e60e020dc1797fa9403da8b03c582) · [Actions](https://github.com/zeter1/ZeTer-Video-Translator/actions)

## ZeTer OS

```mermaid
flowchart TD
  N0["Workspace shell"]
  N1["State and export"]
  N2["Browser / Python WebView"]
  N0 --> N1
  N1 --> N2
```

**Stack:** JavaScript · Python · pywebview

[Source at reviewed revision](https://github.com/zeter1/ZeTer-OS/blob/4001f9a746af09715df9d1aed89cd8f09c1378f3/docs/ARCHITECTURE.md) · [Source tree](https://github.com/zeter1/ZeTer-OS/tree/4001f9a746af09715df9d1aed89cd8f09c1378f3) · [Actions](https://github.com/zeter1/ZeTer-OS/actions)

## CYBER RACE

```mermaid
flowchart TD
  N0["Input and UI"]
  N1["Runtime and simulation"]
  N2["Three.js / WebGL"]
  N0 --> N1
  N1 --> N2
```

**Stack:** JavaScript · Three.js · WebGL

[Source at reviewed revision](https://github.com/zeter1/CYBER-RACE/blob/a0665b5e3585b1cfa5a756eb3e5a07f40511c82b/docs/ARCHITECTURE.md) · [Source tree](https://github.com/zeter1/CYBER-RACE/tree/a0665b5e3585b1cfa5a756eb3e5a07f40511c82b) · [Actions](https://github.com/zeter1/CYBER-RACE/actions)

## ZeTer VoiceFlow

```mermaid
flowchart TD
  N0["Microphone and ASR"]
  N1["Text processing"]
  N2["Windows insertion boundary"]
  N0 --> N1
  N1 --> N2
```

**Stack:** Python · Whisper · GigaAM · WebView2 · Windows API

[Source at reviewed revision](https://github.com/zeter1/ZeTer-VoiceFlow/blob/a5499365783744ced2f3302dc235b7c99341e380/tests/test_desktop_delivery.py) · [Source tree](https://github.com/zeter1/ZeTer-VoiceFlow/tree/a5499365783744ced2f3302dc235b7c99341e380) · [Actions](https://github.com/zeter1/ZeTer-VoiceFlow/actions)

## BSOD Investigator

```mermaid
flowchart TD
  N0["Dump and Event Log"]
  N1["Evidence collection"]
  N2["Hypotheses and report"]
  N0 --> N1
  N1 --> N2
```

**Stack:** Python · WinDbg/CDB · Event Log

[Source at reviewed revision](https://github.com/zeter1/BSOD-Investigator/blob/73429a0ac1fcbbb3f668012116e79d774dac08d2/docs/ARCHITECTURE.md) · [Source tree](https://github.com/zeter1/BSOD-Investigator/tree/73429a0ac1fcbbb3f668012116e79d774dac08d2) · [Actions](https://github.com/zeter1/BSOD-Investigator/actions)

## BizPilot

```mermaid
flowchart TD
  N0["CRM interface"]
  N1["Business logic"]
  N2["localStorage / ZIP"]
  N0 --> N1
  N1 --> N2
```

**Stack:** JavaScript · localStorage

[Source at reviewed revision](https://github.com/zeter1/BizPilot/blob/27e99213cf350808fd8d134f3f5da48523ec2c44/js/cashflow.js) · [Source tree](https://github.com/zeter1/BizPilot/tree/27e99213cf350808fd8d134f3f5da48523ec2c44) · [Actions](https://github.com/zeter1/BizPilot/actions)

## ZAP ZONE

```mermaid
flowchart TD
  N0["Input and game loop"]
  N1["AI, combat, weapons"]
  N2["Three.js / WebGL"]
  N0 --> N1
  N1 --> N2
```

**Stack:** JavaScript · Three.js · WebGL

[Source at reviewed revision](https://github.com/zeter1/ZAP-ZONE/blob/34cec5c77934dc8dc27abdd3b50cbe63a7649c7b/docs/ARCHITECTURE.md) · [Source tree](https://github.com/zeter1/ZAP-ZONE/tree/34cec5c77934dc8dc27abdd3b50cbe63a7649c7b) · [Actions](https://github.com/zeter1/ZAP-ZONE/actions)

## Forest Hunter

```mermaid
flowchart TD
  N0["Input and world"]
  N1["AI and combat rules"]
  N2["Three.js / WebGL"]
  N0 --> N1
  N1 --> N2
```

**Stack:** JavaScript · Three.js · WebGL

[Source at reviewed revision](https://github.com/zeter1/ForestHunter/blob/87cc23d1bd4efd541499a8807843e8aa14a5c43d/docs/ARCHITECTURE.md) · [Source tree](https://github.com/zeter1/ForestHunter/tree/87cc23d1bd4efd541499a8807843e8aa14a5c43d) · [Actions](https://github.com/zeter1/ForestHunter/actions)

## ZeTer Voice

```mermaid
flowchart TD
  N0["Text and voice"]
  N1["SAPI / Silero"]
  N2["Playback / MP3"]
  N0 --> N1
  N1 --> N2
```

**Stack:** Python · Windows SAPI · FFmpeg

[Source at reviewed revision](https://github.com/zeter1/ZeTer-Voice/blob/26f955826b499b074c1df638e1fa7328a3571a16/docs/ARCHITECTURE.md) · [Source tree](https://github.com/zeter1/ZeTer-Voice/tree/26f955826b499b074c1df638e1fa7328a3571a16) · [Actions](https://github.com/zeter1/ZeTer-Voice/actions)

## ZeTer Video Downloader

```mermaid
flowchart TD
  N0["URL and queue"]
  N1["yt-dlp and network"]
  N2["FFmpeg / files"]
  N0 --> N1
  N1 --> N2
```

**Stack:** Python · yt-dlp · FFmpeg

[Source at reviewed revision](https://github.com/zeter1/ZeTer-Video-Downloader/blob/08abe74c73a0551b6a1a4079632fdc6d2cc385f7/docs/ARCHITECTURE.md) · [Source tree](https://github.com/zeter1/ZeTer-Video-Downloader/tree/08abe74c73a0551b6a1a4079632fdc6d2cc385f7) · [Actions](https://github.com/zeter1/ZeTer-Video-Downloader/actions)

## ZeTer Media Converter

```mermaid
flowchart TD
  N0["File selection"]
  N1["FFmpeg / FFprobe"]
  N2["Output validation"]
  N0 --> N1
  N1 --> N2
```

**Stack:** Python · Tkinter · FFmpeg

[Source at reviewed revision](https://github.com/zeter1/ZeTer-Media-Converter/blob/24c9f3849197e1cb23dea48deb04bcc1efb2f40a/docs/ARCHITECTURE.md) · [Source tree](https://github.com/zeter1/ZeTer-Media-Converter/tree/24c9f3849197e1cb23dea48deb04bcc1efb2f40a) · [Actions](https://github.com/zeter1/ZeTer-Media-Converter/actions)

## Windows PC Locker

```mermaid
flowchart TD
  N0["Settings and timer"]
  N1["WinAPI / WTS"]
  N2["Lock and power state"]
  N0 --> N1
  N1 --> N2
```

**Stack:** Python · WinAPI · WTS

[Source at reviewed revision](https://github.com/zeter1/Windows-PC-Locker/blob/7b816ea12cd4a955a65983a3b95e717316b7409b/SUPPORT.md) · [Source tree](https://github.com/zeter1/Windows-PC-Locker/tree/7b816ea12cd4a955a65983a3b95e717316b7409b) · [Actions](https://github.com/zeter1/Windows-PC-Locker/actions)

## Vacancy Parser Pro

```mermaid
flowchart TD
  N0["Job sources"]
  N1["Parsing and filters"]
  N2["GUI / Excel export"]
  N0 --> N1
  N1 --> N2
```

**Stack:** Python · Tkinter · Excel

[Source at reviewed revision](https://github.com/zeter1/Vacancy-Parser-Pro/blob/86daac5d0c3f35d2faa164fba939ea137be4fe43/job_scraper.py) · [Source tree](https://github.com/zeter1/Vacancy-Parser-Pro/tree/86daac5d0c3f35d2faa164fba939ea137be4fe43) · [Actions](https://github.com/zeter1/Vacancy-Parser-Pro/actions)

## ZeTer Audio Sync

```mermaid
flowchart LR
  A["Video and audio"] --> B["Audio matching"] --> C["Export or copy"]
```

[Source](https://github.com/zeter1/ZeTer-Audio-Sync/blob/ae4a9d8a340c13dcdb2f98d66029e1f8636a19f4/docs/PROJECT.md)

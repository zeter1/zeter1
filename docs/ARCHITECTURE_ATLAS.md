**Русский · [English](ARCHITECTURE_ATLAS_EN.md)**

[Профиль](../README.md) · [Каталог](../USER_GUIDE.md) · [Техническое портфолио](../REVIEW_GUIDE.md) · [Поддержка](../SUPPORT.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/docs/architecture-ru-dark.svg">
  <img src="../assets/docs/architecture-ru-light.svg" alt="Архитектура" width="640">
</picture>

# Атлас архитектуры ZeTer

Упрощённые схемы ответственности по документированным компонентам и проверенным деревьям исходников на 1 января 2027 года. Стрелки показывают логический поток, а не полный граф вызовов. Ссылки закреплены за ревизиями; текущий код может отличаться.

## ZeTer Photo Editor

```mermaid
flowchart TD
  N0["Интерфейс и команды"]
  N1["Контроллеры документа"]
  N2["Canvas, Worker, хранилище"]
  N0 --> N1
  N1 --> N2
```

**Стек:** JavaScript · Canvas · ICC · PSD/PSB

[Источник на проверенной ревизии](https://github.com/zeter1/ZeTer-Photo-Editor/blob/fdc01e6606692cdb5769c3e0d8b36c748685fd29/docs/architecture/BOUNDARIES.md) · [Исходники](https://github.com/zeter1/ZeTer-Photo-Editor/tree/fdc01e6606692cdb5769c3e0d8b36c748685fd29) · [Actions](https://github.com/zeter1/ZeTer-Photo-Editor/actions)

## Zeter Video Editor

```mermaid
flowchart TD
  N0["React: монтаж"]
  N1["Tauri: граница команд"]
  N2["Rust, FFmpeg"]
  N0 --> N1
  N1 --> N2
```

**Стек:** Rust · Tauri · React · TypeScript · FFmpeg

[Источник на проверенной ревизии](https://github.com/zeter1/zeter-video-editor/blob/93e374a05d1a3189a64905a9a969938fa42b45fd/PROJECT_STATUS.md) · [Исходники](https://github.com/zeter1/zeter-video-editor/tree/93e374a05d1a3189a64905a9a969938fa42b45fd) · [Actions](https://github.com/zeter1/zeter-video-editor/actions)

## ZeTer Screen Recorder

```mermaid
flowchart TD
  N0["Источники экрана и звука"]
  N1["Управление записью"]
  N2["FFmpeg, сохранение"]
  N0 --> N1
  N1 --> N2
```

**Стек:** Python · FFmpeg · WinAPI · NVENC

[Источник на проверенной ревизии](https://github.com/zeter1/zeter-screen-recorder/blob/7aca3ea8f770fa9519c7e4d8f121e1c95a222cc8/Docs/architecture_contract.json) · [Исходники](https://github.com/zeter1/zeter-screen-recorder/tree/7aca3ea8f770fa9519c7e4d8f121e1c95a222cc8) · [Actions](https://github.com/zeter1/zeter-screen-recorder/actions)

## ZeTer Video Translator

```mermaid
flowchart TD
  N0["Локальный ASR"]
  N1["ZIP / внешний ИИ"]
  N2["Импорт, TTS, субтитры"]
  N3["FFmpeg / MP4"]
  N0 --> N1
  N1 --> N2
  N2 --> N3
```

**Стек:** Python · Whisper · TinyASR · TTS · FFmpeg

[Источник на проверенной ревизии](https://github.com/zeter1/ZeTer-Video-Translator/blob/2fdd9047ae3e60e020dc1797fa9403da8b03c582/tests/test_chatgpt_zip_exchange.py) · [Исходники](https://github.com/zeter1/ZeTer-Video-Translator/tree/2fdd9047ae3e60e020dc1797fa9403da8b03c582) · [Actions](https://github.com/zeter1/ZeTer-Video-Translator/actions)

## ZeTer OS

```mermaid
flowchart TD
  N0["Рабочая оболочка"]
  N1["Состояние и экспорт"]
  N2["Браузер / Python WebView"]
  N0 --> N1
  N1 --> N2
```

**Стек:** JavaScript · Python · pywebview

[Источник на проверенной ревизии](https://github.com/zeter1/ZeTer-OS/blob/4001f9a746af09715df9d1aed89cd8f09c1378f3/docs/ARCHITECTURE.md) · [Исходники](https://github.com/zeter1/ZeTer-OS/tree/4001f9a746af09715df9d1aed89cd8f09c1378f3) · [Actions](https://github.com/zeter1/ZeTer-OS/actions)

## CYBER RACE

```mermaid
flowchart TD
  N0["Ввод и UI"]
  N1["Runtime и симуляция"]
  N2["Three.js / WebGL"]
  N0 --> N1
  N1 --> N2
```

**Стек:** JavaScript · Three.js · WebGL

[Источник на проверенной ревизии](https://github.com/zeter1/CYBER-RACE/blob/a0665b5e3585b1cfa5a756eb3e5a07f40511c82b/docs/ARCHITECTURE.md) · [Исходники](https://github.com/zeter1/CYBER-RACE/tree/a0665b5e3585b1cfa5a756eb3e5a07f40511c82b) · [Actions](https://github.com/zeter1/CYBER-RACE/actions)

## ZeTer VoiceFlow

```mermaid
flowchart TD
  N0["Микрофон и ASR"]
  N1["Обработка текста"]
  N2["Граница вставки Windows"]
  N0 --> N1
  N1 --> N2
```

**Стек:** Python · Whisper · GigaAM · WebView2 · Windows API

[Источник на проверенной ревизии](https://github.com/zeter1/ZeTer-VoiceFlow/blob/a5499365783744ced2f3302dc235b7c99341e380/tests/test_desktop_delivery.py) · [Исходники](https://github.com/zeter1/ZeTer-VoiceFlow/tree/a5499365783744ced2f3302dc235b7c99341e380) · [Actions](https://github.com/zeter1/ZeTer-VoiceFlow/actions)

## BSOD Investigator

```mermaid
flowchart TD
  N0["Dump и Event Log"]
  N1["Сбор свидетельств"]
  N2["Гипотезы и отчёт"]
  N0 --> N1
  N1 --> N2
```

**Стек:** Python · WinDbg/CDB · Event Log

[Источник на проверенной ревизии](https://github.com/zeter1/BSOD-Investigator/blob/73429a0ac1fcbbb3f668012116e79d774dac08d2/docs/ARCHITECTURE.md) · [Исходники](https://github.com/zeter1/BSOD-Investigator/tree/73429a0ac1fcbbb3f668012116e79d774dac08d2) · [Actions](https://github.com/zeter1/BSOD-Investigator/actions)

## BizPilot

```mermaid
flowchart TD
  N0["Интерфейс CRM"]
  N1["Бизнес-логика"]
  N2["localStorage / ZIP"]
  N0 --> N1
  N1 --> N2
```

**Стек:** JavaScript · localStorage

[Источник на проверенной ревизии](https://github.com/zeter1/BizPilot/blob/27e99213cf350808fd8d134f3f5da48523ec2c44/js/cashflow.js) · [Исходники](https://github.com/zeter1/BizPilot/tree/27e99213cf350808fd8d134f3f5da48523ec2c44) · [Actions](https://github.com/zeter1/BizPilot/actions)

## ZAP ZONE

```mermaid
flowchart TD
  N0["Ввод и игровой цикл"]
  N1["AI, бой, оружие"]
  N2["Three.js / WebGL"]
  N0 --> N1
  N1 --> N2
```

**Стек:** JavaScript · Three.js · WebGL

[Источник на проверенной ревизии](https://github.com/zeter1/ZAP-ZONE/blob/34cec5c77934dc8dc27abdd3b50cbe63a7649c7b/docs/ARCHITECTURE.md) · [Исходники](https://github.com/zeter1/ZAP-ZONE/tree/34cec5c77934dc8dc27abdd3b50cbe63a7649c7b) · [Actions](https://github.com/zeter1/ZAP-ZONE/actions)

## Forest Hunter

```mermaid
flowchart TD
  N0["Ввод и игровой мир"]
  N1["AI и правила боя"]
  N2["Three.js / WebGL"]
  N0 --> N1
  N1 --> N2
```

**Стек:** JavaScript · Three.js · WebGL

[Источник на проверенной ревизии](https://github.com/zeter1/ForestHunter/blob/87cc23d1bd4efd541499a8807843e8aa14a5c43d/docs/ARCHITECTURE.md) · [Исходники](https://github.com/zeter1/ForestHunter/tree/87cc23d1bd4efd541499a8807843e8aa14a5c43d) · [Actions](https://github.com/zeter1/ForestHunter/actions)

## ZeTer Voice

```mermaid
flowchart TD
  N0["Текст и голос"]
  N1["SAPI / Silero"]
  N2["Воспроизведение / MP3"]
  N0 --> N1
  N1 --> N2
```

**Стек:** Python · Windows SAPI · FFmpeg

[Источник на проверенной ревизии](https://github.com/zeter1/ZeTer-Voice/blob/26f955826b499b074c1df638e1fa7328a3571a16/docs/ARCHITECTURE.md) · [Исходники](https://github.com/zeter1/ZeTer-Voice/tree/26f955826b499b074c1df638e1fa7328a3571a16) · [Actions](https://github.com/zeter1/ZeTer-Voice/actions)

## ZeTer Video Downloader

```mermaid
flowchart TD
  N0["URL и очередь"]
  N1["yt-dlp и сеть"]
  N2["FFmpeg / файлы"]
  N0 --> N1
  N1 --> N2
```

**Стек:** Python · yt-dlp · FFmpeg

[Источник на проверенной ревизии](https://github.com/zeter1/ZeTer-Video-Downloader/blob/08abe74c73a0551b6a1a4079632fdc6d2cc385f7/docs/ARCHITECTURE.md) · [Исходники](https://github.com/zeter1/ZeTer-Video-Downloader/tree/08abe74c73a0551b6a1a4079632fdc6d2cc385f7) · [Actions](https://github.com/zeter1/ZeTer-Video-Downloader/actions)

## ZeTer Media Converter

```mermaid
flowchart TD
  N0["Выбор файлов"]
  N1["FFmpeg / FFprobe"]
  N2["Проверка результата"]
  N0 --> N1
  N1 --> N2
```

**Стек:** Python · Tkinter · FFmpeg

[Источник на проверенной ревизии](https://github.com/zeter1/ZeTer-Media-Converter/blob/24c9f3849197e1cb23dea48deb04bcc1efb2f40a/docs/ARCHITECTURE.md) · [Исходники](https://github.com/zeter1/ZeTer-Media-Converter/tree/24c9f3849197e1cb23dea48deb04bcc1efb2f40a) · [Actions](https://github.com/zeter1/ZeTer-Media-Converter/actions)

## Windows PC Locker

```mermaid
flowchart TD
  N0["Настройки и таймер"]
  N1["WinAPI / WTS"]
  N2["Блокировка и питание"]
  N0 --> N1
  N1 --> N2
```

**Стек:** Python · WinAPI · WTS

[Источник на проверенной ревизии](https://github.com/zeter1/Windows-PC-Locker/blob/7b816ea12cd4a955a65983a3b95e717316b7409b/SUPPORT.md) · [Исходники](https://github.com/zeter1/Windows-PC-Locker/tree/7b816ea12cd4a955a65983a3b95e717316b7409b) · [Actions](https://github.com/zeter1/Windows-PC-Locker/actions)

## Vacancy Parser Pro

```mermaid
flowchart TD
  N0["Источники вакансий"]
  N1["Парсинг и фильтры"]
  N2["GUI / экспорт Excel"]
  N0 --> N1
  N1 --> N2
```

**Стек:** Python · Tkinter · Excel

[Источник на проверенной ревизии](https://github.com/zeter1/Vacancy-Parser-Pro/blob/86daac5d0c3f35d2faa164fba939ea137be4fe43/job_scraper.py) · [Исходники](https://github.com/zeter1/Vacancy-Parser-Pro/tree/86daac5d0c3f35d2faa164fba939ea137be4fe43) · [Actions](https://github.com/zeter1/Vacancy-Parser-Pro/actions)

## ZeTer Audio Sync

```mermaid
flowchart LR
  A["Видео и аудио"] --> B["Поиск совпадений"] --> C["Экспорт или копирование"]
```

[Source](https://github.com/zeter1/ZeTer-Audio-Sync/blob/ae4a9d8a340c13dcdb2f98d66029e1f8636a19f4/docs/PROJECT.md)

**Русский · [English](PROJECTS_EN.md)**

[Профиль](README.md) · [Каталог и руководства](USER_GUIDE.md) · [Техническое портфолио](REVIEW_GUIDE.md) · [Поддержка](SUPPORT.md) · [Безопасность](SECURITY.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/ecosystem-ru-dark.svg">
  <img src="assets/docs/ecosystem-ru-light.svg" alt="Карта экосистемы" width="640">
</picture>

# Карта экосистемы ZeTer

**Содержание:** [Визуальная карта](#визуальная-карта) · [Графика и видео](#графика-и-видео) · [AI и речь](#ai-и-речь) · [Рабочие приложения](#рабочие-приложения) · [Системные инструменты](#системные-инструменты) · [3D и симуляции](#3d-и-симуляции) · [Сценарии совместного использования](#сценарии-совместного-использования)


## Визуальная карта

```mermaid
flowchart TD
  Z["ZeTer"]
  Z --> media["Графика и видео (6)"]
  media --> media0["ZeTer Photo Editor"]
  media --> media1["Zeter Video Editor"]
  media --> media2["ZeTer Screen Recorder"]
  media --> media3["ZeTer Video Downloader"]
  media --> media4["ZeTer Media Converter"]
  media --> media5["ZeTer Audio Sync"]
  Z --> speech["ИИ и речь (3)"]
  speech --> speech0["ZeTer Video Translator"]
  speech --> speech1["ZeTer VoiceFlow"]
  speech --> speech2["ZeTer Voice"]
  Z --> workspace["Рабочие приложения (3)"]
  workspace --> workspace0["ZeTer OS"]
  workspace --> workspace1["BizPilot"]
  workspace --> workspace2["Vacancy Parser Pro"]
  Z --> systems["Системные инструменты (2)"]
  systems --> systems0["BSOD Investigator"]
  systems --> systems1["Windows PC Locker"]
  Z --> games["3D-игры (3)"]
  games --> games0["CYBER RACE"]
  games --> games1["ZAP ZONE"]
  games --> games2["Forest Hunter"]
```

Группировка по назначению, не схема автоматической интеграции.

[Атлас архитектуры всех проектов](docs/ARCHITECTURE_ATLAS.md) · [Карта технологий](docs/TECHNOLOGY.md) · [Дорожная карта](docs/ROADMAP.md)


Продукты сгруппированы по задачам. Общие технологии не означают общего хранилища или автоматической интеграции.

[Техническое портфолио](REVIEW_GUIDE.md) · [Инженерные кейсы](docs/EVIDENCE.md) · [Текущие релизы и CI](docs/STATUS.md)

## Графика и видео

### [ZeTer Photo Editor](https://github.com/zeter1/ZeTer-Photo-Editor)

Редактирование изображений, текста, слоёв и масок в браузере. Локально откройте index.html или start.bat; Python и Node.js для обычной работы не нужны. Сохраняйте редактируемый проект отдельно.

**Технологии:** JavaScript · Canvas · ICC · PSD/PSB

**Что изучить в коде:** Модель документа, Canvas 2D-композиция, слои и маски, PSD/PSB, буферы 16/32-bit, ICC/CMYK, Undo/Redo и сохранение состояния.

[Технический материал](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/docs/architecture/BOUNDARIES.md)

### [Zeter Video Editor](https://github.com/zeter1/zeter-video-editor)

Многодорожечный монтаж Windows на Rust/Tauri/React/FFmpeg. Проект в разработке: проверяйте наличие готовой сборки и PROJECT_STATUS; исходники не равнозначны установщику.

**Технологии:** Rust · Tauri · React · TypeScript · FFmpeg

**Что изучить в коде:** Границы Rust/Tauri и React, монтажная шкала, синхронизация аудио и видео, FFmpeg, тестирование WebView2.

[Технический материал](https://github.com/zeter1/zeter-video-editor/blob/9d171a064f17e1e8750d7b7fbc78c777ac1db49e/PROJECT_STATUS.md)

### [ZeTer Screen Recorder](https://github.com/zeter1/zeter-screen-recorder)

Запись экрана и звука, скриншоты, управление записями. Windows x64; NVENC требует совместимой NVIDIA и драйвера, иначе используйте CPU. Перед важной записью проверьте звук.

**Технологии:** Python · FFmpeg · WinAPI · NVENC

**Что изучить в коде:** Выбор захвата и кодирования, жизненный цикл процессов FFmpeg, восстановление записи и безопасная публикация.

[Технический материал](https://github.com/zeter1/zeter-screen-recorder/blob/7371ca3f011ade4e8bdbb5afc638fd7358b66da5/Docs/architecture_contract.json)

### [ZeTer Video Downloader](https://github.com/zeter1/ZeTer-Video-Downloader)

Очередь загрузки видео/аудио, качество, субтитры при доступности и сетевые стратегии. Нужны доступ к источнику и право скачивать контент.

**Технологии:** Python · yt-dlp · FFmpeg

**Что изучить в коде:** Очередь задач, сетевые стратегии, вызовы yt-dlp и FFmpeg, сохранение истории и диагностика.

### [ZeTer Media Converter](https://github.com/zeter1/ZeTer-Media-Converter)

Windows 10/11 x64; видео в MP3 и объединение видео в MP4 через FFmpeg. Следите за свободным местом и правом записи.

**Технологии:** Python · Tkinter · FFmpeg

**Что изучить в коде:** FFmpeg/FFprobe, управление обработкой, проверка целостности и диагностика результата.

[Технический материал](https://github.com/zeter1/ZeTer-Media-Converter/blob/4a9f9af710dd70c3bd05ca47688e616ac35f6da5/docs/ARCHITECTURE.md)

### [ZeTer Audio Sync](https://github.com/zeter1/ZeTer-Audio-Sync)

Программа для автоматической синхронизации видео со звуком внешнего микрофона или диктофона. Находит звуковые совпадения, рассчитывает временные сдвиги и заменяет звук камеры. При отсутствии внешнего сигнала сохраняет звук камеры.

В отдельном режиме группирует копии видео и соответствующих аудиозаписей по папкам, сохраняя оригиналы. Поддерживает пакетную обработку, шкалу звука и локальное хранение состояния.

[README](https://github.com/zeter1/ZeTer-Audio-Sync#readme) · [Releases](https://github.com/zeter1/ZeTer-Audio-Sync/releases)

## AI и речь

### [ZeTer Video Translator](https://github.com/zeter1/ZeTer-Video-Translator)

Локальное распознавание Whisper/TinyASR → экспорт ZIP-задания во внешний ИИ → импорт и проверка перевода → озвучка и/или субтитры. Озвучка на русском; другие целевые языки доступны для субтитров. TinyASR поддерживает EN/RU/UK. Доступ к внешней нейросети не входит в EXE.

**Технологии:** Python · Whisper · TinyASR · TTS · FFmpeg

**Что изучить в коде:** Оркестрация распознавания, разбиение задания, идентификаторы реплик и валидация импорта, Pause Sync, субтитры, восстановление задач и публикация результата.

[Технический материал](https://github.com/zeter1/ZeTer-Video-Translator/blob/fdcc0461ada5574478ded9e76d1d588976b16f3b/docs/ARCHITECTURE.md)

### [ZeTer VoiceFlow](https://github.com/zeter1/ZeTer-VoiceFlow)

Диктовка, редактирование и вставка текста в Windows-приложения. Проверьте микрофон, модели и целевое окно; требования зависят от модели.

**Технологии:** Python · Whisper · GigaAM · WebView2 · Windows API

**Что изучить в коде:** Поток audio → ASR → текст, граница системной вставки, выбор CPU/CUDA, проверка побочных эффектов.

[Технический материал](https://github.com/zeter1/ZeTer-VoiceFlow/blob/b6c11cf7971ccd3d04dc8a979c0854513870e766/docs/DELIVERY_PORTS.md)

### [ZeTer Voice](https://github.com/zeter1/ZeTer-Voice)

Синтез речи и экспорт MP3, Windows 10/11 x64. SAPI использует системные голоса, Silero работает локально после установки модели.

**Технологии:** Python · Windows SAPI · FFmpeg

**Что изучить в коде:** Выбор движка и голоса, управление озвучиванием, экспорт MP3, настройки и диагностика.

## Рабочие приложения

### [ZeTer OS](https://github.com/zeter1/ZeTer-OS)

Рабочая оболочка с окнами и локальными данными, не замена Windows. Windows-версия требует WebView2 Runtime; браузерное и настольное хранилища раздельны. Используйте экспорт и резервные копии.

**Технологии:** JavaScript · Python · pywebview

**Что изучить в коде:** Общая браузерная оболочка и Python/WebView2-граница, управление состоянием, экспорт и восстановление.

[Технический материал](https://github.com/zeter1/ZeTer-OS/blob/761e3d29c8778b7d4f2659ff11a6bc03a63baff6/docs/ARCHITECTURE.md)

### [BizPilot](https://github.com/zeter1/BizPilot)

CRM и финансы малого бизнеса; данные сохраняются в текущем браузере. Серверной синхронизации нет; перед очисткой браузера экспортируйте ZIP через «Ваши данные».

**Технологии:** JavaScript · localStorage

**Что изучить в коде:** Управление локальным состоянием, отделение финансовых расчётов от UI, экспорт и восстановление.

[Технический материал](https://github.com/zeter1/BizPilot/blob/dbf46945bf313306fa56762b22a85bddfc5e007e/js/cashflow.js)

### [Vacancy Parser Pro](https://github.com/zeter1/Vacancy-Parser-Pro)

Поиск вакансий, фильтрация, дедупликация, статистика и экспорт Excel. Доступность источников зависит от сети и сайтов.

**Технологии:** Python · Tkinter · Excel

**Что изучить в коде:** Разделение источников, фильтрация, дедупликация, GUI, экспорт Excel и диагностика.

## Системные инструменты

### [BSOD Investigator](https://github.com/zeter1/BSOD-Investigator)

Диагностика дампов, событий Windows и драйверов с оценкой уверенности. Windows 10/11; следуйте инструкции по средствам отладки. Гипотеза не равна доказанной причине.

**Технологии:** Python · WinDbg/CDB · Event Log

**Что изучить в коде:** Модель диагностических свидетельств, анализ дампов и событий, оценка уверенности и история сбоев.

[Технический материал](https://github.com/zeter1/BSOD-Investigator/blob/1f9f13d863bbac9d0f2185889ea35795c675b247/docs/ARCHITECTURE.md)

### [Windows PC Locker](https://github.com/zeter1/Windows-PC-Locker)

Блокировка Windows и предотвращение сна. Проверьте параметры питания и статус сборки: предрелиз не является стабильным выпуском.

**Технологии:** Python · WinAPI · WTS

**Что изучить в коде:** WinAPI/WTS, состояние питания, жизненный цикл блокировки, безопасный self-test.

## 3D и симуляции

### [CYBER RACE](https://github.com/zeter1/CYBER-RACE)

3D-гонки и автомобильные бои; WebGL, JavaScript, клавиатура, геймпад или экранное управление. При низкой частоте кадров снизьте графику.

**Технологии:** JavaScript · Three.js · WebGL

**Что изучить в коде:** Детерминированные сценарии, AI соперников, баллистика, replay, призрак круга и графическое качество.

[Технический материал](https://github.com/zeter1/CYBER-RACE/blob/3cd24e2e11ac1cb344e6b6bf4e411e0a30b11b8a/docs/ARCHITECTURE.md)

### [ZAP ZONE](https://github.com/zeter1/ZAP-ZONE)

Командный 3D-шутер 5×5 с ботами. Настольный браузер, клавиатура, мышь, WebGL и интернет для CDN.

**Технологии:** JavaScript · Three.js · WebGL

**Что изучить в коде:** Границы игрового движка, оружия и боевой логики, тактический AI, WebGL и smoke-тесты.

### [Forest Hunter](https://github.com/zeter1/ForestHunter)

Охота, контракты, торговля, развитие персонажа и исследование 3D-мира. Нужен совместимый браузер с WebGL; управление в README.

**Технологии:** JavaScript · Three.js · WebGL

**Что изучить в коде:** Разделение игрового состояния, AI кабанов, правил боя и экономики; проверка сценариев и производительности отдельно.

## Сценарии совместного использования

- Video Downloader → Video Translator → Media Converter: ручная передача разрешённых медиафайлов.
- Photo Editor → Screen Recorder → монтаж: подготовка графики и демонстрации; доступность Video Editor проверяйте отдельно.
- VoiceFlow → BizPilot или ZeTer OS: диктовка и организация работы без автоматической синхронизации.

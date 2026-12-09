**Язык / Language:** **Русский** · [English](README_EN.md)

# Дмитрий Колесниченко

### Разработчик ПО · Python / JavaScript / TypeScript

Разрабатываю **веб- и настольные приложения, мультимедийные системы, инструменты автоматизации и локальные AI-решения**. Мой инженерный фокус — модульная архитектура, целостность пользовательских данных, интеграция системных API и проверяемое поведение программ при сбоях.

Основной стек: **Python, JavaScript/TypeScript, HTML/CSS, FFmpeg, Windows API**. В отдельных проектах использую Rust, Tauri, React, Canvas, WebGL, Three.js и Whisper/CUDA.

**[Портфолио и онлайн-демо](https://dkoles.com/) · [LinkedIn](https://www.linkedin.com/in/zeter/) · [Telegram](https://t.me/zeter1) · [Email](mailto:zeter11@gmail.com)**

**Для работодателей:** [технический обзор на 5 / 15 / 30 минут](REVIEW_GUIDE.md) · **Для пользователей:** [выбрать, скачать и запустить программу](USER_GUIDE.md).

---

## Избранные проекты

Шесть проектов, демонстрирующих разные инженерные задачи. Ссылки на код и проверки закреплены за конкретными ревизиями; ссылки на продукты ведут в их репозитории.

| Проект | Инженерный фокус | Изучить |
| --- | --- | --- |
| **[ZeTer Photo Editor](https://github.com/zeter1/ZeTer-Photo-Editor)** | Браузерный графический редактор: PSD/PSB, изображения высокой битности, ICC/CMYK, слои, маски и Web Workers. | [Архитектура](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/docs/architecture/BOUNDARIES.md) · [Тесты](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/tests/color-management.test.mjs) · [Онлайн](https://dkoles.com/servisi/PhotoEditor/index.html) |
| **[Zeter Video Editor](https://github.com/zeter1/zeter-video-editor)** | Многодорожечный видеоредактор на Rust, Tauri, React и TypeScript: медиадвижок, модель проекта, система задач и кадровая синхронизация. Предварительная версия; публичного релиза пока нет. | [Workspace](https://github.com/zeter1/zeter-video-editor/blob/9d171a064f17e1e8750d7b7fbc78c777ac1db49e/Cargo.toml) · [Статус](https://github.com/zeter1/zeter-video-editor/blob/9d171a064f17e1e8750d7b7fbc78c777ac1db49e/PROJECT_STATUS.md) |
| **[ZeTer Screen Recorder](https://github.com/zeter1/zeter-screen-recorder)** | Windows-приложение для записи экрана и звука: FFmpeg, WinAPI, Desktop Duplication, NVENC, восстановление захвата и безопасное сохранение. | [Архитектура](https://github.com/zeter1/zeter-screen-recorder/blob/7371ca3f011ade4e8bdbb5afc638fd7358b66da5/Docs/architecture_contract.json) · [Тесты](https://github.com/zeter1/zeter-screen-recorder/blob/7371ca3f011ade4e8bdbb5afc638fd7358b66da5/tests/verify_save_safety.py) · [Сборки (проверить статус)](https://github.com/zeter1/zeter-screen-recorder/releases) |
| **[Video Translator Pro](https://github.com/zeter1/Video-Translator-Pro)** | Многоэтапная обработка видео: Whisper → перевод → TTS → FFmpeg; checkpoints, кэширование и восстановление длительных задач. | [Архитектура](https://github.com/zeter1/Video-Translator-Pro/blob/fdcc0461ada5574478ded9e76d1d588976b16f3b/docs/ARCHITECTURE.md) · [Тесты](https://github.com/zeter1/Video-Translator-Pro/blob/fdcc0461ada5574478ded9e76d1d588976b16f3b/tests/test_atomic_video_publish.py) · [Сборки (проверить статус)](https://github.com/zeter1/Video-Translator-Pro/releases) |
| **[ZeTer OS](https://github.com/zeter1/ZeTer-OS)** | Local-first рабочее пространство: JavaScript-интерфейс, Python/pywebview bridge, атомарное сохранение состояния, резервное копирование и миграции. | [Архитектура](https://github.com/zeter1/ZeTer-OS/blob/761e3d29c8778b7d4f2659ff11a6bc03a63baff6/docs/ARCHITECTURE.md) · [Проверки](https://github.com/zeter1/ZeTer-OS/blob/761e3d29c8778b7d4f2659ff11a6bc03a63baff6/docs/TESTING.md) · [Онлайн](https://dkoles.com/zeteros/index.html) |
| **[CYBER RACE](https://github.com/zeter1/CYBER-RACE)** | 3D-гонки на Three.js/WebGL: модульная симуляция, seeded replay, интерполяция траектории и адаптивное качество графики. | [Архитектура](https://github.com/zeter1/CYBER-RACE/blob/3cd24e2e11ac1cb344e6b6bf4e411e0a30b11b8a/docs/ARCHITECTURE.md) · [Тесты](https://github.com/zeter1/CYBER-RACE/blob/3cd24e2e11ac1cb344e6b6bf4e411e0a30b11b8a/tests/lap-ghost.mjs) · [Онлайн](https://dkoles.com/Games/cyber-race/index.html) |

Windows-сборки могут иметь статус предварительных версий. Состояние исходников, опубликованной сборки и сайта может различаться; требования и статус выпуска уточняйте в README и Releases проекта.

## Инженерные кейсы

### Безопасное сохранение видео

Неполное копирование, нехватка места или конфликт имени не должны повреждать результат пользователя. В Video Translator Pro публикация отделена от подготовки и валидации кандидата; тесты моделируют ошибки копирования и коллизии на диске. В Screen Recorder проверяется сохранность исходных сегментов по SHA-256.

**Код и доказательства:** [Video Translator Pro — atomic publication](https://github.com/zeter1/Video-Translator-Pro/blob/fdcc0461ada5574478ded9e76d1d588976b16f3b/tests/test_atomic_video_publish.py) · [Screen Recorder — save safety](https://github.com/zeter1/zeter-screen-recorder/blob/7371ca3f011ade4e8bdbb5afc638fd7358b66da5/tests/verify_save_safety.py).

### Границы системы и побочные эффекты

В VoiceFlow распознавание текста отделено от вставки в Windows через TextInsertionPort и VoiceActionPort. Текст фиксируется как доставленный только после успешного системного действия; основную логику можно проверять без микрофона и CUDA.

**Код и доказательства:** [VoiceFlow — delivery ports](https://github.com/zeter1/VoiceFlow/blob/b6c11cf7971ccd3d04dc8a979c0854513870e766/docs/DELIVERY_PORTS.md).

### Корректность графики и состояния

В Photo Editor проверяются ICC-преобразования, реальные пиксели Chromium, Undo/Redo и изоляция документов во время фоновых операций. Границы ответственности контроллеров описаны отдельно от UI.

**Код и доказательства:** [Architecture boundaries](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/docs/architecture/BOUNDARIES.md) · [Color management tests](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/tests/color-management.test.mjs) · [70c7a1f0](https://github.com/zeter1/ZeTer-Photo-Editor/actions/runs/48249765946).

### Воспроизводимая симуляция

В CYBER RACE тесты призрака лучшего круга проверяют интерполяцию при 30, 60 и 144 FPS, выбор лучшего результата и исключение некорректных заездов. Это проверки логики, а не утверждение о реальной производительности на любом GPU.

**Код и доказательства:** [CYBER RACE — lap ghost regression](https://github.com/zeter1/CYBER-RACE/blob/3cd24e2e11ac1cb344e6b6bf4e411e0a30b11b8a/tests/lap-ghost.mjs).

### Диагностика на основе доказательств

В BSOD Investigator данные дампов, Event Log и сведения о драйверах объединяются в структурированную модель с оценкой уверенности; диагностическая гипотеза не выдаётся за установленную причину сбоя. В BizPilot расчёт денежных потоков вынесен из UI.

**Код и доказательства:** [BSOD architecture](https://github.com/zeter1/BSOD-Investigator/blob/1f9f13d863bbac9d0f2185889ea35795c675b247/docs/ARCHITECTURE.md) · [BizPilot cash-flow engine](https://github.com/zeter1/BizPilot/blob/dbf46945bf313306fa56762b22a85bddfc5e007e/js/cashflow.js).

## Компетенции и проекты

| Направление | Проекты | Технологии и подходы |
| --- | --- | --- |
| **Графика и видео** | [ZeTer Photo Editor](https://github.com/zeter1/ZeTer-Photo-Editor) · [Zeter Video Editor](https://github.com/zeter1/zeter-video-editor) · [ZeTer Screen Recorder](https://github.com/zeter1/zeter-screen-recorder) · [ZeTer Video Downloader](https://github.com/zeter1/ZeTer-Video-Downloader) · [ZeTer Media Converter](https://github.com/zeter1/ZeTer-Media-Converter) | Canvas, PSD/PSB, Rust/Tauri, FFmpeg, WinAPI |
| **Локальный AI и речь** | [VoiceFlow](https://github.com/zeter1/VoiceFlow) · [Video Translator Pro](https://github.com/zeter1/Video-Translator-Pro) · [ZeTer Voice](https://github.com/zeter1/ZeTer-Voice) | Whisper, CUDA, TTS, COM/SAPI, фоновые pipeline |
| **Веб и гибридные приложения** | [BizPilot](https://github.com/zeter1/BizPilot) · [ZeTer OS](https://github.com/zeter1/ZeTer-OS) | JavaScript, local-first, бизнес-логика, pywebview, backup/recovery |
| **3D и симуляции** | [ZAP ZONE](https://github.com/zeter1/ZAP-ZONE) · [CYBER RACE](https://github.com/zeter1/CYBER-RACE) · [Forest Hunter](https://github.com/zeter1/ForestHunter) | Three.js, WebGL, state machines, детерминированные сценарии |
| **Системные утилиты и автоматизация** | [BSOD Investigator](https://github.com/zeter1/BSOD-Investigator) · [Windows PC Locker](https://github.com/zeter1/Windows-PC-Locker) · [Vacancy Parser Pro](https://github.com/zeter1/Vacancy-Parser-Pro) | WinAPI, WinDbg/CDB, SQLite, адаптеры источников, Excel |

**Полная техническая карта:** [PROJECTS.md](PROJECTS.md).

## Проверяемое качество

Ниже — исторический срез GitHub Actions на **9 декабря 2026 года**. Для каждого из шести проектов успешный запуск совпадал с SHA ветки `main` на момент проверки. Ссылки ведут к конкретным запускам и их результатам, а не к общему бейджу.

| Проект | Успешный запуск / SHA | Выполненные проверки |
| --- | --- | --- |
| ZeTer Photo Editor | [70c7a1f0](https://github.com/zeter1/ZeTer-Photo-Editor/actions/runs/48249765946) | Chromium `file://`, PSD16/PSB32, Undo/Redo, изоляция и отмена операций |
| Zeter Video Editor | [9d171a06](https://github.com/zeter1/zeter-video-editor/actions/runs/47623334632) | Rust и frontend tests, WebView2 E2E, A/V sync, debug bundle smoke |
| ZeTer Screen Recorder | [7371ca3f](https://github.com/zeter1/zeter-screen-recorder/actions/runs/47542304287) | Python 3.12/3.13, архитектурные контракты, изолированные проверки |
| Video Translator Pro | [fdcc0461](https://github.com/zeter1/Video-Translator-Pro/actions/runs/43923984586) | Компиляция и offline regression tests; упаковка в этом запуске пропущена |
| ZeTer OS | [761e3d29](https://github.com/zeter1/ZeTer-OS/actions/runs/48252379499) | Регрессии конфиденциальности и верификация проекта; сборка EXE пропущена |
| CYBER RACE | [3cd24e2e](https://github.com/zeter1/CYBER-RACE/actions/runs/44522291028) | Игровые контракты, seeded replay, проверка логики адаптивного качества |

Для VoiceFlow и BizPilot в просмотренной истории найдены успешные проверки более ранних ревизий:
[VoiceFlow · 0f3a1847](https://github.com/zeter1/VoiceFlow/actions/runs/36166293436) · [BizPilot · 72e660e4](https://github.com/zeter1/BizPilot/actions/runs/41202316944).
Они не подтверждают текущий на дату среза код. Успешный CI не доказывает корректность всех сценариев, работу конкретного оборудования или соответствие скачанного EXE исходникам. Для актуального состояния проверяйте Actions, ветку, commit и состав выполненных jobs.

## Инженерный подход

- Разделяю предметную логику, интерфейс, хранение и внешние интеграции.
- Проектирую восстановление, отмену операций и защиту пользовательских данных.
- Фиксирую архитектурные границы и воспроизводимые регрессии; проверяю конечный результат, а не только отсутствие исключений.
- Использую ChatGPT/Codex как инструменты разработки; проверяю изменения по diff, автоматическими тестами и ручными сценариями, когда нужны Windows, браузер или оборудование.

[Подробнее об инженерных принципах](ENGINEERING.md) · [Маршрут технического обзора](REVIEW_GUIDE.md).

## Пользовательская документация

Ищете готовую программу? Начните с руководства пользователя:

- [Браузерные приложения и игры](USER_GUIDE.md#браузерные-приложения-и-игры)
- [Windows-программы, загрузка и запуск](USER_GUIDE.md#windows-программы)
- [Безопасное обновление Windows-программ](USER_GUIDE.md#как-безопасно-обновить-windows-программу)
- [Сообщить об ошибке](SUPPORT.md) · [Сообщить об уязвимости приватно](SECURITY.md) · [Предложить исправление](CONTRIBUTING.md)

Скачивайте сборки из официальных Releases. Проверяйте статус Release/Pre-release, требования и опубликованные контрольные суммы; не отключайте защитные механизмы Windows ради запуска неподтверждённого файла.

## Контакты

Обсудить работу, техническую задачу или сотрудничество:

[Email](mailto:zeter11@gmail.com) · [LinkedIn](https://www.linkedin.com/in/zeter/) · [Telegram](https://t.me/zeter1) · [Сайт](https://dkoles.com/)

<details>
<summary>Другие публичные профили и сообщество</summary>

[Facebook](https://www.facebook.com/zeter1) · [VK](https://vk.ru/zeter1) · [Instagram](https://www.instagram.com/zeter1992/) · [TenChat](https://tenchat.ru/zeter) · [X](https://x.com/zeter1) · [Threads](https://www.threads.com/@zeter1992) · [OK](https://ok.ru/zeter1) · [Telegram group](https://t.me/zeterchat)

</details>

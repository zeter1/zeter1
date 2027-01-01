**Русский · [English](USER_GUIDE_EN.md)**

[Профиль](README.md) · [Каталог и руководства](USER_GUIDE.md) · [Техническое портфолио](REVIEW_GUIDE.md) · [Поддержка](SUPPORT.md) · [Безопасность](SECURITY.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/guide-ru-dark.svg">
  <img src="assets/docs/guide-ru-light.svg" alt="Каталог разработок" width="640">
</picture>

# Каталог разработок и руководства ZeTer

**Содержание:** [Быстрый выбор по задачам](#быстрый-выбор-по-задачам) · [Графика и видео](#графика-и-видео) · [AI и речь](#ai-и-речь) · [Рабочие приложения](#рабочие-приложения) · [Системные инструменты](#системные-инструменты) · [3D и симуляции](#3d-и-симуляции) · [Практические сценарии](#практические-сценарии) · [Установка и обновление](#установка-и-обновление) · [Частые вопросы](#частые-вопросы)


Выберите нужный продукт и перейдите к официальной инструкции, запуску или скачиванию. Точные требования и подробные инструкции принадлежат конкретному репозиторию. Версии и проверки обновляются в отдельном отчёте.

[Установка и обновление](#установка-и-обновление) · [Поддержка](SUPPORT.md) · [Безопасность и данные](SECURITY.md) · [Актуальные релизы и CI](docs/STATUS.md)

## Быстрый выбор по задачам

Выберите нужное действие - ссылка переместит вас к описанию разработки ниже.

- [Обработать фотографии и графику](#zeter-photo-editor) - ZeTer Photo Editor
- [Монтировать видео](#zeter-video-editor) - Zeter Video Editor
- [Записать экран и звук](#zeter-screen-recorder) - ZeTer Screen Recorder
- [Перевести видео и сделать субтитры](#zeter-video-translator) - ZeTer Video Translator
- [Организовать рабочее пространство](#zeter-os) - ZeTer OS
- [Играть в 3D-гонки](#cyber-race) - CYBER RACE
- [Диктовать и редактировать текст](#zeter-voiceflow) - ZeTer VoiceFlow
- [Разобраться в сбое Windows](#bsod-investigator) - BSOD Investigator
- [Управлять клиентами и финансами](#bizpilot) - BizPilot
- [Играть в командный шутер](#zap-zone) - ZAP ZONE
- [Исследовать 3D-мир и охотиться](#forest-hunter) - Forest Hunter
- [Озвучить текст](#zeter-voice) - ZeTer Voice
- [Скачать медиа](#zeter-video-downloader) - ZeTer Video Downloader
- [Конвертировать и объединять медиа](#zeter-media-converter) - ZeTer Media Converter
- [Настроить блокировку и сон ПК](#windows-pc-locker) - Windows PC Locker
- [Искать и фильтровать вакансии](#vacancy-parser-pro) - Vacancy Parser Pro

[Совместимость и системные требования](docs/COMPATIBILITY.md) · [Справочник диагностики](docs/DIAGNOSTICS.md)

## Графика и видео

### ZeTer Photo Editor

**Совместимость:** Современный браузер, Canvas; обычный запуск не требует Python/Node.js.

**Для чего:** Графический редактор со слоями, масками и управлением цветом.

Редактирование изображений, текста, слоёв и масок в браузере. Локально откройте index.html или start.bat; Python и Node.js для обычной работы не нужны. Сохраняйте редактируемый проект отдельно.

[Открыть в браузере](https://dkoles.com/servisi/PhotoEditor/index.html) · [Исходники ZIP](https://github.com/zeter1/ZeTer-Photo-Editor/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/ZeTer-Photo-Editor#readme) · [Что нового](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/CHANGELOG.md)

### Zeter Video Editor

**Совместимость:** Windows; WebView2 и зависимости по инструкции разработки. Публичная стабильная сборка не подтверждена.

**Для чего:** Многодорожечный видеоредактор для Windows; статус и возможности разработки - в репозитории.

Многодорожечный монтаж Windows на Rust/Tauri/React/FFmpeg. Проект в разработке: проверяйте наличие готовой сборки и PROJECT_STATUS; исходники не равнозначны установщику.

[Сборки и релизы](https://github.com/zeter1/zeter-video-editor/releases) · [Инструкция и требования](https://github.com/zeter1/zeter-video-editor#readme) · [Что нового](https://github.com/zeter1/zeter-video-editor/blob/main/CHANGELOG.md)

### ZeTer Screen Recorder

**Совместимость:** Windows x64; NVENC требует совместимой NVIDIA и драйвера, альтернативы CPU по README.

[<img src="https://raw.githubusercontent.com/zeter1/zeter-screen-recorder/7aca3ea8f770fa9519c7e4d8f121e1c95a222cc8/Docs/screenshots/01-screen-recording.png" alt="ZeTer Screen Recorder - скриншот из репозитория" width="640">](https://raw.githubusercontent.com/zeter1/zeter-screen-recorder/7aca3ea8f770fa9519c7e4d8f121e1c95a222cc8/Docs/screenshots/01-screen-recording.png)

Скриншот закреплён за ревизией исходников; внешний вид текущего выпуска может отличаться.

**Для чего:** Запись экрана и звука, скриншоты, восстановление захвата.

Запись экрана и звука, скриншоты, управление записями. Windows x64; NVENC требует совместимой NVIDIA и драйвера, иначе используйте CPU. Перед важной записью проверьте звук.

[Сборки и релизы](https://github.com/zeter1/zeter-screen-recorder/releases) · [Инструкция и требования](https://github.com/zeter1/zeter-screen-recorder#readme) · [Что нового](https://github.com/zeter1/zeter-screen-recorder/blob/main/CHANGELOG.md)

### ZeTer Video Downloader

**Совместимость:** Windows x64; сеть и доступ к источнику. Для опубликованного EXE инструменты описаны в SUPPORT; исходники требуют свою среду.

[<img src="https://raw.githubusercontent.com/zeter1/ZeTer-Video-Downloader/08abe74c73a0551b6a1a4079632fdc6d2cc385f7/docs/screenshots/download-queue.jpg" alt="ZeTer Video Downloader - скриншот из репозитория" width="640">](https://raw.githubusercontent.com/zeter1/ZeTer-Video-Downloader/08abe74c73a0551b6a1a4079632fdc6d2cc385f7/docs/screenshots/download-queue.jpg)

Скриншот закреплён за ревизией исходников; внешний вид текущего выпуска может отличаться.

**Для чего:** Очередь загрузки и обработки видео и аудио.

Очередь загрузки видео/аудио, качество, субтитры при доступности и сетевые стратегии. Нужны доступ к источнику и право скачивать контент.

[Сборки и релизы](https://github.com/zeter1/ZeTer-Video-Downloader/releases) · [Инструкция и требования](https://github.com/zeter1/ZeTer-Video-Downloader#readme) · [Что нового](https://github.com/zeter1/ZeTer-Video-Downloader/blob/main/CHANGELOG.md)

### ZeTer Media Converter

**Совместимость:** Windows 10/11 x64; место для исходников и результата, доступ на запись.

**Для чего:** Конвертация, объединение и проверка медиарезультатов.

Windows 10/11 x64; видео в MP3 и объединение видео в MP4 через FFmpeg. Следите за свободным местом и правом записи.

[Сборки и релизы](https://github.com/zeter1/ZeTer-Media-Converter/releases) · [Инструкция и требования](https://github.com/zeter1/ZeTer-Media-Converter#readme) · [Что нового](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/CHANGELOG.md)

## AI и речь

### ZeTer Video Translator

**Совместимость:** Windows; модель ASR, память и место для моделей и медиа; голос только для озвучки. Внешний перевод требует доступ к выбранному сервису.

[<img src="https://raw.githubusercontent.com/zeter1/ZeTer-Video-Translator/2fdd9047ae3e60e020dc1797fa9403da8b03c582/docs/screenshots/home.png" alt="ZeTer Video Translator - скриншот из репозитория" width="640">](https://raw.githubusercontent.com/zeter1/ZeTer-Video-Translator/2fdd9047ae3e60e020dc1797fa9403da8b03c582/docs/screenshots/home.png)

Скриншот закреплён за ревизией исходников; внешний вид текущего выпуска может отличаться.

**Для чего:** Распознавание речи, перевод, озвучивание видео и создание субтитров с синхронизацией Pause Sync.

Локальное распознавание Whisper/TinyASR → экспорт ZIP-задания во внешний ИИ → импорт и проверка перевода → озвучка и/или субтитры. Озвучка на русском; другие целевые языки доступны для субтитров. TinyASR поддерживает EN/RU/UK. Доступ к внешней нейросети не входит в EXE.

[Сборки и релизы](https://github.com/zeter1/ZeTer-Video-Translator/releases) · [Инструкция и требования](https://github.com/zeter1/ZeTer-Video-Translator#readme) · [Что нового](https://github.com/zeter1/ZeTer-Video-Translator/blob/main/CHANGELOG.md)

### ZeTer VoiceFlow

**Совместимость:** Windows x64; микрофон, установленная модель, CPU или совместимая CUDA по README.

[<img src="https://raw.githubusercontent.com/zeter1/ZeTer-VoiceFlow/a5499365783744ced2f3302dc235b7c99341e380/docs/Screenshots/01-dictation.png" alt="ZeTer VoiceFlow - скриншот из репозитория" width="640">](https://raw.githubusercontent.com/zeter1/ZeTer-VoiceFlow/a5499365783744ced2f3302dc235b7c99341e380/docs/Screenshots/01-dictation.png)

Скриншот закреплён за ревизией исходников; внешний вид текущего выпуска может отличаться.

**Для чего:** Локальная диктовка и вставка текста в активное окно Windows.

Диктовка, редактирование и вставка текста в Windows-приложения. Проверьте микрофон, модели и целевое окно; требования зависят от модели.

[Сборки и релизы](https://github.com/zeter1/ZeTer-VoiceFlow/releases) · [Инструкция и требования](https://github.com/zeter1/ZeTer-VoiceFlow#readme) · [Что нового](https://github.com/zeter1/ZeTer-VoiceFlow/blob/main/CHANGELOG.md)

### ZeTer Voice

**Совместимость:** Windows 10/11 x64; установленный голос SAPI или модель Silero, сеть для загрузки модели.

[<img src="https://raw.githubusercontent.com/zeter1/ZeTer-Voice/26f955826b499b074c1df638e1fa7328a3571a16/docs/screenshots/zeter-voice-editor-20261123.jpg" alt="ZeTer Voice - скриншот из репозитория" width="640">](https://raw.githubusercontent.com/zeter1/ZeTer-Voice/26f955826b499b074c1df638e1fa7328a3571a16/docs/screenshots/zeter-voice-editor-20261123.jpg)

Скриншот закреплён за ревизией исходников; внешний вид текущего выпуска может отличаться.

**Для чего:** Озвучивание текстов и экспорт MP3 на Windows.

Синтез речи и экспорт MP3, Windows 10/11 x64. SAPI использует системные голоса, Silero работает локально после установки модели.

[Сборки и релизы](https://github.com/zeter1/ZeTer-Voice/releases) · [Инструкция и требования](https://github.com/zeter1/ZeTer-Voice#readme) · [Что нового](https://github.com/zeter1/ZeTer-Voice/blob/main/CHANGELOG.md)

## Рабочие приложения

### ZeTer OS

**Совместимость:** Современный браузер или Windows x64, WebView2 Runtime для Windows.

**Для чего:** Local-first рабочее пространство с окнами, задачами и файлами.

Рабочая оболочка с окнами и локальными данными, не замена Windows. Windows-версия требует WebView2 Runtime; браузерное и настольное хранилища раздельны. Используйте экспорт и резервные копии.

[Открыть в браузере](https://dkoles.com/zeteros/index.html) · [Сборки и релизы](https://github.com/zeter1/ZeTer-OS/releases) · [Исходники ZIP](https://github.com/zeter1/ZeTer-OS/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/ZeTer-OS#readme) · [Что нового](https://github.com/zeter1/ZeTer-OS/blob/main/CHANGELOG.md)

### BizPilot

**Совместимость:** Современный браузер, JavaScript, localStorage, Blob.

**Для чего:** Local-first CRM, заказы, счета и прогноз денежного потока.

CRM и финансы малого бизнеса; данные сохраняются в текущем браузере. Серверной синхронизации нет; перед очисткой браузера экспортируйте ZIP через «Ваши данные».

[Открыть в браузере](https://dkoles.com/portfolio/bizpilot/index.html) · [Исходники ZIP](https://github.com/zeter1/BizPilot/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/BizPilot#readme) · [Что нового](https://github.com/zeter1/BizPilot/blob/main/CHANGELOG.md)

### Vacancy Parser Pro

**Совместимость:** Windows; сеть и доступность источников, Python только по инструкции запуска из исходников.

**Для чего:** Агрегирование вакансий, фильтрация, дедупликация и экспорт.

Поиск вакансий, фильтрация, дедупликация, статистика и экспорт Excel. Доступность источников зависит от сети и сайтов.

[Сборки и релизы](https://github.com/zeter1/Vacancy-Parser-Pro/releases) · [Инструкция и требования](https://github.com/zeter1/Vacancy-Parser-Pro#readme) · [Что нового](https://github.com/zeter1/Vacancy-Parser-Pro/blob/main/CHANGELOG.md)

## Системные инструменты

### BSOD Investigator

**Совместимость:** Windows 10/11; CDB/WinDbg по инструкции; доступ к диагностическим данным.

**Для чего:** Расследование сбоев Windows с оценкой уверенности диагностических гипотез.

Диагностика дампов, событий Windows и драйверов с оценкой уверенности. Windows 10/11; следуйте инструкции по средствам отладки. Гипотеза не равна доказанной причине.

[Сборки и релизы](https://github.com/zeter1/BSOD-Investigator/releases) · [Инструкция и требования](https://github.com/zeter1/BSOD-Investigator#readme) · [Что нового](https://github.com/zeter1/BSOD-Investigator/blob/main/CHANGELOG.md)

### Windows PC Locker

**Совместимость:** Windows; проверяйте сборки и параметры питания. Исходники требуют Python по README.

**Для чего:** Блокировка Windows и предотвращение сна во время фоновых задач.

Блокировка Windows и предотвращение сна. Проверьте параметры питания и статус сборки: предрелиз не является стабильным выпуском.

[Сборки и релизы](https://github.com/zeter1/Windows-PC-Locker/releases) · [Инструкция и требования](https://github.com/zeter1/Windows-PC-Locker#readme) · [Что нового](https://github.com/zeter1/Windows-PC-Locker/blob/main/CHANGELOG.md)

## 3D и симуляции

### CYBER RACE

**Совместимость:** JavaScript, WebGL; клавиатура, геймпад или экранное управление. HTTP-запуск предпочтителен.

[<img src="https://raw.githubusercontent.com/zeter1/CYBER-RACE/a0665b5e3585b1cfa5a756eb3e5a07f40511c82b/docs/screenshots/01-nitro-overtake.jpg" alt="CYBER RACE - скриншот из репозитория" width="640">](https://raw.githubusercontent.com/zeter1/CYBER-RACE/a0665b5e3585b1cfa5a756eb3e5a07f40511c82b/docs/screenshots/01-nitro-overtake.jpg)

Скриншот закреплён за ревизией исходников; внешний вид текущего выпуска может отличаться.

**Для чего:** 3D-гонки, автомобильный бой, AI-соперники и replay.

3D-гонки и автомобильные бои; WebGL, JavaScript, клавиатура, геймпад или экранное управление. При низкой частоте кадров снизьте графику.

[Играть в браузере](https://dkoles.com/Games/cyber-race/index.html) · [Исходники ZIP](https://github.com/zeter1/CYBER-RACE/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/CYBER-RACE#readme) · [Что нового](https://github.com/zeter1/CYBER-RACE/blob/main/CHANGELOG.md)

### ZAP ZONE

**Совместимость:** Настольный браузер, JavaScript, WebGL, клавиатура и мышь; интернет для CDN.

[<img src="https://raw.githubusercontent.com/zeter1/ZAP-ZONE/34cec5c77934dc8dc27abdd3b50cbe63a7649c7b/docs/screenshots/01-rifle-firefight.jpg" alt="ZAP ZONE - скриншот из репозитория" width="640">](https://raw.githubusercontent.com/zeter1/ZAP-ZONE/34cec5c77934dc8dc27abdd3b50cbe63a7649c7b/docs/screenshots/01-rifle-firefight.jpg)

Скриншот закреплён за ревизией исходников; внешний вид текущего выпуска может отличаться.

**Для чего:** Браузерный командный 3D FPS с AI-ботами.

Командный 3D-шутер 5×5 с ботами. Настольный браузер, клавиатура, мышь, WebGL и интернет для CDN.

[Играть в браузере](https://dkoles.com/Games/ZAP_ZONE/index.html) · [Исходники ZIP](https://github.com/zeter1/ZAP-ZONE/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/ZAP-ZONE#readme) · [Что нового](https://github.com/zeter1/ZAP-ZONE/blob/main/CHANGELOG.md)

### Forest Hunter

**Совместимость:** Настольный браузер с WebGL, клавиатура и мышь; требования и управление по README.

[<img src="https://raw.githubusercontent.com/zeter1/ForestHunter/87cc23d1bd4efd541499a8807843e8aa14a5c43d/docs/screenshots/camp-bizon.jpg" alt="Forest Hunter - скриншот из репозитория" width="640">](https://raw.githubusercontent.com/zeter1/ForestHunter/87cc23d1bd4efd541499a8807843e8aa14a5c43d/docs/screenshots/camp-bizon.jpg)

Скриншот закреплён за ревизией исходников; внешний вид текущего выпуска может отличаться.

**Для чего:** 3D-игра с контрактами, развитием персонажа и боссом.

Охота, контракты, торговля, развитие персонажа и исследование 3D-мира. Нужен совместимый браузер с WebGL; управление в README.

[Играть в браузере](https://dkoles.com/Games/ForestHunter/index.html) · [Исходники ZIP](https://github.com/zeter1/ForestHunter/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/ForestHunter#readme) · [Что нового](https://github.com/zeter1/ForestHunter/blob/main/CHANGELOG.md)

## Практические сценарии

### Перевести зарубежный видеокурс

1. Video Downloader - скачать разрешённый материал.
2. Video Translator - распознать речь, экспортировать задание во внешний ИИ, импортировать перевод и создать субтитры или озвучку.
3. Media Converter - при необходимости объединить MP4 или создать MP3.

### Подготовить обучающий материал

Photo Editor - графика; Screen Recorder - запись экрана; Voice - озвучка; Video Translator - перевод и субтитры.

### Организовать рабочий день

VoiceFlow - диктовка текста; BizPilot - работа с клиентами и финансами; ZeTer OS - локальное рабочее пространство.

Сценарии описывают последовательное использование с ручной передачей файлов, а не встроенную интеграцию.

## Установка и обновление

### Windows

1. Откройте Releases конкретной программы. Выберите стабильный выпуск, если он доступен; предрелизы могут быть нестабильными. При отсутствии сборки не скачивайте случайный EXE.
2. Прочитайте требования и описание выпуска. В Assets скачайте Windows-файл, а не Source code. ZIP полностью распакуйте в доступную для записи папку.
3. Проверьте опубликованный SHA-256, если он есть: `Get-FileHash -Algorithm SHA256 "путь-к-файлу"`. Не отключайте защиту Windows.
4. Запустите по README; установите необходимые модели или компоненты по инструкции.
5. Перед обновлением сохраните важные файлы и настройки, закройте программу. Отдельная папка EXE не гарантирует отдельное хранилище. Проверьте новую версию на тестовой задаче.

### Браузер

Откройте онлайн-версию или распакуйте ZIP исходников. Локальный запуск зависит от продукта: index.html или HTTP-сервер. Не очищайте данные сайта до создания резервной копии. Онлайн- и локальное состояние могут быть раздельными.

## Частые вопросы

**Почему нет стабильной сборки?** Проект может быть браузерным, в разработке или иметь только предрелиз. Проверяйте Releases.

**Нужен ли интернет?** Зависит от операции: загрузка моделей, внешний ИИ, CDN и сетевые источники требуют подключения даже при локальной обработке.

**Где посмотреть изменения?** В CHANGELOG конкретного проекта.

**Что делать при сбое?** [Центр поддержки](SUPPORT.md) поможет подготовить диагностику.

**Можно ли использовать программы вместе?** Например, скачать разрешённый материал, перевести его и обработать результат. Это ручной сценарий, а не автоматическая интеграция.

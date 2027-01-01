**Русский · [English](USER_GUIDE_EN.md)**

[Профиль](README.md) · [Каталог и руководства](USER_GUIDE.md) · [Техническое портфолио](REVIEW_GUIDE.md) · [Поддержка](SUPPORT.md) · [Безопасность](SECURITY.md) · [История](CHANGELOG.md)

# Каталог программ и руководства ZeTer

Выберите нужный продукт и перейдите к официальной инструкции, запуску или скачиванию. Точные требования и подробные инструкции принадлежат конкретному репозиторию. Версии и проверки обновляются в отдельном отчёте.

[Установка и обновление](#установка-и-обновление) · [Поддержка](SUPPORT.md) · [Безопасность и данные](SECURITY.md) · [Актуальные релизы и CI](docs/STATUS.md)

## Графика и видео

### ZeTer Photo Editor

**Для чего:** Графический редактор со слоями, масками и управлением цветом.

Редактирование изображений, текста, слоёв и масок в браузере. Локально откройте index.html или start.bat; Python и Node.js для обычной работы не нужны. Сохраняйте редактируемый проект отдельно.

[Открыть в браузере](https://dkoles.com/servisi/PhotoEditor/index.html) · [Исходники ZIP](https://github.com/zeter1/ZeTer-Photo-Editor/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/ZeTer-Photo-Editor#readme) · [Что нового](https://github.com/zeter1/ZeTer-Photo-Editor/blob/main/CHANGELOG.md)

### Zeter Video Editor

**Для чего:** Многодорожечный видеоредактор для Windows; статус и возможности разработки - в репозитории.

Многодорожечный монтаж Windows на Rust/Tauri/React/FFmpeg. Проект в разработке: проверяйте наличие готовой сборки и PROJECT_STATUS; исходники не равнозначны установщику.

[Сборки и релизы](https://github.com/zeter1/zeter-video-editor/releases) · [Инструкция и требования](https://github.com/zeter1/zeter-video-editor#readme) · [Что нового](https://github.com/zeter1/zeter-video-editor/blob/main/CHANGELOG.md)

### ZeTer Screen Recorder

**Для чего:** Запись экрана и звука, скриншоты, восстановление захвата.

Запись экрана и звука, скриншоты, управление записями. Windows x64; NVENC требует совместимой NVIDIA и драйвера, иначе используйте CPU. Перед важной записью проверьте звук.

[Сборки и релизы](https://github.com/zeter1/zeter-screen-recorder/releases) · [Инструкция и требования](https://github.com/zeter1/zeter-screen-recorder#readme) · [Что нового](https://github.com/zeter1/zeter-screen-recorder/blob/main/CHANGELOG.md)

### ZeTer Video Downloader

**Для чего:** Очередь загрузки и обработки видео и аудио.

Очередь загрузки видео/аудио, качество, субтитры при доступности и сетевые стратегии. Нужны доступ к источнику и право скачивать контент.

[Сборки и релизы](https://github.com/zeter1/ZeTer-Video-Downloader/releases) · [Инструкция и требования](https://github.com/zeter1/ZeTer-Video-Downloader#readme) · [Что нового](https://github.com/zeter1/ZeTer-Video-Downloader/blob/main/CHANGELOG.md)

### ZeTer Media Converter

**Для чего:** Конвертация, объединение и проверка медиарезультатов.

Windows 10/11 x64; видео в MP3 и объединение видео в MP4 через FFmpeg. Следите за свободным местом и правом записи.

[Сборки и релизы](https://github.com/zeter1/ZeTer-Media-Converter/releases) · [Инструкция и требования](https://github.com/zeter1/ZeTer-Media-Converter#readme) · [Что нового](https://github.com/zeter1/ZeTer-Media-Converter/blob/main/CHANGELOG.md)

## AI и речь

### ZeTer Video Translator

**Для чего:** Распознавание речи, перевод, озвучивание видео и создание субтитров с синхронизацией Pause Sync.

Локальное распознавание Whisper/TinyASR → экспорт ZIP-задания во внешний ИИ → импорт и проверка перевода → озвучка и/или субтитры. Озвучка на русском; другие целевые языки доступны для субтитров. TinyASR поддерживает EN/RU/UK. Доступ к внешней нейросети не входит в EXE.

[Сборки и релизы](https://github.com/zeter1/ZeTer-Video-Translator/releases) · [Инструкция и требования](https://github.com/zeter1/ZeTer-Video-Translator#readme) · [Что нового](https://github.com/zeter1/ZeTer-Video-Translator/blob/main/CHANGELOG.md)

### ZeTer VoiceFlow

**Для чего:** Локальная диктовка и вставка текста в активное окно Windows.

Диктовка, редактирование и вставка текста в Windows-приложения. Проверьте микрофон, модели и целевое окно; требования зависят от модели.

[Сборки и релизы](https://github.com/zeter1/ZeTer-VoiceFlow/releases) · [Инструкция и требования](https://github.com/zeter1/ZeTer-VoiceFlow#readme) · [Что нового](https://github.com/zeter1/ZeTer-VoiceFlow/blob/main/CHANGELOG.md)

### ZeTer Voice

**Для чего:** Озвучивание текстов и экспорт MP3 на Windows.

Синтез речи и экспорт MP3, Windows 10/11 x64. SAPI использует системные голоса, Silero работает локально после установки модели.

[Сборки и релизы](https://github.com/zeter1/ZeTer-Voice/releases) · [Инструкция и требования](https://github.com/zeter1/ZeTer-Voice#readme) · [Что нового](https://github.com/zeter1/ZeTer-Voice/blob/main/CHANGELOG.md)

## Рабочие приложения

### ZeTer OS

**Для чего:** Local-first рабочее пространство с окнами, задачами и файлами.

Рабочая оболочка с окнами и локальными данными, не замена Windows. Windows-версия требует WebView2 Runtime; браузерное и настольное хранилища раздельны. Используйте экспорт и резервные копии.

[Открыть в браузере](https://dkoles.com/zeteros/index.html) · [Сборки и релизы](https://github.com/zeter1/ZeTer-OS/releases) · [Исходники ZIP](https://github.com/zeter1/ZeTer-OS/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/ZeTer-OS#readme) · [Что нового](https://github.com/zeter1/ZeTer-OS/blob/main/CHANGELOG.md)

### BizPilot

**Для чего:** Local-first CRM, заказы, счета и прогноз денежного потока.

CRM и финансы малого бизнеса; данные сохраняются в текущем браузере. Серверной синхронизации нет; перед очисткой браузера экспортируйте ZIP через «Ваши данные».

[Открыть в браузере](https://dkoles.com/portfolio/bizpilot/index.html) · [Исходники ZIP](https://github.com/zeter1/BizPilot/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/BizPilot#readme) · [Что нового](https://github.com/zeter1/BizPilot/blob/main/CHANGELOG.md)

### Vacancy Parser Pro

**Для чего:** Агрегирование вакансий, фильтрация, дедупликация и экспорт.

Поиск вакансий, фильтрация, дедупликация, статистика и экспорт Excel. Доступность источников зависит от сети и сайтов.

[Сборки и релизы](https://github.com/zeter1/Vacancy-Parser-Pro/releases) · [Инструкция и требования](https://github.com/zeter1/Vacancy-Parser-Pro#readme) · [Что нового](https://github.com/zeter1/Vacancy-Parser-Pro/blob/main/CHANGELOG.md)

## Системные инструменты

### BSOD Investigator

**Для чего:** Расследование сбоев Windows с оценкой уверенности диагностических гипотез.

Диагностика дампов, событий Windows и драйверов с оценкой уверенности. Windows 10/11; следуйте инструкции по средствам отладки. Гипотеза не равна доказанной причине.

[Сборки и релизы](https://github.com/zeter1/BSOD-Investigator/releases) · [Инструкция и требования](https://github.com/zeter1/BSOD-Investigator#readme) · [Что нового](https://github.com/zeter1/BSOD-Investigator/blob/main/CHANGELOG.md)

### Windows PC Locker

**Для чего:** Блокировка Windows и предотвращение сна во время фоновых задач.

Блокировка Windows и предотвращение сна. Проверьте параметры питания и статус сборки: предрелиз не является стабильным выпуском.

[Сборки и релизы](https://github.com/zeter1/Windows-PC-Locker/releases) · [Инструкция и требования](https://github.com/zeter1/Windows-PC-Locker#readme) · [Что нового](https://github.com/zeter1/Windows-PC-Locker/blob/main/CHANGELOG.md)

## 3D и симуляции

### CYBER RACE

**Для чего:** 3D-гонки, автомобильный бой, AI-соперники и replay.

3D-гонки и автомобильные бои; WebGL, JavaScript, клавиатура, геймпад или экранное управление. При низкой частоте кадров снизьте графику.

[Играть в браузере](https://dkoles.com/Games/cyber-race/index.html) · [Исходники ZIP](https://github.com/zeter1/CYBER-RACE/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/CYBER-RACE#readme) · [Что нового](https://github.com/zeter1/CYBER-RACE/blob/main/CHANGELOG.md)

### ZAP ZONE

**Для чего:** Браузерный командный 3D FPS с AI-ботами.

Командный 3D-шутер 5×5 с ботами. Настольный браузер, клавиатура, мышь, WebGL и интернет для CDN.

[Играть в браузере](https://dkoles.com/Games/ZAP_ZONE/index.html) · [Исходники ZIP](https://github.com/zeter1/ZAP-ZONE/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/ZAP-ZONE#readme) · [Что нового](https://github.com/zeter1/ZAP-ZONE/blob/main/CHANGELOG.md)

### Forest Hunter

**Для чего:** 3D-игра с контрактами, развитием персонажа и боссом.

Охота, контракты, торговля, развитие персонажа и исследование 3D-мира. Нужен совместимый браузер с WebGL; управление в README.

[Играть в браузере](https://dkoles.com/Games/ForestHunter/index.html) · [Исходники ZIP](https://github.com/zeter1/ForestHunter/archive/refs/heads/main.zip) · [Инструкция и требования](https://github.com/zeter1/ForestHunter#readme) · [Что нового](https://github.com/zeter1/ForestHunter/blob/main/CHANGELOG.md)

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

**Где посмотреть изменения?** В CHANGELOG конкретного проекта. [История портфолио](CHANGELOG.md) описывает только изменения профиля.

**Что делать при сбое?** [Центр поддержки](SUPPORT.md) поможет подготовить диагностику.

**Можно ли использовать программы вместе?** Например, скачать разрешённый материал, перевести его и обработать результат. Это ручной сценарий, а не автоматическая интеграция.

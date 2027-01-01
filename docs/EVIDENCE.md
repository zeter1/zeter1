**Русский · [English](EVIDENCE_EN.md)**

[Профиль](../README.md) · [Каталог и руководства](../USER_GUIDE.md) · [Техническое портфолио](../REVIEW_GUIDE.md) · [Поддержка](../SUPPORT.md) · [Безопасность](../SECURITY.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/docs/evidence-ru-dark.svg">
  <img src="../assets/docs/evidence-ru-light.svg" alt="Инженерные решения" width="640">
</picture>

# Инженерные решения и качество разработки

**Содержание:** [Инженерные кейсы](#инженерные-кейсы) · [Подробные технические разборы](#подробные-технические-разборы) · [Исторический срез проверок](#исторический-срез-проверок)


[Атлас архитектуры](ARCHITECTURE_ATLAS.md) · [Карта технологий](TECHNOLOGY.md) · [Актуальный CI](STATUS.md)


Кейсы связывают задачу, решение, исходный код и наблюдаемую проверку. Ссылки на SHA - исторические доказательства, а не обещание текущего состояния. [Актуальный автоматически обновляемый отчёт](STATUS.md) показывает релизы и CI для последнего среза. [Инженерный подход](../ENGINEERING.md).

**Как читать:** проблема → решение → подтверждение → граница проверки.


## Инженерные кейсы

### Безопасное сохранение видео

Неполное копирование, нехватка места или конфликт имени не должны повреждать результат пользователя. В ZeTer Video Translator публикация отделена от подготовки и валидации кандидата; тесты моделируют ошибки копирования и коллизии на диске. В Screen Recorder проверяется сохранность исходных сегментов по SHA-256.

**Код и доказательства:** [ZeTer Video Translator - atomic publication](https://github.com/zeter1/ZeTer-Video-Translator/blob/fdcc0461ada5574478ded9e76d1d588976b16f3b/tests/test_atomic_video_publish.py) · [Screen Recorder - save safety](https://github.com/zeter1/zeter-screen-recorder/blob/7371ca3f011ade4e8bdbb5afc638fd7358b66da5/tests/verify_save_safety.py).

### Границы системы и побочные эффекты

В ZeTer VoiceFlow распознавание текста отделено от вставки в Windows через TextInsertionPort и VoiceActionPort. Текст фиксируется как доставленный только после успешного системного действия; основную логику можно проверять без микрофона и CUDA.

**Код и доказательства:** [ZeTer VoiceFlow - delivery ports](https://github.com/zeter1/ZeTer-VoiceFlow/blob/b6c11cf7971ccd3d04dc8a979c0854513870e766/docs/DELIVERY_PORTS.md).

### Корректность графики и состояния

В Photo Editor проверяются ICC-преобразования, реальные пиксели Chromium, Undo/Redo и изоляция документов во время фоновых операций. Границы ответственности контроллеров описаны отдельно от UI.

**Код и доказательства:** [Architecture boundaries](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/docs/architecture/BOUNDARIES.md) · [Color management tests](https://github.com/zeter1/ZeTer-Photo-Editor/blob/70c7a1f0e1c5b14d6d57e662cfff5c5e1a6dd684/tests/color-management.test.mjs) · [70c7a1f0](https://github.com/zeter1/ZeTer-Photo-Editor/actions/runs/48249765946).

### Воспроизводимая симуляция

В CYBER RACE тесты призрака лучшего круга проверяют интерполяцию при 30, 60 и 144 FPS, выбор лучшего результата и исключение некорректных заездов. Это проверки логики, а не утверждение о реальной производительности на любом GPU.

**Код и доказательства:** [CYBER RACE - lap ghost regression](https://github.com/zeter1/CYBER-RACE/blob/3cd24e2e11ac1cb344e6b6bf4e411e0a30b11b8a/tests/lap-ghost.mjs).

### Диагностика на основе доказательств

В BSOD Investigator данные дампов, Event Log и сведения о драйверах объединяются в структурированную модель с оценкой уверенности; диагностическая гипотеза не выдаётся за установленную причину сбоя. В BizPilot расчёт денежных потоков вынесен из UI.

**Код и доказательства:** [BSOD architecture](https://github.com/zeter1/BSOD-Investigator/blob/1f9f13d863bbac9d0f2185889ea35795c675b247/docs/ARCHITECTURE.md) · [BizPilot cash-flow engine](https://github.com/zeter1/BizPilot/blob/dbf46945bf313306fa56762b22a85bddfc5e007e/js/cashflow.js).

### Обмен переводом и субтитры

Текущий README Video Translator описывает локальное распознавание, экспорт ZIP-задания во внешний ИИ, проверку импорта и сборку озвучки или субтитров. Недостающие части можно экспортировать повторно. Это документированный процесс, не результат нового запуска тестов.

[README](https://github.com/zeter1/ZeTer-Video-Translator#readme) · [Actions](https://github.com/zeter1/ZeTer-Video-Translator/actions)

### Восстановление и диагностика

Media Converter описывает проверку медиарезультатов и диагностику FFmpeg/FFprobe. Для работы на конкретном оборудовании нужны отдельные проверки. [README](https://github.com/zeter1/ZeTer-Media-Converter#readme)

## Подробные технические разборы

Материалы привязаны к проверенным деревьям исходников; наличие теста не означает, что он был запущен при обновлении документации.

### ZeTer Video Translator: ZIP-обмен и проверка перевода

**Проблема:** Длинное видео необходимо разбивать на части без потери соответствия реплик.

**Решение:** Экспорт и импорт заданий, идентификаторы реплик и проверка полноты перед сборкой.

**Архитектура:** [Схема и исходники](ARCHITECTURE_ATLAS.md#zeter-video-translator)

**Материал для проверки:** [tests/test_chatgpt_zip_exchange.py](https://github.com/zeter1/ZeTer-Video-Translator/blob/2fdd9047ae3e60e020dc1797fa9403da8b03c582/tests/test_chatgpt_zip_exchange.py) · [Actions](https://github.com/zeter1/ZeTer-Video-Translator/actions)

**Ограничение:** Качество ответа внешней нейросети и синхронизация реального видео требуют отдельной проверки.

### ZeTer VoiceFlow: Безопасная вставка текста

**Проблема:** Распознанный текст не должен попадать в неожиданное окно.

**Решение:** Отделение распознавания от доставки текста; проверка целевого окна и системной вставки.

**Архитектура:** [Схема и исходники](ARCHITECTURE_ATLAS.md#zeter-voiceflow)

**Материал для проверки:** [tests/test_desktop_delivery.py](https://github.com/zeter1/ZeTer-VoiceFlow/blob/a5499365783744ced2f3302dc235b7c99341e380/tests/test_desktop_delivery.py) · [Actions](https://github.com/zeter1/ZeTer-VoiceFlow/actions)

**Ограничение:** Поведение конкретного приложения Windows и микрофона не гарантируется одним тестом.

### ZeTer Photo Editor: Границы редактирования

**Проблема:** Команды и фоновые операции могут конфликтовать с состоянием документа.

**Решение:** Контроллеры документа, композиция Canvas и ограничение ответственности по архитектурному контракту.

**Архитектура:** [Схема и исходники](ARCHITECTURE_ATLAS.md#zeter-photo-editor)

**Материал для проверки:** [docs/architecture/BOUNDARIES.md](https://github.com/zeter1/ZeTer-Photo-Editor/blob/fdc01e6606692cdb5769c3e0d8b36c748685fd29/docs/architecture/BOUNDARIES.md) · [Actions](https://github.com/zeter1/ZeTer-Photo-Editor/actions)

**Ограничение:** Архитектурный документ сам по себе не доказывает успешный тест или производительность.

### Forest Hunter: Разделение игровой логики

**Проблема:** Сложные игровые правила и рендеринг необходимо проверять отдельно.

**Решение:** Разделение игрового цикла, AI, правил боя и экономики.

**Архитектура:** [Схема и исходники](ARCHITECTURE_ATLAS.md#forest-hunter)

**Материал для проверки:** [docs/ARCHITECTURE.md](https://github.com/zeter1/ForestHunter/blob/87cc23d1bd4efd541499a8807843e8aa14a5c43d/docs/ARCHITECTURE.md) · [Actions](https://github.com/zeter1/ForestHunter/actions)

**Ограничение:** Реальные FPS, мышь и оборудование проверяются отдельно.

### ZeTer Screen Recorder: Восстановление записи

**Проблема:** При сбое захвата нельзя без проверки уничтожать исходные сегменты.

**Решение:** Отдельные проверки восстановления захвата и безопасности сохранения.

**Архитектура:** [Схема и исходники](ARCHITECTURE_ATLAS.md#zeter-screen-recorder)

**Материал для проверки:** [tests/verify_capture_recovery.py](https://github.com/zeter1/zeter-screen-recorder/blob/7aca3ea8f770fa9519c7e4d8f121e1c95a222cc8/tests/verify_capture_recovery.py) · [Actions](https://github.com/zeter1/zeter-screen-recorder/actions)

**Ограничение:** Проверка конкретного монитора, звука и драйвера требует реальной среды.

### ZeTer OS: Раздельное хранение состояния

**Проблема:** Браузер и настольная оболочка используют разные хранилища.

**Решение:** Явная граница состояния, резервное копирование и экспорт.

**Архитектура:** [Схема и исходники](ARCHITECTURE_ATLAS.md#zeter-os)

**Материал для проверки:** [docs/ARCHITECTURE.md](https://github.com/zeter1/ZeTer-OS/blob/4001f9a746af09715df9d1aed89cd8f09c1378f3/docs/ARCHITECTURE.md) · [Actions](https://github.com/zeter1/ZeTer-OS/actions)

**Ограничение:** Наличие схемы не доказывает восстановление всех пользовательских данных.

## Исторический срез проверок

Ниже - исторический срез GitHub Actions на **9 декабря 2026 года**. Для каждого из шести проектов успешный запуск совпадал с SHA ветки `main` на момент проверки. Ссылки ведут к конкретным запускам и их результатам, а не к общему бейджу.

#### ZeTer Photo Editor

**Успешный запуск / SHA:** [70c7a1f0](https://github.com/zeter1/ZeTer-Photo-Editor/actions/runs/48249765946)
**Выполненные проверки:** Chromium `file://`, PSD16/PSB32, Undo/Redo, изоляция и отмена операций

#### Zeter Video Editor

**Успешный запуск / SHA:** [9d171a06](https://github.com/zeter1/zeter-video-editor/actions/runs/47623334632)
**Выполненные проверки:** Rust и frontend tests, WebView2 E2E, A/V sync, debug bundle smoke

#### ZeTer Screen Recorder

**Успешный запуск / SHA:** [7371ca3f](https://github.com/zeter1/zeter-screen-recorder/actions/runs/47542304287)
**Выполненные проверки:** Python 3.12/3.13, архитектурные контракты, изолированные проверки

#### ZeTer Video Translator

**Успешный запуск / SHA:** [fdcc0461](https://github.com/zeter1/ZeTer-Video-Translator/actions/runs/43923984586)
**Выполненные проверки:** Компиляция и offline regression tests; упаковка в этом запуске пропущена

#### ZeTer OS

**Успешный запуск / SHA:** [761e3d29](https://github.com/zeter1/ZeTer-OS/actions/runs/48252379499)
**Выполненные проверки:** Регрессии конфиденциальности и верификация проекта; сборка EXE пропущена

#### CYBER RACE

**Успешный запуск / SHA:** [3cd24e2e](https://github.com/zeter1/CYBER-RACE/actions/runs/44522291028)
**Выполненные проверки:** Игровые контракты, seeded replay, проверка логики адаптивного качества


Для ZeTer VoiceFlow и BizPilot в просмотренной истории найдены успешные проверки более ранних ревизий:
[ZeTer VoiceFlow · 0f3a1847](https://github.com/zeter1/ZeTer-VoiceFlow/actions/runs/36166293436) · [BizPilot · 72e660e4](https://github.com/zeter1/BizPilot/actions/runs/41202316944).
Они не подтверждают текущий на дату среза код. Успешный CI не доказывает корректность всех сценариев, работу конкретного оборудования или соответствие скачанного EXE исходникам. Для актуального состояния проверяйте Actions, ветку, commit и состав выполненных jobs.

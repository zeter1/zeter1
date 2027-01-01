**Русский · [English](EVIDENCE_EN.md)**

[Профиль](../README.md) · [Каталог и руководства](../USER_GUIDE.md) · [Техническое портфолио](../REVIEW_GUIDE.md) · [Поддержка](../SUPPORT.md) · [Безопасность](../SECURITY.md) · [История](../CHANGELOG.md)

# Инженерные решения и качество разработки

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

## Исторический срез проверок

Ниже - исторический срез GitHub Actions на **9 декабря 2026 года**. Для каждого из шести проектов успешный запуск совпадал с SHA ветки `main` на момент проверки. Ссылки ведут к конкретным запускам и их результатам, а не к общему бейджу.

| Проект | Успешный запуск / SHA | Выполненные проверки |
| --- | --- | --- |
| ZeTer Photo Editor | [70c7a1f0](https://github.com/zeter1/ZeTer-Photo-Editor/actions/runs/48249765946) | Chromium `file://`, PSD16/PSB32, Undo/Redo, изоляция и отмена операций |
| Zeter Video Editor | [9d171a06](https://github.com/zeter1/zeter-video-editor/actions/runs/47623334632) | Rust и frontend tests, WebView2 E2E, A/V sync, debug bundle smoke |
| ZeTer Screen Recorder | [7371ca3f](https://github.com/zeter1/zeter-screen-recorder/actions/runs/47542304287) | Python 3.12/3.13, архитектурные контракты, изолированные проверки |
| ZeTer Video Translator | [fdcc0461](https://github.com/zeter1/ZeTer-Video-Translator/actions/runs/43923984586) | Компиляция и offline regression tests; упаковка в этом запуске пропущена |
| ZeTer OS | [761e3d29](https://github.com/zeter1/ZeTer-OS/actions/runs/48252379499) | Регрессии конфиденциальности и верификация проекта; сборка EXE пропущена |
| CYBER RACE | [3cd24e2e](https://github.com/zeter1/CYBER-RACE/actions/runs/44522291028) | Игровые контракты, seeded replay, проверка логики адаптивного качества |

Для ZeTer VoiceFlow и BizPilot в просмотренной истории найдены успешные проверки более ранних ревизий:
[ZeTer VoiceFlow · 0f3a1847](https://github.com/zeter1/ZeTer-VoiceFlow/actions/runs/36166293436) · [BizPilot · 72e660e4](https://github.com/zeter1/BizPilot/actions/runs/41202316944).
Они не подтверждают текущий на дату среза код. Успешный CI не доказывает корректность всех сценариев, работу конкретного оборудования или соответствие скачанного EXE исходникам. Для актуального состояния проверяйте Actions, ветку, commit и состав выполненных jobs.

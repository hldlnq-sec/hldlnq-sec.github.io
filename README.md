# HLDLNQ-SEC — Portfolio

Персональное портфолио в сфере информационной безопасности. Здесь собраны профиль, образование, технические направления, проекты и четыре варианта резюме.

## Разделы

- Профиль и образовательный путь
- Навыки, сгруппированные по пяти направлениям
- Четыре публичных проекта с переходами к исходному коду
- Учебная интерактивная консоль профиля
- Образование и сертификаты
- Четыре версии резюме в PDF с просмотром на странице и скачиванием
- Контакты

## Проекты

В портфолио представлены четыре репозитория:

1. [CTF Hub](https://github.com/hldlnq-sec/CTF-Hub)
2. [Information Source Entropy Calculation](https://github.com/hldlnq-sec/Information-source-entropy-calculation)
3. [Hamming Code Error Correction Verification](https://github.com/hldlnq-sec/Hamming-Code-Error-Correction-Verification)
4. [Applicant Tracking System](https://github.com/hldlnq-sec/Applicant-Tracking-System)

Репозиторий самого портфолио в подборку не входит. Схематичные превью служат визуальным сопровождением; ссылки ведут к исходникам и README проектов.

## Резюме

Раздел «Резюме» загружает PDF из публичного репозитория `hldlnq-sec/hldlnq-sec.github.io`. Основной путь — `documents/`; дополнительно поддерживается `assets/documents/`. Для каждого PDF выводится отдельная карточка с названием, открытием документа, скачиванием и раскрываемым предпросмотром прямо на странице.

Портфолио определяет основную ветку репозитория через GitHub API, затем проверяет обе папки. Файлы не копируются в этот исходный архив и не дублируются в репозитории сайта — они остаются в актуальном GitHub-репозитории. После добавления или замены PDF раздел обновится при следующей загрузке страницы.

## Локальный просмотр

Запустите локальный HTTP-сервер из корня репозитория:

```bash
python -m http.server 8000
```

Откройте `http://localhost:8000`. Для загрузки данных проектов и PDF требуется доступ браузера к публичному GitHub API.

## Перед публикацией

Проверьте личные данные и контакты в `js/script.js`. Убедитесь, что все четыре PDF предназначены для публичного распространения и не содержат незаполненных полей или конфиденциальной информации. Проверьте отображение на широком мониторе, планшете и телефоне.

## Navigation and visual structure

The main navigation is presented as a centered capsule. Its dark-green active marker moves between the section links and follows the visitor's scroll position. On smaller screens, the links open in a compact rounded menu.

Major section number/kicker strips have been removed. The content hierarchy is carried by the actual section headings, and the alternating white/soft-gray section backgrounds are retained. Terminal panels use a deep forest-green accent instead of bright neon green.

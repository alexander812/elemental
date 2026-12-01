# Поиск готовых курсов

`ui/CourseSearchView.tsx` — раздел «Грамматика» с карточкой «Простые времена» и раздел «Языковые тренажёры» с селектами уровня и языка (bottom sheet; Beginner по умолчанию, Elementary доступен), карточки с чекбоксами, общая «Загрузить» (sticky), `ConfirmSheet` замены дубликатов. `CourseSearchCard` задаёт одинаковый вид карточек обоих разделов.

Файлы: `store/index.ts` — `levelSelected`, `languageSelected`, `courseToggled`, `duplicatesCancelled`, `screenOpened`, `fetchCatalogFx` (загрузка JSON каталога; при открытии экрана сразу грузится Beginner), `loadCoursesFx` + `buildReadyCourses` (сборка курсов, уроков, заданий и карточек из пары языковых файлов), `$catalog`, `$selected`, `$duplicates`, `$level`, `$language`.

Внешние связи: `transport/catalog.ts` (`import.meta.glob`), `transport/structured.ts`, `courses/simple_tenses/course_simple_tenses.en.json`, `transport/courses.ts`, `features/lessons/store`, `features/sets/store`, `features/courses/store`, `features/theme/store`, `shared/ui/ConfirmSheet`, `shared/ui/Toast`, `lib/languages.ts`.

Оркестрация: код — встроенный `explore`. Контент и каталоги уровней (`app/src/courses/*.json`, `courses_<level>.json`) — skill `new-course` + агент `course-editor`.

Инварианты: карточки собираются попарно по индексу слов из двух языковых файлов; дубликат — по уровню + названию + языку курса; замена каскадно удаляет старые уроки и задания.

Структурный курс «Простые времена» всегда ru → en и не зависит от фильтров тренажёров. Его ключ выбора — `simple_tenses:en`; смена уровня сохраняет этот выбор. `loadCoursesFx` сначала проверяет дубликаты тренажёров (до подтверждения ничего не пишет), затем сохраняет тренажёры и загружает выбранный структурный курс через transport. Повторная загрузка сохраняет прогресс. Полные массивы результата общей загрузки обновляют stores курсов, уроков и заданий.

Установка готового курса теперь только регистрирует метаданные и `Course.source`; `buildReadyCourses` не читает JSON уроков и возвращает пустые lessons/sets. Контент загружается при открытии через `ready-content`/`ready-builders`. JSON структурного курса в UI не импортируется, для карточки есть маленький `transport/structured-metadata.ts`.

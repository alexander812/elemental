# Уроки (список и редактор)

`ui/LessonsView/index.tsx` — вкладка «Уроки»: шапка с меню курса (редактировать, удалить с каскадом), список уроков со свайпами и перетаскиванием, галочка «все тесты пройдены», полоса прогресса по пройденным заданиям, подсказки онбординга; `ui/LessonsView/components/LessonRow`; `ui/LessonCreateView.tsx` — создание/редактирование (имя, селект курса, язык курса только для отображения).

Файлы: `store/index.ts` — `fetchLessonsFx`, `createLessonFx`, `updateLessonFx`, `deleteLessonFx` (каскад: `transport/sets.deleteSetsByLesson`), `reorderLessonsFx`, `$lessons`.

Внешние связи: `features/courses/store`, `features/sets/store`, `features/course-search/store`, `features/onboarding/ui/useShakeHint`, `features/navigation/store`, `shared/ui/SwipeRow` (+ `useRowReorder`), `shared/ui/ConfirmSheet`, `shared/ui/InputWithVoice`, `transport/lessons`.

Оркестрация: разбор нескольких файлов — субагент `sets-explorer`.

Инварианты: урок наследует пару языков курса (`$userLangByLesson`/`$courseLangByLesson`) и не меняет её; базовый (первый) курс не удаляется; удаление урока каскадом удаляет задания и карточки.

`transport/lessons` читает runtime через `ready-content`: свои уроки из localStorage, готовые — только открытые в RAM. `ensureReadyCourseFx.doneData` обновляет `$lessons`; route gate загружает каталоговый курс до рендера экрана, а в структурном курсе «Простые времена» — метаданные списка или контент конкретного урока. Создание/перенос урока в готовый курс предварительно гидратирует назначение.

Для структурного курса список использует только манифест и краткие данные заданий. `ensureReadyLessonFx.doneData` обновляет уроки после загрузки конкретного урока; переносимый урок предварительно загружается в `transport/lessons.updateLesson`.

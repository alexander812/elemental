# Онбординг

`ui/OnboardingView.tsx` — полноэкранный экран поверх приложения (проп `variant`: `general` | `task` | `poliglot`): эмблема, печатающийся текст, проявляющиеся кнопки «Смотреть видео» (играет `GENERAL_VIDEO_ID` для `general`, `TASK_VIDEO_ID` для `task`, `POLIGLOT_VIDEO_ID` для `poliglot` прямо в оверлее, по окончании ролика — «Закрыть») и «Пропустить», крестик. `general` — первый запуск, `task` — первое открытие задания (экраны `set-intro`/`cards`), `poliglot` — первое открытие задания курса «Полиглот» (экраны `set-intro`/`cards`/`phrase-task`/`vocabulary-cards`, задание принадлежит курсу с `Course.source.kind = 'poliglot'`); после закрытия `general` всегда открывается экран курсов (`goToRoot`), навигация в базу знаний из онбординга убрана. `ui/useShakeHint.ts` / `ui/useDelayedShake.ts` — подсказки-shake (`shake.module.pcss`).

Файлы: `store/index.ts` — флаги `completed`/`hints` в `app.onboarding` (`$onboardingOpened`, `$onboardingHints`, `onboardingCompleted`, `hintShown`, тип `OnboardingHint`), флаг `completed` в `app.task-onboarding` (`$taskOnboardingOpened`, `taskOnboardingCompleted`) и флаг `completed` в `app.poliglot-onboarding` (`$poliglotOnboardingOpened`, `poliglotOnboardingCompleted`).

Внешние связи: `lib/storage.ts` (ключи `app.onboarding`, `app.task-onboarding`, `app.poliglot-onboarding`), `features/navigation/store`, `features/knowledge/videos.ts` (`GENERAL_VIDEO_ID`, `TASK_VIDEO_ID`, `POLIGLOT_VIDEO_ID`). Интеграция — `layouts/AppLayout.tsx` (`$appReady`, `$onboardingOpened`, `$taskOnboardingOpened`, `$poliglotOnboardingOpened`, `$courses`/`$lessons`/`$sets` для проверки курса, экраны `set-intro`/`cards`/`phrase-task`/`vocabulary-cards`).

Скилл: `new-onboarding` — канон фичи (UI + state в одной папке, печать текста, подсказки, валидатор); загружать для любых задач по онбордингу.

Инварианты: подсказки показываются один раз и помечаются в `app.onboarding`; пока онбординг открыт, он не пропускает взаимодействие с приложением; каждый вариант показывается один раз по своему ключу, `task` и `poliglot` — только после `general` (`!onboardingOpened`); для заданий Полиглота показывается только `poliglot`, общий `task` там не дублируется.

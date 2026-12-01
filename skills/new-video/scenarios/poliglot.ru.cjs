/**
 * Ролик «Полиглот: как учить фразы» (poliglot) — русский интерфейс.
 * Первый урок: загрузка курса, теория-матрица, слова в карточках, итоговый тест
 * на все три времени (будущее → настоящее → прошлое).
 *
 * Съёмка с чистого состояния: курс «Полиглот» добавляется через «Готовые курсы».
 * Онбординги (общий, заданий и Полиглота) в сиде завершены — ролик снимается без оверлеев.
 *
 * Публикация:
 *   node skills/new-video/engine/audio.cjs poliglot --trim=auto --poster=0.6 \
 *     --to=app/public/videos/ru
 */

const EN_VOICE = 'edge:en-US-GuyNeural';

module.exports = {
  name: 'poliglot',

  seed: {
    courses: [],
    lessons: [],
    sets: [],
    settings: {
      theme: 'dark',
      userLang: 'ru',
      learnAfterChecks: false,
      voiceCheckEnabled: true,
      writeCheckEnabled: false,
      debugMode: false,
      progressionEnabled: true,
    },
  },

  steps: [
    { wait: 900 },

    // --- Шаг 1: загрузка курса и первый урок ---
    {
      scene: { title: 'Шаг 1', text: 'Откроем первый урок «Полиглота».' },
      pause: 3200,
      say: 'Начнём с готового курса «Полиглот» — в нём шестнадцать уроков.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 700,
    },
    { tap: 'Добавить курс', pause: 1400 },
    {
      tap: 'Найти готовый',
      pause: 5300,
      say: 'Добавим его: откроем готовые курсы.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 600,
    },
    {
      tap: 'Полиглот English',
      pause: 5800,
      say: 'Отмечаем «Полиглот English» и загружаем.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 600,
    },
    { tap: 'Загрузить', pause: 2800 },
    {
      wait: 6000,
      say: 'Курс появился в списке. Открываем его.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 300,
    },
    { tap: 'Полиглот (Ru-En)', pause: 2800 },
    {
      tap: 'Как строить простые фразы',
      pause: 8000,
      say: 'Первый урок — «Как строить простые фразы». В нём пять заданий.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 600,
    },
    {
      tap: 'Утверждаем в настоящем',
      pause: 7600,
      say: 'Откроем первое задание. Каждое задание начинается с теории.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 600,
    },

    // --- Шаг 2: теория, слова и карточки ---
    {
      scene: { title: 'Шаг 2', text: 'Разберём теорию и выучим слова.' },
      pause: 6800,
      say: 'Столбцы — вопрос, утверждение и отрицание. Строки — будущее, настоящее и прошлое.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 700,
    },
    {
      tap: 'Далее',
      pause: 1800,
      say: 'На пересечении — готовая формула. Листайте страницы стрелками или свайпом.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 600,
    },
    { tap: 'Далее', pause: 1400 },
    { tap: 'Далее', pause: 1400 },
    { tap: 'Далее', pause: 1400 },
    { tap: 'Далее', pause: 1500 },
    {
      wait: 6400,
      say: 'Перед тестом — слова урока. Нажмём «Выучить».',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 300,
    },
    { tap: 'Выучить', pause: 1800 },
    {
      wait: 9000,
      say: 'Слова повторяются в карточках: свайп влево — выучено, вправо — оставить на потом.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 300,
    },
    { swipe: { target: 'I work', dir: 'left' }, pause: 1400 },
    { swipe: { target: 'She loves', dir: 'left' }, pause: 1400 },
    {
      back: true,
      pause: 6000,
      say: 'Возвращаемся к заданию — тест проверит эти слова.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 600,
    },
    { back: true, pause: 1800 },

    // --- Шаг 3: итоговый тест на три времени ---
    {
      scene: { title: 'Шаг 3', text: 'Соберём фразы в трёх временах.' },
      pause: 3000,
      say: 'Теперь итоговое задание урока — «Собираем общую схему».',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 700,
    },
    { tap: 'Собираем общую схему', pause: 3000 },
    {
      wait: 3200,
      say: 'В теории — помощники всех времён:',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 300,
    },
    {
      wait: 3800,
      say: 'do, does, did, will',
      voice: EN_VOICE,
      sayDelay: 300,
    },
    { tap: 'Далее', pause: 1800 },
    {
      wait: 6500,
      say: 'Перед тестом — девять фраз урока. Начинаем тест.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 300,
    },
    { tap: 'Начать тест', pause: 1800 },
    {
      wait: 16500,
      say: 'Собираем английскую фразу из слов. Порядок такой: местоимение, вспомогательный глагол, основной глагол. В утверждении вспомогательный глагол может отсутствовать. На ответ даётся три попытки.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 300,
    },

    // Будущее: Я буду любить? → Will I love?
    { tap: 'Will', pause: 1400 },
    { tap: 'I', pause: 1000 },
    { tap: 'love?', pause: 1000 },
    { tap: 'Проверить', pause: 2200 },
    // Ты будешь жить → You will live
    { tap: 'You', pause: 900 },
    { tap: 'will', pause: 900 },
    { tap: 'live', pause: 900 },
    { tap: 'Проверить', pause: 2200 },
    // Она не будет работать → She will not work
    { tap: 'She', pause: 900 },
    { tap: 'will', pause: 900 },
    { tap: 'not', pause: 900 },
    {
      tap: 'work',
      pause: 7000,
      say: 'В отрицании между вспомогательным глаголом и основным появляется отрицательная частица.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 600,
    },
    { tap: 'Проверить', pause: 2200 },

    // Настоящее: Мы открываем? → Do we open?
    {
      tap: 'Do',
      pause: 7200,
      say: 'В настоящем времени в вопросах и отрицаниях форма вспомогательного глагола зависит от местоимения.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 600,
    },
    { tap: 'we', pause: 900 },
    { tap: 'open?', pause: 900 },
    { tap: 'Проверить', pause: 2200 },
    // Он закрывает → He closes
    { tap: 'He', pause: 900 },
    { tap: 'closes', pause: 900 },
    { tap: 'Проверить', pause: 2200 },
    // Они не видят → They don’t see
    { tap: 'They', pause: 900 },
    { tap: 'don’t', pause: 900 },
    { tap: 'see', pause: 900 },
    { tap: 'Проверить', pause: 2200 },

    // Прошлое: Ты приходил? → Did you come?
    {
      tap: 'Did',
      pause: 9500,
      say: 'В прошлом времени в вопросах и отрицаниях вспомогательный глагол показывает прошедшее время, а основной глагол ставим в начальную форму.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 600,
    },
    { tap: 'you', pause: 900 },
    { tap: 'come?', pause: 900 },
    { tap: 'Проверить', pause: 2200 },
    // Она шла → She went
    { tap: 'She', pause: 900 },
    { tap: 'went', pause: 900 },
    { tap: 'Проверить', pause: 2200 },
    // Я не знал → I didn’t know
    { tap: 'I', pause: 900 },
    { tap: 'didn’t', pause: 900 },
    { tap: 'know', pause: 900 },
    { tap: 'Проверить', pause: 2200 },
    {
      wait: 8000,
      say: 'Задание пройдено: все фразы верны. Так же проходите остальные уроки.',
      voice: 'edge:ru-RU-DmitryNeural',
      sayDelay: 300,
    },
  ],
};

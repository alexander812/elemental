/**
 * English version of "Polyglot: learning phrases" — English UI, the same Russian→English
 * Polyglot course. First lesson: load the course, theory matrix, vocabulary flashcards,
 * then the final test across future, present and past.
 *
 * The lesson and task names stay Russian because Polyglot content is fixed ru → en.
 *
 * Publication:
 *   node skills/new-video/engine/audio.cjs poliglot --trim=auto --poster=0.6 \
 *     --to=app/public/videos/en
 */

module.exports = {
  name: 'poliglot',

  seed: {
    courses: [],
    lessons: [],
    sets: [],
    settings: {
      theme: 'dark',
      userLang: 'en',
      learnAfterChecks: false,
      voiceCheckEnabled: true,
      writeCheckEnabled: false,
      debugMode: false,
      progressionEnabled: true,
    },
  },

  steps: [
    { wait: 900 },

    // --- Step 1: load the course and open the first lesson ---
    {
      scene: { title: 'Step 1', text: 'Open the first Polyglot lesson.' },
      pause: 3200,
      say: "Let's start with the ready-made Polyglot course — it has sixteen lessons.",
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 700,
    },
    { tap: 'Add course', pause: 1400 },
    {
      tap: 'Find a ready-made course',
      pause: 4800,
      say: 'Add it from the ready-made courses.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },
    {
      tap: 'Poliglot English',
      pause: 5000,
      say: 'Select Polyglot English and load it.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },
    { tap: 'Load', pause: 2800 },
    {
      wait: 6000,
      say: 'The course is in your list. Open it.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 300,
    },
    { tap: 'Полиглот (Ru-En)', pause: 2800 },
    {
      tap: 'Как строить простые фразы',
      pause: 7300,
      say: 'The first lesson is “How to build simple phrases”. It has five tasks.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },
    {
      tap: 'Утверждаем в настоящем',
      pause: 7000,
      say: "Let's open the first task. Every task starts with theory.",
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },

    // --- Step 2: theory, vocabulary and flashcards ---
    {
      scene: { title: 'Step 2', text: 'Go through the theory and learn the words.' },
      pause: 5000,
      say: 'The columns are question, statement and negation. The rows are future, present and past.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 700,
    },
    {
      tap: 'Next',
      pause: 1800,
      say: 'At the intersection is a ready-made pattern. Swipe or use the arrows to move through the pages.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },
    { tap: 'Next', pause: 1400 },
    { tap: 'Next', pause: 1400 },
    { tap: 'Next', pause: 1400 },
    { tap: 'Next', pause: 1500 },
    {
      wait: 6400,
      say: 'Before the test comes the vocabulary. Tap “Learn”.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 300,
    },
    { tap: 'Learn', pause: 1800 },
    {
      wait: 9000,
      say: 'The words repeat as flashcards: swipe left to mark a word learned, right to keep it for later.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 300,
    },
    { swipe: { target: 'I work', dir: 'left' }, pause: 1400 },
    { swipe: { target: 'She loves', dir: 'left' }, pause: 1400 },
    {
      back: true,
      pause: 6000,
      say: 'Back to the task — the test will check these words.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },
    { back: true, pause: 1800 },

    // --- Step 3: the final test across three tenses ---
    {
      scene: { title: 'Step 3', text: 'Build phrases in all three tenses.' },
      pause: 3000,
      say: 'Now the final task of the lesson — “The complete Simple pattern”.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 700,
    },
    { tap: 'Собираем общую схему', pause: 3000 },
    {
      wait: 7000,
      say: 'The theory shows the helpers for all tenses: do, does, did and will.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 300,
    },
    { tap: 'Next', pause: 1800 },
    {
      wait: 6500,
      say: "Before the test there are nine phrases from the lesson. Let's start.",
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 300,
    },
    { tap: 'Start test', pause: 1800 },
    {
      wait: 7000,
      say: 'Build the English phrase from the words. You have three attempts per question.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 300,
    },

    // Future: Will I love?
    {
      tap: 'Will',
      pause: 1400,
      say: 'Future: Will I love?',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },
    { tap: 'I', pause: 1000 },
    { tap: 'love?', pause: 1000 },
    { tap: 'Check', pause: 2200 },
    // You will live
    { tap: 'You', pause: 900 },
    { tap: 'will', pause: 900 },
    { tap: 'live', pause: 900 },
    { tap: 'Check', pause: 2200 },
    // She will not work
    { tap: 'She', pause: 900 },
    { tap: 'will', pause: 900 },
    { tap: 'not', pause: 900 },
    { tap: 'work', pause: 900 },
    {
      tap: 'Check',
      pause: 4500,
      say: 'Future negation uses will not.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },

    // Present: Do we open?
    {
      tap: 'Do',
      pause: 1400,
      say: 'Present questions start with do or does.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },
    { tap: 'we', pause: 900 },
    { tap: 'open?', pause: 900 },
    { tap: 'Check', pause: 2200 },
    // He closes
    { tap: 'He', pause: 900 },
    { tap: 'closes', pause: 900 },
    { tap: 'Check', pause: 2200 },
    // They don’t see
    { tap: 'They', pause: 900 },
    { tap: 'don’t', pause: 900 },
    { tap: 'see', pause: 900 },
    {
      tap: 'Check',
      pause: 4500,
      say: "Present negation uses don't or doesn't.",
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },

    // Past: Did you come?
    {
      tap: 'Did',
      pause: 1400,
      say: 'Past questions start with did, and the verb goes back to its base form.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },
    { tap: 'you', pause: 900 },
    { tap: 'come?', pause: 900 },
    { tap: 'Check', pause: 2200 },
    // She went
    { tap: 'She', pause: 900 },
    { tap: 'went', pause: 900 },
    { tap: 'Check', pause: 2200 },
    // I didn’t know
    { tap: 'I', pause: 900 },
    { tap: 'didn’t', pause: 900 },
    { tap: 'know', pause: 900 },
    {
      tap: 'Check',
      pause: 5000,
      say: "Past negation uses didn't and the base form.",
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 600,
    },
    {
      wait: 8000,
      say: 'The task is complete — all phrases are correct. Use the same flow for the other lessons.',
      voice: 'edge:en-US-GuyNeural',
      sayDelay: 300,
    },
  ],
};

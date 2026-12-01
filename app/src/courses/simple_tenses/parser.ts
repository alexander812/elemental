import type {
  StructuredLessonData,
  StructuredLessonVerb,
  StructuredPage,
  StructuredPageData,
  StructuredQuestionPage,
  StructuredTask,
} from '../../lib/structured'

const buildMatrixQuestions = (verbs: StructuredLessonVerb[]): StructuredQuestionPage[] => {
  const total = verbs.length

  return verbs.map<StructuredQuestionPage>((verb, verbIndex) => {
    const subject = verb.subject === 'I' ? 'I' : verb.subject.toLowerCase()
    const helper = verb.thirdPersonSubject ? 'Does' : 'Do'
    const negative = verb.thirdPersonSubject ? 'doesn’t' : 'don’t'
    const present = verb.thirdPersonSubject ? verb.thirdPerson : verb.base
    const definitions = [
      {
        tense: 'будущее',
        form: 'вопрос',
        prompt: `${verb.subjectRu} ${verb.futureRu}?`,
        answer: ['Will', subject, `${verb.base}?`],
        extra: ['Did', `${verb.past}?`, `${verb.thirdPerson}?`],
      },
      {
        tense: 'будущее',
        form: 'утверждение',
        prompt: `${verb.subjectRu} ${verb.futureRu}`,
        answer: [verb.subject, 'will', verb.base],
        extra: [verb.past, verb.thirdPerson, 'did'],
      },
      {
        tense: 'будущее',
        form: 'отрицание',
        prompt: `${verb.subjectRu} не ${verb.futureRu}`,
        answer: [verb.subject, 'will', 'not', verb.base],
        extra: [verb.past, verb.thirdPerson, 'did'],
      },
      {
        tense: 'настоящее',
        form: 'вопрос',
        prompt: `${verb.subjectRu} ${verb.presentRu}?`,
        answer: [helper, subject, `${verb.base}?`],
        extra: [helper === 'Do' ? 'Does' : 'Do', `${verb.past}?`, `${verb.thirdPerson}?`],
      },
      {
        tense: 'настоящее',
        form: 'утверждение',
        prompt: `${verb.subjectRu} ${verb.presentRu}`,
        answer: [verb.subject, present],
        extra: [verb.thirdPersonSubject ? verb.base : verb.thirdPerson, verb.past, 'will'],
      },
      {
        tense: 'настоящее',
        form: 'отрицание',
        prompt: `${verb.subjectRu} не ${verb.presentRu}`,
        answer: [verb.subject, negative, verb.base],
        extra: [verb.thirdPersonSubject ? 'don’t' : 'doesn’t', verb.thirdPerson, verb.past],
      },
      {
        tense: 'прошлое',
        form: 'вопрос',
        prompt: `${verb.subjectRu} ${verb.pastRu}?`,
        answer: ['Did', subject, `${verb.base}?`],
        extra: ['Do', `${verb.past}?`, `${verb.thirdPerson}?`],
      },
      {
        tense: 'прошлое',
        form: 'утверждение',
        prompt: `${verb.subjectRu} ${verb.pastRu}`,
        answer: [verb.subject, verb.past],
        extra: [verb.base, verb.thirdPerson, 'will'],
      },
      {
        tense: 'прошлое',
        form: 'отрицание',
        prompt: `${verb.subjectRu} не ${verb.pastRu}`,
        answer: [verb.subject, 'didn’t', verb.base],
        extra: ['don’t', verb.past, verb.thirdPerson],
      },
    ]
    const definition = definitions[verbIndex]
    const words = [...new Set([...definition.answer, ...definition.extra])]
    const offset = (verbIndex % (words.length - 1)) + 1

    return {
      kind: 'question',
      title: `Тест ${verbIndex + 1} из ${total}`,
      prompt: definition.prompt,
      answer: definition.answer,
      bank: [...words.slice(offset), ...words.slice(0, offset)],
      hint: `${verb.base} — ${verb.meaning} · ${definition.tense} · ${definition.form}`,
    }
  })
}

const toPage = (page: StructuredPageData): StructuredPage => {
  switch (page.kind) {
    case 'theory':
      return page
    case 'question':
      return page
    case 'vocabulary':
      return page
    default:
      throw new Error('structured_invalid_page')
  }
}

export const parseStructuredLesson = (data: StructuredLessonData): StructuredTask[] =>
  data.tasks.map((task) => ({
    id: task.id,
    name: task.name,
    pages: [
      ...task.pages.map(toPage),
      ...(task.matrixQuestions ? buildMatrixQuestions(data.verbs) : []),
    ],
  }))

export type StructuredTable = {
  headers: string[]
  rows: string[][]
}

export type StructuredTheoryPage = {
  kind: 'theory'
  title: string
  paragraphs?: string[]
  examples?: string[]
  table?: StructuredTable
}

export type StructuredQuestionPage = {
  kind: 'question'
  title: string
  prompt: string
  answer: string[]
  bank: string[]
  hint?: string
}

export type StructuredVocabularyPage = {
  kind: 'vocabulary'
  title: string
  texts: Record<string, string>
  words: { original: string; translation: string }[]
}

export type StructuredPage =
  | StructuredTheoryPage
  | StructuredQuestionPage
  | StructuredVocabularyPage

export type StructuredTask = {
  id: string
  name: string
  pages: StructuredPage[]
}

export type StructuredLessonVerb = {
  base: string
  thirdPerson: string
  past: string
  meaning: string
  subject: string
  subjectRu: string
  thirdPersonSubject: boolean
  presentRu: string
  pastRu: string
  futureRu: string
}

export type StructuredPageData =
  | Omit<StructuredTheoryPage, 'kind'> & { kind: 'theory' }
  | (Omit<StructuredQuestionPage, 'kind'> & { kind: 'question' })
  | (Omit<StructuredVocabularyPage, 'kind'> & { kind: 'vocabulary' })

export type StructuredTaskData = {
  id: string
  name: string
  matrixQuestions?: boolean
  pages: StructuredPageData[]
}

export type StructuredLessonData = {
  name: string
  verbs: StructuredLessonVerb[]
  tasks: StructuredTaskData[]
}

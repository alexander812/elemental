import simpleTenses from '../courses/simple_tenses/course_simple_tenses.en.json'
import type { CardSet, Course, Lesson } from '../lib/types'
import type { StructuredLessonData } from '../lib/structured'
import { fetchCatalogCourse } from './catalog'
import { fetchStructuredVocabulary } from './structured-vocabulary'

export async function buildReadyContent(course: Course): Promise<{
  lessons: Lesson[]
  sets: CardSet[]
}> {
  const source = course.source
  if (!source) return { lessons: [], sets: [] }

  if (source.kind === 'structured') {
    return {
      lessons: simpleTenses.lessons.map((lesson) => ({
        id: `${course.id}:lesson:${lesson.id}`,
        courseId: course.id,
        name: lesson.name,
        order: lesson.order,
      })),
      // Lightweight task metadata keeps lesson counts and saved completion visible.
      sets: simpleTenses.lessons.flatMap((lesson) =>
        lesson.tasks.map((task, order) => ({
          id: `${course.id}:lesson:${lesson.id}:set:${task.id}`,
          lessonId: `${course.id}:lesson:${lesson.id}`,
          name: task.name,
          active: true,
          order,
          swapped: false,
          examPassed: false,
          texts: {},
          cards: [],
        }))
      ),
    }
  }

  const data = await fetchCatalogCourse(source.langFile)
  const userData =
    source.userLangFile === source.langFile ? data : await fetchCatalogCourse(source.userLangFile)
  const lessons: Lesson[] = []
  const sets: CardSet[] = []

  for (const [lessonIndex, lesson] of data.lessons.entries()) {
    const userLesson = userData.lessons[lessonIndex]
    const lessonId = `${course.id}:lesson:${lessonIndex}`
    lessons.push({
      id: lessonId,
      courseId: course.id,
      name: userLesson?.name || lesson.name,
      order: lessonIndex,
    })

    for (const [taskIndex, task] of lesson.tasks.entries()) {
      const userTask = userLesson?.tasks[taskIndex]
      const setId = `${lessonId}:set:${taskIndex}`
      const count = Math.min(userTask?.words.length ?? 0, task.words.length)
      const cards: CardSet['cards'] = []
      for (let cardIndex = 0; cardIndex < count; cardIndex += 1) {
        const original = userTask!.words[cardIndex].trim()
        const translation = task.words[cardIndex].trim()
        if (!original || !translation) continue
        const imageUrl = task.images?.[cardIndex] ?? userTask?.images?.[cardIndex]
        cards.push({
          id: `${setId}:card:${cardIndex}`,
          texts: { [course.userLang]: original, [course.lang]: translation },
          learned: false,
          deleted: false,
          voiceCheck: null,
          writeCheck: null,
          ...(imageUrl ? { imageUrl } : {}),
        })
      }
      const texts: CardSet['texts'] = {}
      if (userTask?.text) texts[course.userLang] = userTask.text
      if (task.text) texts[course.lang] = task.text
      sets.push({
        id: setId,
        lessonId,
        name: userTask?.name || task.name,
        active: true,
        order: taskIndex,
        swapped: false,
        examPassed: false,
        texts,
        cards,
      })
    }
  }
  return { lessons, sets }
}

const structuredFiles = import.meta.glob<string>(
  '../courses/simple_tenses/course_simple_tenses_*.en.json',
  {
    query: '?url',
    import: 'default',
    eager: true,
  }
)

export async function buildReadyLesson(course: Course, lessonId: string): Promise<CardSet[]> {
  const lesson = simpleTenses.lessons.find(
    (item) => `${course.id}:lesson:${item.id}` === lessonId
  )
  if (course.source?.kind !== 'structured' || !lesson) return []

  const url = structuredFiles[`../courses/simple_tenses/${lesson.file}`]
  if (!url) throw new Error('structured_lesson_not_found')

  const response = await fetch(url)
  if (!response.ok) throw new Error('structured_download_failed')

  const data = (await response.json()) as StructuredLessonData
  const { parseStructuredLesson } = await import('../courses/simple_tenses/parser')
  const tasks = parseStructuredLesson(data)
  const vocabulary = await fetchStructuredVocabulary(lesson.order, tasks.length)

  return tasks.map((task, order) => ({
    id: `${lessonId}:set:${task.id}`,
    lessonId,
    name: task.name,
    active: true,
    order,
    swapped: false,
    examPassed: false,
    texts: {},
    cards: [],
    phraseTask: {
      pages: task.pages.flatMap((page, index) =>
        page.kind === 'question' &&
        task.pages.findIndex((item) => item.kind === 'question') === index
          ? [vocabulary[order], page]
          : [page]
      ),
      pageIndex: 0,
      solved: [],
    },
  }))
}

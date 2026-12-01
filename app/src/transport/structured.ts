import type { Course } from '../lib/types'
import { uid } from '../lib/uid'
import { fetchCourses, replaceCourses } from './courses'
import { fetchLessons } from './lessons'
import { fetchSets } from './sets'
import { STRUCTURED_METADATA } from './structured-metadata'

export async function loadStructuredCourse() {
  const courses = await fetchCourses()
  const existing = courses.find((course) => course.source?.kind === 'structured')

  if (existing) {
    return {
      courses,
      lessons: await fetchLessons(),
      sets: await fetchSets(),
      courseId: existing.id,
      added: false,
    }
  }

  const course: Course = {
    id: uid(),
    ...STRUCTURED_METADATA,
    source: { kind: 'structured' },
    order: Math.max(-1, ...courses.map((item) => item.order)) + 1,
  }
  const savedCourses = await replaceCourses([...courses, course])

  return {
    courses: savedCourses,
    lessons: await fetchLessons(),
    sets: await fetchSets(),
    courseId: course.id,
    added: true,
  }
}


import type { Lesson } from "./curriculumTypes";

/**
 * Contextual navigation within a single topic.
 *
 * The supplied lessons must already be selected
 * by the appropriate curriculum visibility rules.
 */
export interface LessonNavigation {
  readonly lessons: readonly Lesson[];
  readonly currentLesson: Lesson;
  readonly currentPosition: number;
  readonly totalLessons: number;
  readonly previousLesson: Lesson | undefined;
  readonly nextLesson: Lesson | undefined;
}

/**
 * Builds ordered navigation for the current lesson
 * without modifying the supplied lesson collection.
 */
export function getLessonNavigation(
  lessons: readonly Lesson[],
  currentLessonId: string,
): LessonNavigation | undefined {
  const currentLesson = lessons.find(
    (lesson) => lesson.id === currentLessonId,
  );

  if (!currentLesson) {
    return undefined;
  }

  const orderedLessons = lessons
    .filter(
      (lesson) =>
        lesson.topicId === currentLesson.topicId,
    )
    .sort(
      (first, second) =>
        first.order - second.order,
    );

  const currentIndex = orderedLessons.findIndex(
    (lesson) => lesson.id === currentLessonId,
  );

  return {
    lessons: orderedLessons,
    currentLesson,
    currentPosition: currentIndex + 1,
    totalLessons: orderedLessons.length,
    previousLesson: orderedLessons[currentIndex - 1],
    nextLesson: orderedLessons[currentIndex + 1],
  };
}
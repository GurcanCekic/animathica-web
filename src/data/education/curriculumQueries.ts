
/**
 * Read-only curriculum query functions.
 *
 * These functions retrieve related curriculum records
 * from the local curriculum dataset.
 *
 * They do not perform publication authorization.
 * Synthetic and unpublished records must not be treated
 * as published educational content.
 */

import { curriculumData } from "./curriculumData";

import type {
  Curriculum,
  CurriculumEntity,
  Grade,
  Subject,
  Unit,
  Topic,
  Lesson,
  Resource,
} from "./curriculumTypes";

// --------------------------------------------------
// Shared ordering
// --------------------------------------------------

function sortByOrder<T extends CurriculumEntity>(
  items: readonly T[],
): T[] {
  return [...items].sort(
    (first, second) => first.order - second.order,
  );
}

// --------------------------------------------------
// Curriculum provenance
// --------------------------------------------------

export function getCurriculumById(
  curriculumId: string,
): Curriculum | undefined {
  return curriculumData.curricula.find(
    (curriculum) => curriculum.id === curriculumId,
  );
}

// --------------------------------------------------
// Grades
// --------------------------------------------------

export function getGrades(): Grade[] {
  return sortByOrder(curriculumData.grades);
}

export function getGradeBySlug(
  slug: string,
): Grade | undefined {
  return curriculumData.grades.find(
    (grade) => grade.slug === slug,
  );
}

// --------------------------------------------------
// Subjects
// --------------------------------------------------

export function getSubjectsByGradeId(
  gradeId: string,
): Subject[] {
  return sortByOrder(
    curriculumData.subjects.filter(
      (subject) => subject.gradeId === gradeId,
    ),
  );
}

export function getSubjectBySlug(
  gradeId: string,
  slug: string,
): Subject | undefined {
  return curriculumData.subjects.find(
    (subject) =>
      subject.gradeId === gradeId &&
      subject.slug === slug,
  );
}

// --------------------------------------------------
// Units
// --------------------------------------------------

export function getUnitsBySubjectId(
  subjectId: string,
): Unit[] {
  return sortByOrder(
    curriculumData.units.filter(
      (unit) => unit.subjectId === subjectId,
    ),
  );
}

export function getUnitBySlug(
  subjectId: string,
  slug: string,
): Unit | undefined {
  return curriculumData.units.find(
    (unit) =>
      unit.subjectId === subjectId &&
      unit.slug === slug,
  );
}

// --------------------------------------------------
// Topics
// --------------------------------------------------

export function getTopicsByUnitId(
  unitId: string,
): Topic[] {
  return sortByOrder(
    curriculumData.topics.filter(
      (topic) => topic.unitId === unitId,
    ),
  );
}

export function getTopicBySlug(
  unitId: string,
  slug: string,
): Topic | undefined {
  return curriculumData.topics.find(
    (topic) =>
      topic.unitId === unitId &&
      topic.slug === slug,
  );
}

// --------------------------------------------------
// Lessons
// --------------------------------------------------

export function getLessonsByTopicId(
  topicId: string,
): Lesson[] {
  return sortByOrder(
    curriculumData.lessons.filter(
      (lesson) => lesson.topicId === topicId,
    ),
  );
}

export function getLessonBySlug(
  topicId: string,
  slug: string,
): Lesson | undefined {
  return curriculumData.lessons.find(
    (lesson) =>
      lesson.topicId === topicId &&
      lesson.slug === slug,
  );
}

// --------------------------------------------------
// Educational resources
// --------------------------------------------------

export function getResourcesByLessonId(
  lessonId: string,
): Resource[] {
  return sortByOrder(
    curriculumData.resources.filter(
      (resource) => resource.lessonId === lessonId,
    ),
  );
}

/**
 * Explicitly selected demonstration curriculum.
 *
 * These functions expose only the synthetic records
 * approved for the current Animathica interface.
 *
 * Demonstration visibility is not publication
 * authorization.
 */

import type {
  CurriculumEntity,
  Grade,
  Subject,
  Unit,
  Topic,
  Lesson,
  Resource,
} from "./curriculumTypes";

import {
  getCurriculumById,
  getGradeBySlug,
  getSubjectsByGradeId,
  getUnitsBySubjectId,
  getTopicsByUnitId,
  getLessonsByTopicId,
  getResourcesByLessonId,
} from "./curriculumQueries";

// --------------------------------------------------
// Explicit demonstration selection
// --------------------------------------------------

const DEMO_CURRICULUM_ID = "curriculum-demo-01";
const DEMO_GRADE_ID = "grade-6";

const DEMO_SUBJECT_IDS: ReadonlySet<string> = new Set([
  "subject-6-math",
  "subject-6-science",
]);

const DEMO_UNIT_IDS: ReadonlySet<string> = new Set([
  "demo-math-unit-01",
  "demo-math-unit-02",
  "demo-science-unit-01",
  "demo-science-unit-02",
]);

const DEMO_TOPIC_IDS: ReadonlySet<string> = new Set([
  "demo-math-topic-01",
  "demo-math-topic-02",
  "demo-math-topic-03",
  "demo-math-topic-04",
  "demo-science-topic-01",
  "demo-science-topic-02",
  "demo-science-topic-03",
  "demo-science-topic-04",
]);

const DEMO_LESSON_IDS: ReadonlySet<string> = new Set([
  "demo-math-lesson-01",
  "demo-math-lesson-02",
  "demo-math-lesson-03",
  "demo-math-lesson-04",
  "demo-science-lesson-01",
  "demo-science-lesson-02",
  "demo-science-lesson-03",
  "demo-science-lesson-04",
]);

const DEMO_RESOURCE_IDS: ReadonlySet<string> = new Set([
  "demo-math-resource-01",
  "demo-math-resource-02",
  "demo-math-resource-03",
  "demo-math-resource-04",
  "demo-math-resource-05",
  "demo-math-resource-06",
  "demo-math-resource-07",
  "demo-math-resource-08",
  "demo-science-resource-01",
  "demo-science-resource-02",
  "demo-science-resource-03",
  "demo-science-resource-04",
  "demo-science-resource-05",
  "demo-science-resource-06",
  "demo-science-resource-07",
  "demo-science-resource-08",
]);

// --------------------------------------------------
// Shared demonstration safeguards
// --------------------------------------------------

function isSyntheticDraft(
  entity: CurriculumEntity,
): boolean {
  return (
    entity.isDemo &&
    entity.status === "draft"
  );
}

function hasValidDemoCurriculum(): boolean {
  const curriculum = getCurriculumById(
    DEMO_CURRICULUM_ID,
  );

  return (
    curriculum !== undefined &&
    curriculum.source === "synthetic" &&
    curriculum.isDemo &&
    curriculum.version === null &&
    curriculum.sourceUrl === null
  );
}

// --------------------------------------------------
// Grade selection
// --------------------------------------------------

export function getDemoGrade(): Grade | undefined {
  const grade = getGradeBySlug("6-sinif");

  if (
    !grade ||
    grade.id !== DEMO_GRADE_ID ||
    !isSyntheticDraft(grade) ||
    !hasValidDemoCurriculum()
  ) {
    return undefined;
  }

  return grade;
}

// --------------------------------------------------
// Subject selection
// --------------------------------------------------

export function getDemoSubjects(): Subject[] {
  const grade = getDemoGrade();

  if (!grade) {
    return [];
  }

  return getSubjectsByGradeId(grade.id).filter(
    (subject) =>
      DEMO_SUBJECT_IDS.has(subject.id) &&
      isSyntheticDraft(subject) &&
      subject.curriculumId === DEMO_CURRICULUM_ID,
  );
}

// --------------------------------------------------
// Unit selection
// --------------------------------------------------

export function getDemoUnits(
  subjectId: string,
): Unit[] {
  const subject = getDemoSubjects().find(
    (item) => item.id === subjectId,
  );

  if (!subject) {
    return [];
  }

  return getUnitsBySubjectId(subject.id).filter(
    (unit) =>
      DEMO_UNIT_IDS.has(unit.id) &&
      isSyntheticDraft(unit),
  );
}

// --------------------------------------------------
// Topic selection
// --------------------------------------------------

export function getDemoTopics(
  unitId: string,
): Topic[] {
  const unit = getDemoSubjects()
    .flatMap((subject) => getDemoUnits(subject.id))
    .find((item) => item.id === unitId);

  if (!unit) {
    return [];
  }

  return getTopicsByUnitId(unit.id).filter(
    (topic) =>
      DEMO_TOPIC_IDS.has(topic.id) &&
      isSyntheticDraft(topic),
  );
}

// --------------------------------------------------
// Lesson selection
// --------------------------------------------------

export function getDemoLessons(
  topicId: string,
): Lesson[] {
  const topic = getDemoSubjects()
    .flatMap((subject) => getDemoUnits(subject.id))
    .flatMap((unit) => getDemoTopics(unit.id))
    .find((item) => item.id === topicId);

  if (!topic) {
    return [];
  }

  return getLessonsByTopicId(topic.id).filter(
    (lesson) =>
      DEMO_LESSON_IDS.has(lesson.id) &&
      isSyntheticDraft(lesson),
  );
}

// --------------------------------------------------
// Resource selection
// --------------------------------------------------

export function getDemoResources(
  lessonId: string,
): Resource[] {
  const lesson = getDemoSubjects()
    .flatMap((subject) => getDemoUnits(subject.id))
    .flatMap((unit) => getDemoTopics(unit.id))
    .flatMap((topic) => getDemoLessons(topic.id))
    .find((item) => item.id === lessonId);

  if (!lesson) {
    return [];
  }

  return getResourcesByLessonId(lesson.id).filter(
    (resource) =>
      DEMO_RESOURCE_IDS.has(resource.id) &&
      isSyntheticDraft(resource) &&
      resource.provider === null &&
      resource.url === null,
  );
}


// --------------------------------------------------
// Route resolution contracts
// --------------------------------------------------

export interface DemoSubjectRoute {
  readonly grade: Grade;
  readonly subject: Subject;
}

export interface DemoUnitRoute
  extends DemoSubjectRoute {
  readonly unit: Unit;
}

export interface DemoTopicRoute
  extends DemoUnitRoute {
  readonly topic: Topic;
}

export interface DemoLessonRoute
  extends DemoTopicRoute {
  readonly lesson: Lesson;
}

// --------------------------------------------------
// Subject route resolution
// --------------------------------------------------

export function resolveDemoSubjectRoute(
  subjectSlug: string,
): DemoSubjectRoute | undefined {
  const grade = getDemoGrade();

  const subject = getDemoSubjects().find(
    (item) => item.slug === subjectSlug,
  );

  if (!grade || !subject) {
    return undefined;
  }

  return {
    grade,
    subject,
  };
}

// --------------------------------------------------
// Unit route resolution
// --------------------------------------------------

export function resolveDemoUnitRoute(
  subjectSlug: string,
  unitSlug: string,
): DemoUnitRoute | undefined {
  const subjectRoute = resolveDemoSubjectRoute(
    subjectSlug,
  );

  if (!subjectRoute) {
    return undefined;
  }

  const unit = getDemoUnits(
    subjectRoute.subject.id,
  ).find(
    (item) => item.slug === unitSlug,
  );

  if (!unit) {
    return undefined;
  }

  return {
    ...subjectRoute,
    unit,
  };
}

// --------------------------------------------------
// Topic route resolution
// --------------------------------------------------

export function resolveDemoTopicRoute(
  subjectSlug: string,
  unitSlug: string,
  topicSlug: string,
): DemoTopicRoute | undefined {
  const unitRoute = resolveDemoUnitRoute(
    subjectSlug,
    unitSlug,
  );

  if (!unitRoute) {
    return undefined;
  }

  const topic = getDemoTopics(
    unitRoute.unit.id,
  ).find(
    (item) => item.slug === topicSlug,
  );

  if (!topic) {
    return undefined;
  }

  return {
    ...unitRoute,
    topic,
  };
}


// --------------------------------------------------
// Lesson route resolution
// --------------------------------------------------

export function resolveDemoLessonRoute(
  subjectSlug: string,
  unitSlug: string,
  topicSlug: string,
  lessonSlug: string,
): DemoLessonRoute | undefined {
  const topicRoute = resolveDemoTopicRoute(
    subjectSlug,
    unitSlug,
    topicSlug,
  );

  if (!topicRoute) {
    return undefined;
  }

  const lesson = getDemoLessons(
    topicRoute.topic.id,
  ).find(
    (item) => item.slug === lessonSlug,
  );

  if (!lesson) {
    return undefined;
  }

  return {
    ...topicRoute,
    lesson,
  };
}


// --------------------------------------------------
// Static route parameter contracts
// --------------------------------------------------

export interface DemoUnitRouteParams {
  readonly subjectSlug: string;
  readonly unitSlug: string;
}

export interface DemoTopicRouteParams
  extends DemoUnitRouteParams {
  readonly topicSlug: string;
}

export interface DemoLessonRouteParams
  extends DemoTopicRouteParams {
  readonly lessonSlug: string;
}

// --------------------------------------------------
// Valid static unit route combinations
// --------------------------------------------------

export function getDemoUnitRouteParams():
  DemoUnitRouteParams[] {
  return getDemoSubjects().flatMap(
    (subject) =>
      getDemoUnits(subject.id).map(
        (unit) => ({
          subjectSlug: subject.slug,
          unitSlug: unit.slug,
        }),
      ),
  );
}

// --------------------------------------------------
// Valid static topic route combinations
// --------------------------------------------------

export function getDemoTopicRouteParams():
  DemoTopicRouteParams[] {
  return getDemoSubjects().flatMap(
    (subject) =>
      getDemoUnits(subject.id).flatMap(
        (unit) =>
          getDemoTopics(unit.id).map(
            (topic) => ({
              subjectSlug: subject.slug,
              unitSlug: unit.slug,
              topicSlug: topic.slug,
            }),
          ),
      ),
  );
}


// --------------------------------------------------
// Valid static lesson route combinations
// --------------------------------------------------

export function getDemoLessonRouteParams():
  DemoLessonRouteParams[] {
  return getDemoTopicRouteParams().flatMap(
    (topicParams) => {
      const topicRoute = resolveDemoTopicRoute(
        topicParams.subjectSlug,
        topicParams.unitSlug,
        topicParams.topicSlug,
      );

      if (!topicRoute) {
        return [];
      }

      return getDemoLessons(
        topicRoute.topic.id,
      ).map(
        (lesson) => ({
          ...topicParams,
          lessonSlug: lesson.slug,
        }),
      );
    },
  );
}
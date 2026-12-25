
/**
 * Animathica curriculum domain contracts.
 *
 * Grade → Subject → Unit → Topic → Lesson → Resource
 *
 * These contracts are independent of React components,
 * database infrastructure and external content providers.
 */

// --------------------------------------------------
// Editorial lifecycle
// --------------------------------------------------

export type EditorialStatus =
  | "draft"
  | "reviewed"
  | "published"
  | "archived";

// --------------------------------------------------
// Curriculum provenance
// --------------------------------------------------

export type CurriculumSource =
  | "synthetic"
  | "meb"
  | "animathica";

export interface Curriculum {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly source: CurriculumSource;
  readonly version: string | null;
  readonly sourceUrl: string | null;
  readonly isDemo: boolean;
}

// --------------------------------------------------
// Common curriculum entity
// --------------------------------------------------

export interface CurriculumEntity {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly order: number;
  readonly status: EditorialStatus;
  readonly isDemo: boolean;
}

// --------------------------------------------------
// Grade
// --------------------------------------------------

export interface Grade extends CurriculumEntity {
  readonly level: number;
}

// --------------------------------------------------
// Subject
// --------------------------------------------------

export interface Subject extends CurriculumEntity {
  readonly gradeId: string;
  readonly curriculumId: string;
}

// --------------------------------------------------
// Unit
// --------------------------------------------------

export interface Unit extends CurriculumEntity {
  readonly subjectId: string;
}

// --------------------------------------------------
// Topic
// --------------------------------------------------

export interface Topic extends CurriculumEntity {
  readonly unitId: string;
}

// --------------------------------------------------
// Lesson
// --------------------------------------------------

export interface Lesson extends CurriculumEntity {
  readonly topicId: string;
}

// --------------------------------------------------
// Educational resources
// --------------------------------------------------

export type ResourceType =
  | "video"
  | "pdf";

export type ResourceProvider =
  | "youtube"
  | "google-drive";

export interface Resource extends CurriculumEntity {
  readonly lessonId: string;
  readonly type: ResourceType;
  readonly provider: ResourceProvider | null;
  readonly url: string | null;
}

// --------------------------------------------------
// Curriculum data collection
// --------------------------------------------------

export interface CurriculumData {
  readonly curricula: readonly Curriculum[];
  readonly grades: readonly Grade[];
  readonly subjects: readonly Subject[];
  readonly units: readonly Unit[];
  readonly topics: readonly Topic[];
  readonly lessons: readonly Lesson[];
  readonly resources: readonly Resource[];
}
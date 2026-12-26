
/**
 * Curriculum integrity validation.
 *
 * Validates identifiers, parent relationships,
 * scoped slugs, ordering and synthetic content safety.
 *
 * This module does not modify curriculum records
 * or communicate with external services.
 */

import type {
  CurriculumData,
  CurriculumEntity,
} from "./curriculumTypes";

import {
  validateResourceUrl,
} from "./resourceUrlValidation";

export interface CurriculumValidationResult {
  readonly isValid: boolean;
  readonly errors: readonly string[];
}

// --------------------------------------------------
// Identifier validation
// --------------------------------------------------

function validateIdentifiers(
  items: readonly { readonly id: string }[],
  errors: string[],
): void {
  const identifiers = new Set<string>();

  for (const item of items) {
    if (!item.id.trim()) {
      errors.push("An empty record identifier was found.");
    }

    if (identifiers.has(item.id)) {
      errors.push(`Duplicate identifier: ${item.id}`);
    }

    identifiers.add(item.id);
  }
}

// --------------------------------------------------
// Common entity validation
// --------------------------------------------------

function validateEntities<T extends CurriculumEntity>(
  items: readonly T[],
  getParentId: (item: T) => string,
  errors: string[],
): void {
  const slugs = new Set<string>();
  const orders = new Set<string>();

  for (const item of items) {
    const parentId = getParentId(item);

    const slugKey = JSON.stringify([
      parentId,
      item.slug,
    ]);

    const orderKey = JSON.stringify([
      parentId,
      item.order,
    ]);

    if (!item.title.trim()) {
      errors.push(`Empty title: ${item.id}`);
    }

    if (!item.description.trim()) {
      errors.push(`Empty description: ${item.id}`);
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug)) {
      errors.push(
        `Invalid slug: ${item.id} (${item.slug})`,
      );
    }

    if (slugs.has(slugKey)) {
      errors.push(
        `Duplicate scoped slug: ${item.id} (${item.slug})`,
      );
    }

    slugs.add(slugKey);

    if (!Number.isInteger(item.order) || item.order < 1) {
      errors.push(
        `Invalid order: ${item.id} (${item.order})`,
      );
    }

    if (orders.has(orderKey)) {
      errors.push(
        `Duplicate scoped order: ${item.id} (${item.order})`,
      );
    }

    orders.add(orderKey);

    if (item.isDemo && item.status === "published") {
      errors.push(
        `Synthetic content cannot be published: ${item.id}`,
      );
    }
  }
}

// --------------------------------------------------
// Parent relationship validation
// --------------------------------------------------

function validateParent(
  childId: string,
  parentId: string,
  parentIds: ReadonlySet<string>,
  relationship: string,
  errors: string[],
): void {
  if (!parentIds.has(parentId)) {
    errors.push(
      `Invalid ${relationship}: ${childId} references ${parentId}`,
    );
  }
}

// --------------------------------------------------
// Main curriculum validator
// --------------------------------------------------

export function validateCurriculumData(
  data: CurriculumData,
): CurriculumValidationResult {
  const errors: string[] = [];

  // Validate globally unique identifiers.

  validateIdentifiers(
    [
      ...data.curricula,
      ...data.grades,
      ...data.subjects,
      ...data.units,
      ...data.topics,
      ...data.lessons,
      ...data.resources,
    ],
    errors,
  );

  // Validate common entity properties.

  validateEntities(
    data.grades,
    () => "root",
    errors,
  );

  validateEntities(
    data.subjects,
    (subject) => subject.gradeId,
    errors,
  );

  validateEntities(
    data.units,
    (unit) => unit.subjectId,
    errors,
  );

  validateEntities(
    data.topics,
    (topic) => topic.unitId,
    errors,
  );

  validateEntities(
    data.lessons,
    (lesson) => lesson.topicId,
    errors,
  );

  validateEntities(
    data.resources,
    (resource) => resource.lessonId,
    errors,
  );

  // Create parent identifier collections.

  const curriculumIds = new Set(
    data.curricula.map((item) => item.id),
  );

  const gradeIds = new Set(
    data.grades.map((item) => item.id),
  );

  const subjectIds = new Set(
    data.subjects.map((item) => item.id),
  );

  const unitIds = new Set(
    data.units.map((item) => item.id),
  );

  const topicIds = new Set(
    data.topics.map((item) => item.id),
  );

  const lessonIds = new Set(
    data.lessons.map((item) => item.id),
  );

  // Validate curriculum provenance.

  for (const curriculum of data.curricula) {
    if (
      curriculum.source === "synthetic" &&
      !curriculum.isDemo
    ) {
      errors.push(
        `Synthetic curriculum must be marked as demo: ${curriculum.id}`,
      );
    }

    if (
      curriculum.isDemo &&
      (
        curriculum.source !== "synthetic" ||
        curriculum.version !== null ||
        curriculum.sourceUrl !== null
      )
    ) {
      errors.push(
        `Invalid synthetic curriculum provenance: ${curriculum.id}`,
      );
    }
  }

  // Validate grade levels.

  const gradeLevels = new Set<number>();

  for (const grade of data.grades) {
    if (
      !Number.isInteger(grade.level) ||
      grade.level < 1
    ) {
      errors.push(
        `Invalid grade level: ${grade.id}`,
      );
    }

    if (gradeLevels.has(grade.level)) {
      errors.push(
        `Duplicate grade level: ${grade.level}`,
      );
    }

    gradeLevels.add(grade.level);
  }

  // Validate subject relationships.

  for (const subject of data.subjects) {
    validateParent(
      subject.id,
      subject.gradeId,
      gradeIds,
      "subject-grade relationship",
      errors,
    );

    validateParent(
      subject.id,
      subject.curriculumId,
      curriculumIds,
      "subject-curriculum relationship",
      errors,
    );
  }

  // Validate unit relationships.

  for (const unit of data.units) {
    validateParent(
      unit.id,
      unit.subjectId,
      subjectIds,
      "unit-subject relationship",
      errors,
    );
  }

  // Validate topic relationships.

  for (const topic of data.topics) {
    validateParent(
      topic.id,
      topic.unitId,
      unitIds,
      "topic-unit relationship",
      errors,
    );
  }

  // Validate lesson relationships.

  for (const lesson of data.lessons) {
    validateParent(
      lesson.id,
      lesson.topicId,
      topicIds,
      "lesson-topic relationship",
      errors,
    );
  }

  // Validate resource relationships and safety.

  for (const resource of data.resources) {
    validateParent(
      resource.id,
      resource.lessonId,
      lessonIds,
      "resource-lesson relationship",
      errors,
    );

    if (
      resource.isDemo &&
      (
        resource.provider !== null ||
        resource.url !== null
      )
    ) {
      errors.push(
        `Synthetic resource contains external information: ${resource.id}`,
      );
    }

    if (
      resource.provider !== null &&
      (
        (
          resource.type === "video" &&
          resource.provider !== "youtube"
        ) ||
        (
          resource.type === "pdf" &&
          resource.provider !== "google-drive"
        )
      )
    ) {
      errors.push(
        `Incompatible resource provider: ${resource.id}`,
      );
    }

    if (
      resource.status === "published" &&
      (
        resource.provider === null ||
        !resource.url?.trim()
      )
    ) {
      errors.push(
        `Published resource is incomplete: ${resource.id}`,
      );
    }

    // Validate every supplied external resource URL.

    if (resource.url !== null) {
      const urlValidation = validateResourceUrl(
        resource.type,
        resource.provider,
        resource.url,
      );

      if (!urlValidation.isValid) {
        errors.push(
          `Invalid resource URL: ${resource.id} (${urlValidation.error})`,
        );
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
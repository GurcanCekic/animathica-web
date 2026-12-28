
/**
 * Data integrity validation for Zihin Atölyesi.
 *
 * Validation checks structural and editorial consistency.
 * It does not authorize public visibility or verify
 * the educational correctness of challenge solutions.
 */

import type {
  EditorialStatus,
} from "./curriculumTypes";

import type {
  ChallengeCategoryIcon,
  MindWorkshopData,
  MindWorkshopEntity,
} from "./mindWorkshopTypes";


export interface MindWorkshopValidationResult {
  readonly isValid: boolean;
  readonly errors: readonly string[];
}


const validSlugPattern =
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/;


const validEditorialStatuses:
  ReadonlySet<EditorialStatus> = new Set([
    "draft",
    "reviewed",
    "published",
    "archived",
  ]);


const validCategoryIcons:
  ReadonlySet<ChallengeCategoryIcon> = new Set([
    "puzzle",
    "numbers",
    "eye",
    "pattern",
    "strategy",
    "brain",
  ]);


/**
 * Checks whether a value contains nonempty text.
 */
function isNonEmptyText(
  value: unknown,
): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0
  );
}


/**
 * Validates properties shared by categories and challenges.
 */
function validateEntity(
  entity: MindWorkshopEntity,
  entityType: "category" | "challenge",
  usedIds: Set<string>,
  errors: string[],
): void {
  const label = `${entityType}: ${entity.id}`;

  if (!isNonEmptyText(entity.id)) {
    errors.push(`Invalid ID (${label})`);
  } else if (usedIds.has(entity.id)) {
    errors.push(`Duplicate ID (${label})`);
  } else {
    usedIds.add(entity.id);
  }

  if (
    typeof entity.slug !== "string" ||
    !validSlugPattern.test(entity.slug)
  ) {
    errors.push(`Invalid slug (${label})`);
  }

  if (!isNonEmptyText(entity.title)) {
    errors.push(`Missing title (${label})`);
  }

  if (!isNonEmptyText(entity.description)) {
    errors.push(`Missing description (${label})`);
  }

  if (
    !Number.isInteger(entity.order) ||
    entity.order < 1
  ) {
    errors.push(`Invalid order (${label})`);
  }

  if (!validEditorialStatuses.has(entity.status)) {
    errors.push(`Invalid editorial status (${label})`);
  }

  if (typeof entity.isDemo !== "boolean") {
    errors.push(`Invalid demonstration flag (${label})`);
  }

  if (
    entity.isDemo === true &&
    entity.status === "published"
  ) {
    errors.push(
      `Synthetic entity cannot be published (${label})`,
    );
  }
}


/**
 * Registers a value within its uniqueness scope.
 */
function validateUniqueValue<T>(
  value: T,
  usedValues: Set<T>,
  errorMessage: string,
  errors: string[],
): void {
  if (usedValues.has(value)) {
    errors.push(errorMessage);
    return;
  }

  usedValues.add(value);
}


/**
 * Returns the uniqueness set associated with a parent ID.
 */
function getScopedValues<T>(
  scopes: Map<string, Set<T>>,
  parentId: string,
): Set<T> {
  const existingValues = scopes.get(parentId);

  if (existingValues) {
    return existingValues;
  }

  const newValues = new Set<T>();

  scopes.set(parentId, newValues);

  return newValues;
}


/**
 * Validates the complete workshop dataset.
 *
 * The original records and arrays remain unchanged.
 */
export function validateMindWorkshopData(
  data: MindWorkshopData,
): MindWorkshopValidationResult {
  const errors: string[] = [];

  const usedIds = new Set<string>();

  const categorySlugs = new Set<string>();
  const categoryOrders = new Set<number>();

  const challengeSlugsByCategory =
    new Map<string, Set<string>>();

  const challengeOrdersByCategory =
    new Map<string, Set<number>>();

  const categoriesById = new Map(
    data.categories.map(
      (category) => [category.id, category] as const,
    ),
  );


  // Validate categories.

  for (const category of data.categories) {
    validateEntity(
      category,
      "category",
      usedIds,
      errors,
    );

    validateUniqueValue(
      category.slug,
      categorySlugs,
      `Duplicate category slug: ${category.slug}`,
      errors,
    );

    validateUniqueValue(
      category.order,
      categoryOrders,
      `Duplicate category order: ${category.order}`,
      errors,
    );

    if (!validCategoryIcons.has(category.icon)) {
      errors.push(
        `Invalid category icon: ${category.id}`,
      );
    }
  }


  // Validate challenges.

  for (const challenge of data.challenges) {
    validateEntity(
      challenge,
      "challenge",
      usedIds,
      errors,
    );

    const parentCategory = categoriesById.get(
      challenge.categoryId,
    );

    if (!parentCategory) {
      errors.push(
        `Missing parent category: ${challenge.id}`,
      );
    } else if (
      parentCategory.isDemo !== challenge.isDemo
    ) {
      errors.push(
        `Demonstration flag mismatch: ${challenge.id}`,
      );
    }

    const scopedSlugs = getScopedValues(
      challengeSlugsByCategory,
      challenge.categoryId,
    );

    validateUniqueValue(
      challenge.slug,
      scopedSlugs,
      `Duplicate challenge slug in category: ${challenge.id}`,
      errors,
    );

    const scopedOrders = getScopedValues(
      challengeOrdersByCategory,
      challenge.categoryId,
    );

    validateUniqueValue(
      challenge.order,
      scopedOrders,
      `Duplicate challenge order in category: ${challenge.id}`,
      errors,
    );

    if (!isNonEmptyText(challenge.prompt)) {
      errors.push(
        `Missing challenge prompt: ${challenge.id}`,
      );
    }

    if (!isNonEmptyText(challenge.solution)) {
      errors.push(
        `Missing challenge solution: ${challenge.id}`,
      );
    }

    if (
      challenge.hint !== null &&
      !isNonEmptyText(challenge.hint)
    ) {
      errors.push(
        `Invalid challenge hint: ${challenge.id}`,
      );
    }
  }


  return {
    isValid: errors.length === 0,
    errors,
  };
}
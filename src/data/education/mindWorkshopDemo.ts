
/**
 * Explicit demonstration visibility policy for Zihin Atölyesi.
 *
 * Only approved synthetic draft records may be exposed
 * through the current public demonstration experience.
 *
 * This module does not implement production publication
 * or authenticated editorial preview.
 */

import {
  mindWorkshopData,
} from "./mindWorkshopData";

import {
  getMindWorkshopCategories,
  getMindWorkshopCategoryById,
  getMindWorkshopCategoryBySlug,
  getMindWorkshopChallenges,
  getMindWorkshopChallengeBySlug,
} from "./mindWorkshopQueries";

import type {
  MindWorkshopCategoryRoute,
  MindWorkshopChallengeRoute,
} from "./mindWorkshopQueries";

import type {
  Challenge,
  ChallengeCategory,
  MindWorkshopData,
  MindWorkshopEntity,
} from "./mindWorkshopTypes";


/**
 * Explicitly approved synthetic category identifiers.
 */
const demoCategoryIds: ReadonlySet<string> = new Set([
  "demo-mind-category-01",
  "demo-mind-category-02",
  "demo-mind-category-03",
  "demo-mind-category-04",
  "demo-mind-category-05",
  "demo-mind-category-06",
]);


/**
 * Explicitly approved synthetic challenge identifiers.
 */
const demoChallengeIds: ReadonlySet<string> = new Set([
  "demo-mind-challenge-01",
  "demo-mind-challenge-02",
  "demo-mind-challenge-03",
  "demo-mind-challenge-04",
  "demo-mind-challenge-05",
  "demo-mind-challenge-06",
  "demo-mind-challenge-07",
  "demo-mind-challenge-08",
  "demo-mind-challenge-09",
  "demo-mind-challenge-10",
  "demo-mind-challenge-11",
  "demo-mind-challenge-12",
]);


/**
 * Checks the common demonstration visibility conditions.
 */
function isAllowedDemoEntity(
  entity: MindWorkshopEntity,
  allowedIds: ReadonlySet<string>,
): boolean {
  return (
    allowedIds.has(entity.id) &&
    entity.isDemo === true &&
    entity.status === "draft"
  );
}


/**
 * Determines whether a category is eligible for
 * the public demonstration experience.
 */
export function isDemoCategoryVisible(
  category: ChallengeCategory,
): boolean {
  return isAllowedDemoEntity(
    category,
    demoCategoryIds,
  );
}


/**
 * Determines whether a challenge and its parent category
 * are eligible for the public demonstration experience.
 */
export function isDemoChallengeVisible(
  challenge: Challenge,
  data: MindWorkshopData = mindWorkshopData,
): boolean {
  if (
    !isAllowedDemoEntity(
      challenge,
      demoChallengeIds,
    )
  ) {
    return false;
  }

  const category = getMindWorkshopCategoryById(
    challenge.categoryId,
    data,
  );

  return (
    category !== undefined &&
    isDemoCategoryVisible(category)
  );
}


/**
 * Returns visible demonstration categories in order.
 */
export function getDemoMindWorkshopCategories(
  data: MindWorkshopData = mindWorkshopData,
): readonly ChallengeCategory[] {
  return getMindWorkshopCategories(data).filter(
    isDemoCategoryVisible,
  );
}


/**
 * Returns visible demonstration challenges belonging
 * to a visible parent category.
 */
export function getDemoMindWorkshopChallenges(
  categoryId: string,
  data: MindWorkshopData = mindWorkshopData,
): readonly Challenge[] {
  const category = getMindWorkshopCategoryById(
    categoryId,
    data,
  );

  if (
    !category ||
    !isDemoCategoryVisible(category)
  ) {
    return [];
  }

  return getMindWorkshopChallenges(
    categoryId,
    data,
  ).filter(
    (challenge) =>
      isDemoChallengeVisible(challenge, data),
  );
}


/**
 * Resolves a visible demonstration category route.
 */
export function resolveDemoMindWorkshopCategoryRoute(
  categorySlug: string,
  data: MindWorkshopData = mindWorkshopData,
): MindWorkshopCategoryRoute | undefined {
  const category = getMindWorkshopCategoryBySlug(
    categorySlug,
    data,
  );

  if (
    !category ||
    !isDemoCategoryVisible(category)
  ) {
    return undefined;
  }

  return {
    category,
  };
}


/**
 * Resolves a visible demonstration challenge route.
 *
 * Both the category and challenge must satisfy
 * the demonstration visibility policy.
 */
export function resolveDemoMindWorkshopChallengeRoute(
  categorySlug: string,
  challengeSlug: string,
  data: MindWorkshopData = mindWorkshopData,
): MindWorkshopChallengeRoute | undefined {
  const categoryRoute =
    resolveDemoMindWorkshopCategoryRoute(
      categorySlug,
      data,
    );

  if (!categoryRoute) {
    return undefined;
  }

  const challenge = getMindWorkshopChallengeBySlug(
    categoryRoute.category.id,
    challengeSlug,
    data,
  );

  if (
    !challenge ||
    !isDemoChallengeVisible(challenge, data)
  ) {
    return undefined;
  }

  return {
    ...categoryRoute,
    challenge,
  };
}


/**
 * Static route parameters for category pages.
 */
export interface MindWorkshopCategoryRouteParams {
  readonly categorySlug: string;
}


/**
 * Static route parameters for challenge detail pages.
 */
export interface MindWorkshopChallengeRouteParams
  extends MindWorkshopCategoryRouteParams {
  readonly challengeSlug: string;
}


/**
 * Generates route parameters for visible categories only.
 */
export function getDemoMindWorkshopCategoryRouteParams(
  data: MindWorkshopData = mindWorkshopData,
): MindWorkshopCategoryRouteParams[] {
  return getDemoMindWorkshopCategories(data).map(
    (category) => ({
      categorySlug: category.slug,
    }),
  );
}


/**
 * Generates route parameters for visible challenges
 * belonging to visible categories only.
 */
export function getDemoMindWorkshopChallengeRouteParams(
  data: MindWorkshopData = mindWorkshopData,
): MindWorkshopChallengeRouteParams[] {
  return getDemoMindWorkshopCategories(data).flatMap(
    (category) =>
      getDemoMindWorkshopChallenges(
        category.id,
        data,
      ).map(
        (challenge) => ({
          categorySlug: category.slug,
          challengeSlug: challenge.slug,
        }),
      ),
  );
}
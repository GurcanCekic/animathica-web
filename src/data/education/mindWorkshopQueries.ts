
/**
 * Data retrieval and relationship helpers for Zihin Atölyesi.
 *
 * These functions resolve records from the supplied dataset.
 * They do not authorize public visibility or publication.
 */

import {
  mindWorkshopData,
} from "./mindWorkshopData";

import type {
  Challenge,
  ChallengeCategory,
  MindWorkshopData,
} from "./mindWorkshopTypes";


/**
 * A resolved category route.
 */
export interface MindWorkshopCategoryRoute {
  readonly category: ChallengeCategory;
}


/**
 * A resolved challenge route with its parent category.
 */
export interface MindWorkshopChallengeRoute
  extends MindWorkshopCategoryRoute {
  readonly challenge: Challenge;
}


/**
 * Returns an ordered copy without modifying the source array.
 */
function sortByOrder<T extends { readonly order: number }>(
  items: readonly T[],
): T[] {
  return [...items].sort(
    (first, second) => first.order - second.order,
  );
}


/**
 * Returns all categories in their configured order.
 */
export function getMindWorkshopCategories(
  data: MindWorkshopData = mindWorkshopData,
): readonly ChallengeCategory[] {
  return sortByOrder(data.categories);
}


/**
 * Finds a category by its stable identifier.
 */
export function getMindWorkshopCategoryById(
  categoryId: string,
  data: MindWorkshopData = mindWorkshopData,
): ChallengeCategory | undefined {
  return data.categories.find(
    (category) => category.id === categoryId,
  );
}


/**
 * Finds a category by its URL slug.
 */
export function getMindWorkshopCategoryBySlug(
  categorySlug: string,
  data: MindWorkshopData = mindWorkshopData,
): ChallengeCategory | undefined {
  return data.categories.find(
    (category) => category.slug === categorySlug,
  );
}


/**
 * Returns ordered challenges belonging to an existing category.
 */
export function getMindWorkshopChallenges(
  categoryId: string,
  data: MindWorkshopData = mindWorkshopData,
): readonly Challenge[] {
  const category = getMindWorkshopCategoryById(
    categoryId,
    data,
  );

  if (!category) {
    return [];
  }

  return sortByOrder(
    data.challenges.filter(
      (challenge) =>
        challenge.categoryId === category.id,
    ),
  );
}


/**
 * Finds a challenge by its stable identifier.
 */
export function getMindWorkshopChallengeById(
  challengeId: string,
  data: MindWorkshopData = mindWorkshopData,
): Challenge | undefined {
  return data.challenges.find(
    (challenge) => challenge.id === challengeId,
  );
}


/**
 * Finds a challenge slug within an existing parent category.
 */
export function getMindWorkshopChallengeBySlug(
  categoryId: string,
  challengeSlug: string,
  data: MindWorkshopData = mindWorkshopData,
): Challenge | undefined {
  return getMindWorkshopChallenges(
    categoryId,
    data,
  ).find(
    (challenge) => challenge.slug === challengeSlug,
  );
}


/**
 * Resolves a category route from its URL slug.
 *
 * This is structural resolution, not public authorization.
 */
export function resolveMindWorkshopCategoryRoute(
  categorySlug: string,
  data: MindWorkshopData = mindWorkshopData,
): MindWorkshopCategoryRoute | undefined {
  const category = getMindWorkshopCategoryBySlug(
    categorySlug,
    data,
  );

  if (!category) {
    return undefined;
  }

  return {
    category,
  };
}


/**
 * Resolves a challenge route within its parent category.
 *
 * Challenges cannot resolve under an unrelated category.
 * Public visibility must be checked separately.
 */
export function resolveMindWorkshopChallengeRoute(
  categorySlug: string,
  challengeSlug: string,
  data: MindWorkshopData = mindWorkshopData,
): MindWorkshopChallengeRoute | undefined {
  const categoryRoute =
    resolveMindWorkshopCategoryRoute(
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

  if (!challenge) {
    return undefined;
  }

  return {
    ...categoryRoute,
    challenge,
  };
}
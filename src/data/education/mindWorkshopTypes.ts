
/**
 * Domain contracts for Animathica Zihin Atölyesi.
 *
 * Challenge content is independent of the grade-based
 * curriculum hierarchy.
 */

import type {
  EditorialStatus,
} from "./curriculumTypes";


/**
 * Supported challenge category icons.
 */
export type ChallengeCategoryIcon =
  | "puzzle"
  | "numbers"
  | "eye"
  | "pattern"
  | "strategy"
  | "brain";


/**
 * Common properties shared by workshop entities.
 */
export interface MindWorkshopEntity {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly order: number;
  readonly status: EditorialStatus;
  readonly isDemo: boolean;
}


/**
 * An ordered category containing related challenges.
 */
export interface ChallengeCategory
  extends MindWorkshopEntity {
  readonly icon: ChallengeCategoryIcon;
}


/**
 * An individual self-paced thinking challenge.
 *
 * Hints are optional.
 * Every challenge requires a prompt and a solution.
 */
export interface Challenge
  extends MindWorkshopEntity {
  readonly categoryId: string;
  readonly prompt: string;
  readonly hint: string | null;
  readonly solution: string;
}


/**
 * Complete flat dataset for Zihin Atölyesi.
 */
export interface MindWorkshopData {
  readonly categories:
    readonly ChallengeCategory[];

  readonly challenges:
    readonly Challenge[];
}

/**
 * Presentation contracts for reusable educational cards.
 *
 * These contracts describe the information required
 * by the user interface, independently of the
 * underlying educational content model.
 */

import type {
  EducationalCardIcon,
} from "@/data/education/demoContent";

export type EducationalCardAccent =
  | "mathematics"
  | "science"
  | "mind-workshop"
  | "neutral";

export interface EducationalCardItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: EducationalCardIcon;
  readonly categoryLabel: string;
  readonly footerLabel: string;
  readonly metadataLabel?: string;
  readonly accent?: EducationalCardAccent;
  readonly href?: string;
}
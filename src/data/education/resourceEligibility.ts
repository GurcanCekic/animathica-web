
import type {
  Resource,
} from "./curriculumTypes";

import {
  validateResourceUrl,
} from "./resourceUrlValidation";

/**
 * Determines resource-level eligibility for future
 * external resource activation.
 *
 * Eligibility does not authorize public access,
 * validate parent publication states, verify external
 * content availability or activate resource links.
 */

export type ResourceIneligibilityReason =
  | "synthetic-resource"
  | "unpublished-resource"
  | "invalid-resource-url";

export type ResourceEligibilityResult =
  | {
      readonly isEligible: true;
      readonly normalizedUrl: string;
    }
  | {
      readonly isEligible: false;
      readonly reason: ResourceIneligibilityReason;
    };

// --------------------------------------------------
// Resource-level eligibility
// --------------------------------------------------

export function getResourceEligibility(
  resource: Resource,
): ResourceEligibilityResult {
  if (resource.isDemo) {
    return {
      isEligible: false,
      reason: "synthetic-resource",
    };
  }

  if (resource.status !== "published") {
    return {
      isEligible: false,
      reason: "unpublished-resource",
    };
  }

  const urlValidation = validateResourceUrl(
    resource.type,
    resource.provider,
    resource.url,
  );

  if (!urlValidation.isValid) {
    return {
      isEligible: false,
      reason: "invalid-resource-url",
    };
  }

  return {
    isEligible: true,
    normalizedUrl: urlValidation.normalizedUrl,
  };
}
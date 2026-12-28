
import {
  resolveDemoMindWorkshopCategoryRoute,
  resolveDemoMindWorkshopChallengeRoute,
} from "./mindWorkshopDemo";


export type MindWorkshopRouteStatus =
  | "outside-scope"
  | "valid"
  | "invalid";


const mindWorkshopRootPath =
  "/tr/zihin-atolyesi";


export function validateMindWorkshopPathname(
  pathname: string,
): MindWorkshopRouteStatus {
  const normalizedPathname =
    pathname.replace(/\/+$/, "");

  if (
    normalizedPathname ===
    mindWorkshopRootPath
  ) {
    return "valid";
  }

  if (
    !normalizedPathname.startsWith(
      `${mindWorkshopRootPath}/`,
    )
  ) {
    return "outside-scope";
  }

  const relativePath =
    normalizedPathname.slice(
      mindWorkshopRootPath.length + 1,
    );

  const segments = relativePath.split("/");

  if (
    segments.some(
      (segment) => segment.length === 0,
    )
  ) {
    return "invalid";
  }

  const [categorySlug, challengeSlug] =
    segments;

  switch (segments.length) {
    case 1:
      return resolveDemoMindWorkshopCategoryRoute(
        categorySlug,
      )
        ? "valid"
        : "invalid";

    case 2:
      return resolveDemoMindWorkshopChallengeRoute(
        categorySlug,
        challengeSlug,
      )
        ? "valid"
        : "invalid";

    default:
      return "invalid";
  }
}
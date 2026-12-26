
import {
  getDemoGrade,
  resolveDemoSubjectRoute,
  resolveDemoUnitRoute,
  resolveDemoTopicRoute,
  resolveDemoLessonRoute,
} from "./curriculumDemo";

export type CurriculumRouteStatus =
  | "outside-scope"
  | "valid"
  | "invalid";

const CURRICULUM_ROOT = "/tr/dersler";

/**
 * Validates educational pathnames against the
 * approved demonstration curriculum.
 *
 * This function does not perform redirects,
 * render pages or depend on Next.js.
 */
export function validateCurriculumPathname(
  pathname: string,
): CurriculumRouteStatus {
  const normalizedPathname =
    pathname.replace(/\/+$/, "") || "/";

  if (normalizedPathname === CURRICULUM_ROOT) {
    return "valid";
  }

  if (
    !normalizedPathname.startsWith(
      `${CURRICULUM_ROOT}/`,
    )
  ) {
    return "outside-scope";
  }

  const segments = normalizedPathname
    .slice(CURRICULUM_ROOT.length + 1)
    .split("/");

  if (segments.some((segment) => segment === "")) {
    return "invalid";
  }

  const [
    gradeSlug,
    subjectSlug,
    unitSlug,
    topicSlug,
    lessonSlug,
  ] = segments;

  const grade = getDemoGrade();

  if (!grade || grade.slug !== gradeSlug) {
    return "invalid";
  }

  switch (segments.length) {
    case 2:
      return resolveDemoSubjectRoute(subjectSlug)
        ? "valid"
        : "invalid";

    case 3:
      return resolveDemoUnitRoute(
        subjectSlug,
        unitSlug,
      )
        ? "valid"
        : "invalid";

    case 4:
      return resolveDemoTopicRoute(
        subjectSlug,
        unitSlug,
        topicSlug,
      )
        ? "valid"
        : "invalid";

    case 5:
      return resolveDemoLessonRoute(
        subjectSlug,
        unitSlug,
        topicSlug,
        lessonSlug,
      )
        ? "valid"
        : "invalid";

    default:
      return "invalid";
  }
}

import { notFound } from "next/navigation";

import EducationalDestination from "./EducationalDestination";
import CurriculumNotice from "./CurriculumNotice";
import LessonNavigation from "./LessonNavigation";
import LessonResources from "./LessonResources";

import { getSubjectPresentation } from "./curriculumPresentation";

import {
  getDemoLessons,
  getDemoResources,
  resolveDemoLessonRoute,
  type DemoLessonRouteParams,
} from "@/data/education/curriculumDemo";

import { getLessonNavigation } from "@/data/education/lessonNavigation";

export default function CurriculumLessonPage({
  subjectSlug,
  unitSlug,
  topicSlug,
  lessonSlug,
}: DemoLessonRouteParams) {
  const route = resolveDemoLessonRoute(
    subjectSlug,
    unitSlug,
    topicSlug,
    lessonSlug,
  );

  if (!route) {
    notFound();
  }

  const {
    grade,
    subject,
    unit,
    topic,
    lesson,
  } = route;

  const presentation = getSubjectPresentation(
    subject.id,
  );

  if (!presentation) {
    notFound();
  }

  const navigation = getLessonNavigation(
    getDemoLessons(topic.id),
    lesson.id,
  );

  if (!navigation) {
    notFound();
  }

  const resources = getDemoResources(
    lesson.id,
  );

  const subjectLabel =
    `${grade.title} ${subject.title}`;

  const subjectHref =
    `/tr/dersler/${grade.slug}/${subject.slug}`;

  const unitHref =
    `${subjectHref}/${unit.slug}`;

  const topicHref =
    `${unitHref}/${topic.slug}`;

  const lessonNumber = String(
    navigation.currentPosition,
  ).padStart(2, "0");

  return (
    <EducationalDestination
      accent={presentation.accent}
      environment="neutral"
      eyebrow={
        `${subjectLabel} · Ders ${lessonNumber}`
          .toLocaleUpperCase("tr-TR")
      }
      title={lesson.title}
      description={lesson.description}
      breadcrumbs={[
        {
          label: "Ana Sayfa",
          href: "/",
        },
        {
          label: "Dersler",
          href: "/tr/dersler",
        },
        {
          label: subjectLabel,
          href: subjectHref,
        },
        {
          label: unit.title,
          href: unitHref,
        },
        {
          label: topic.title,
          href: topicHref,
        },
        {
          label: lesson.title,
        },
      ]}
    >
      <LessonResources
        resources={resources}
      />

      <LessonNavigation
        navigation={navigation}
        topicTitle={topic.title}
        topicHref={topicHref}
      />

      <CurriculumNotice />
    </EducationalDestination>
  );
}
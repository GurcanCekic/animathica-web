
import { notFound } from "next/navigation";

import EducationalDestination from "./EducationalDestination";
import CurriculumNotice from "./CurriculumNotice";
import LessonList from "./LessonList";

import type { LessonListItem } from "./LessonList";

import { getSubjectPresentation } from "./curriculumPresentation";

import {
  resolveDemoTopicRoute,
  resolveDemoLessonRoute,
  getDemoLessons,
  getDemoResources,
} from "@/data/education/curriculumDemo";

interface CurriculumTopicPageProps {
  readonly subjectSlug: string;
  readonly unitSlug: string;
  readonly topicSlug: string;
}

export default function CurriculumTopicPage({
  subjectSlug,
  unitSlug,
  topicSlug,
}: CurriculumTopicPageProps) {
  const route = resolveDemoTopicRoute(
    subjectSlug,
    unitSlug,
    topicSlug,
  );

  if (!route) {
    notFound();
  }

  const {
    grade,
    subject,
    unit,
    topic,
  } = route;

  const presentation = getSubjectPresentation(
    subject.id,
  );

  if (!presentation) {
    notFound();
  }

  const lessons = getDemoLessons(topic.id);

  const topicHref =
    `/tr/dersler/${grade.slug}/${subject.slug}/${unit.slug}/${topic.slug}`;

  const items: LessonListItem[] = lessons.map(
    (lesson) => {
      const resources = getDemoResources(
        lesson.id,
      );

      const lessonRoute = resolveDemoLessonRoute(
        subject.slug,
        unit.slug,
        topic.slug,
        lesson.slug,
      );

      return {
        lesson,
        resourceTypes: resources.map(
          (resource) => resource.type,
        ),
        href: lessonRoute
          ? `${topicHref}/${lesson.slug}`
          : undefined,
      };
    },
  );


  const subjectLabel =
    `${grade.title} ${subject.title}`;

  const subjectHref =
    `/tr/dersler/${grade.slug}/${subject.slug}`;

  const unitHref =
    `${subjectHref}/${unit.slug}`;

  const topicNumber = String(
    topic.order,
  ).padStart(2, "0");

  const eyebrow =
    `${subjectLabel} · Konu ${topicNumber}`
      .toLocaleUpperCase("tr-TR");

  return (
    <EducationalDestination
      accent={presentation.accent}
      environment="neutral"
      title={topic.title}
      eyebrow={eyebrow}
      description={topic.description}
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
        },
      ]}
    >
      <LessonList
        title="Dersleri Keşfet"
        description="Bu konudaki dersleri incele."
        items={items}
      />

      <CurriculumNotice />
    </EducationalDestination>
  );
}

import { notFound } from "next/navigation";

import EducationalDestination from
  "./EducationalDestination";

import EducationalGrid from
  "./EducationalGrid";

import CurriculumNotice from
  "./CurriculumNotice";

import type {
  EducationalCardItem,
} from "./educationalCardTypes";

import {
  getSubjectPresentation,
  getTopicIcon,
} from "./curriculumPresentation";

import {
  resolveDemoUnitRoute,
  getDemoTopics,
  getDemoLessons,
} from "@/data/education/curriculumDemo";

interface CurriculumUnitPageProps {
  readonly subjectSlug: string;
  readonly unitSlug: string;
}

export default function CurriculumUnitPage({
  subjectSlug,
  unitSlug,
}: CurriculumUnitPageProps) {
  const route = resolveDemoUnitRoute(
    subjectSlug,
    unitSlug,
  );

  if (!route) {
    notFound();
  }

  const { grade, subject, unit } = route;

  const presentation = getSubjectPresentation(
    subject.id,
  );

  if (!presentation) {
    notFound();
  }

  const topics = getDemoTopics(unit.id);


  const items: EducationalCardItem[] = topics.map(
    (topic) => {
      const lessonCount = getDemoLessons(topic.id).length;

      const topicNumber = String(
        topic.order,
      ).padStart(2, "0");

      return {
        id: topic.id,
        title: topic.title,
        description: topic.description,
        icon: getTopicIcon(topic.id),
        categoryLabel: `Konu ${topicNumber}`,
        metadataLabel: `${lessonCount} ders`,
        footerLabel: "Konuyu Keşfet",
        accent: presentation.accent,
        href:
          `/tr/dersler/${grade.slug}/${subject.slug}` +
          `/${unit.slug}/${topic.slug}`,
      };
    },
  );

  const subjectLabel =
    `${grade.title} ${subject.title}`;

  const subjectHref =
    `/tr/dersler/${grade.slug}/${subject.slug}`;

  const unitNumber = String(
    unit.order,
  ).padStart(2, "0");

  const eyebrow =
    `${subjectLabel} · Ünite ${unitNumber}`
      .toLocaleUpperCase("tr-TR");

  return (
    <EducationalDestination
      islandId={presentation.islandId}
      accent={presentation.accent}
      environment="focused"
      title={unit.title}
      eyebrow={eyebrow}
      description={unit.description}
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
        },
      ]}
    >
      <EducationalGrid
        title="Konuları Keşfet"
        description="Bu ünitedeki konuları keşfet."
        items={items}
      />

      <CurriculumNotice />
    </EducationalDestination>
  );
}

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
  getUnitIcon,
} from "./curriculumPresentation";

import {
  resolveDemoSubjectRoute,
  getDemoUnits,
  getDemoTopics,
} from "@/data/education/curriculumDemo";

interface CurriculumSubjectPageProps {
  readonly subjectSlug: string;
}

export default function CurriculumSubjectPage({
  subjectSlug,
}: CurriculumSubjectPageProps) {
  const route = resolveDemoSubjectRoute(
    subjectSlug,
  );

  if (!route) {
    notFound();
  }

  const { grade, subject } = route;

  const presentation = getSubjectPresentation(
    subject.id,
  );

  if (!presentation) {
    notFound();
  }

  const units = getDemoUnits(subject.id);

  const items: EducationalCardItem[] = units.map(
    (unit) => {
      const topicCount = getDemoTopics(
        unit.id,
      ).length;

      const unitNumber = String(
        unit.order,
      ).padStart(2, "0");
      
      return {
        id: unit.id,
        title: unit.title,
        description: unit.description,
        icon: getUnitIcon(unit.id),
        categoryLabel: `Ünite ${unitNumber}`,
        metadataLabel: `${topicCount} konu`,
        footerLabel: "Üniteyi Keşfet",
        accent: presentation.accent,
        href:
          `/tr/dersler/${grade.slug}/${subject.slug}/${unit.slug}`,
      };

    },
  );

  const subjectLabel =
    `${grade.title} ${subject.title}`;

  return (
    <EducationalDestination
      islandId={presentation.islandId}
      accent={presentation.accent}
      environment="island"
      title={presentation.title}
      eyebrow={
        `${grade.title} · ${subject.title}`
          .toLocaleUpperCase("tr-TR")
      }
      description={presentation.description}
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
        },
      ]}
    >
      <EducationalGrid
        title="Üniteleri Keşfet"
        description="Keşfetmek istediğin üniteyi seç."
        items={items}
      />

      <CurriculumNotice />
    </EducationalDestination>
  );
}
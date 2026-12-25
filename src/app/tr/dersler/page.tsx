
import type { Metadata } from "next";

import EducationalDestination from
  "@/components/education/EducationalDestination";

import EducationalGrid from
  "@/components/education/EducationalGrid";

import CurriculumNotice from
  "@/components/education/CurriculumNotice";

import type {
  EducationalCardItem,
} from "@/components/education/educationalCardTypes";

import {
  getSubjectPresentation,
} from "@/components/education/curriculumPresentation";

import {
  getDemoGrade,
  getDemoSubjects,
} from "@/data/education/curriculumDemo";

export const metadata: Metadata = {
  title: "Dersler | Animathica",
  description:
    "Animathica ile matematik ve fen bilimleri dünyasını keşfet.",
};

export default function LessonsPage() {
  const grade = getDemoGrade();

  const subjects = getDemoSubjects();

  const items: EducationalCardItem[] = [];

  if (grade) {
    for (const subject of subjects) {
      const presentation = getSubjectPresentation(
        subject.id,
      );

      if (!presentation) {
        continue;
      }

      items.push({
        id: subject.id,
        title: subject.title,
        description: subject.description,
        icon: presentation.icon,
        categoryLabel: grade.title,
        footerLabel: "Dersi Keşfet",
        accent: presentation.accent,
        href:
          `/tr/dersler/${grade.slug}/${subject.slug}`,
      });
    }
  }

  return (
    <EducationalDestination
      eyebrow="ANIMATHICA · ÖĞRENME DÜNYASI"
      title="Dersleri Keşfet"
      description="Merak et, keşfet ve kendi hızında öğren."
      breadcrumbs={[
        {
          label: "Ana Sayfa",
          href: "/",
        },
        {
          label: "Dersler",
        },
      ]}
    >
      {grade && items.length > 0 && (
        <EducationalGrid
          title={grade.title}
          description="Keşfetmek istediğin dersi seç."
          items={items}
        />
      )}

      <CurriculumNotice />
    </EducationalDestination>
  );
}
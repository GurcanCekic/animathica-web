
import type { Metadata } from "next";

import styles from "./page.module.css";

import EducationalDestination from
  "@/components/education/EducationalDestination";

import EducationalGrid from
  "@/components/education/EducationalGrid";

import type { EducationalCardItem } from
  "@/components/education/educationalCardTypes";

import {
  getGrades,
  getSubjectsByGradeId,
  getCurriculumById,
} from "@/data/education/curriculumQueries";

export const metadata: Metadata = {
  title: "Dersler | Animathica",
  description:
    "Animathica ile matematik ve fen bilimleri dünyasını keşfet.",
};

const subjectPresentation = {
  "subject-6-math": {
    icon: "calculator",
    accent: "mathematics",
    href: "/tr/dersler/6-sinif/matematik",
  },
  "subject-6-science": {
    icon: "flask",
    accent: "science",
    href: "/tr/dersler/6-sinif/fen-bilimleri",
  },
} as const satisfies Record<
  string,
  Pick<
    EducationalCardItem,
    "icon" | "accent" | "href"
  >
>;

function getSubjectPresentation(
  subjectId: string,
) {
  if (
    subjectId === "subject-6-math" ||
    subjectId === "subject-6-science"
  ) {
    return subjectPresentation[subjectId];
  }

  return undefined;
}

export default function LessonsPage() {
  const grades = getGrades().filter(
    (grade) =>
      grade.id === "grade-6" &&
      grade.isDemo &&
      grade.status === "draft",
  );

  const gradeSections = grades.map((grade) => {
    const subjects = getSubjectsByGradeId(
      grade.id,
    );

    const items: EducationalCardItem[] = [];

    for (const subject of subjects) {
      const presentation =
        getSubjectPresentation(subject.id);

      const curriculum = getCurriculumById(
        subject.curriculumId,
      );

      if (
        !presentation ||
        !subject.isDemo ||
        subject.status !== "draft" ||
        curriculum?.source !== "synthetic" ||
        !curriculum.isDemo
      ) {
        continue;
      }

      items.push({
        id: subject.id,
        title: subject.title,
        description: subject.description,
        categoryLabel: grade.title,
        footerLabel: "Dersi Keşfet",
        ...presentation,
      });
    }

    return {
      id: grade.id,
      title: grade.title,
      items,
    };
  });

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
      {gradeSections
        .filter(
          (section) => section.items.length > 0,
        )
        .map((section) => (
          <EducationalGrid
            key={section.id}
            title={section.title}
            description="Keşfetmek istediğin dersi seç."
            items={section.items}
          />
        ))}

      <aside
        className={styles.notice}
        aria-label="Eğitim içerikleri hakkında"
      >
        <span
          className={styles.noticeIcon}
          aria-hidden="true"
        >
          ⓘ
        </span>

        <div className={styles.noticeContent}>
          <p className={styles.noticeTitle}>
            Eğitim içeriklerimiz hazırlanıyor.
          </p>

          <p className={styles.noticeDescription}>
            Mevcut içerikler tasarım amaçlı örneklerdir.
          </p>
        </div>
      </aside>

    </EducationalDestination>
  );
}
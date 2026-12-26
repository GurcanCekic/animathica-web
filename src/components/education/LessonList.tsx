import Link from "next/link";
import { useId } from "react";

import type {
  Lesson,
  ResourceType,
} from "@/data/education/curriculumTypes";

import styles from "./LessonList.module.css";

export interface LessonListItem {
  readonly lesson: Lesson;
  readonly resourceTypes: readonly ResourceType[];
  readonly href?: string;
}

interface LessonListProps {
  readonly title: string;
  readonly description?: string;
  readonly items: readonly LessonListItem[];
}

const resourcePresentation = {
  video: {
    label: "Konu Anlatımı",
    icon: "▷",
  },
  pdf: {
    label: "Çalışma Kâğıdı",
    icon: "▤",
  },
} as const satisfies Record<
  ResourceType,
  {
    readonly label: string;
    readonly icon: string;
  }
>;

export default function LessonList({
  title,
  description,
  items,
}: LessonListProps) {
  const headingId = useId();

  return (
    <section
      className={styles.section}
      aria-labelledby={headingId}
    >
      <div className={styles.heading}>
        <h2
          id={headingId}
          className={styles.headingTitle}
        >
          {title}
        </h2>

        {description && (
          <p className={styles.headingDescription}>
            {description}
          </p>
        )}
      </div>

      {items.length > 0 ? (
        <ol className={styles.list}>
          {items.map(({ lesson, resourceTypes, href }) => {
            const lessonNumber = String(
              lesson.order,
            ).padStart(2, "0");

            const uniqueResourceTypes = [
              ...new Set(resourceTypes),
            ];

            return (
              <li
                key={lesson.id}
                className={styles.listItem}
              >
                <article className={styles.lesson}>
                  <div className={styles.lessonMain}>
                    <span
                      className={styles.lessonNumber}
                      aria-hidden="true"
                    >
                      {lessonNumber}
                    </span>

                    <div className={styles.lessonContent}>
                      <p className={styles.lessonCategory}>
                        Ders {lessonNumber}
                      </p>

                      <h3 className={styles.lessonTitle}>
                        {lesson.title}
                      </h3>

                      <p className={styles.lessonDescription}>
                        {lesson.description}
                      </p>

                      {uniqueResourceTypes.length > 0 && (
                        <ul
                          className={styles.resources}
                          aria-label="Planlanan kaynak türleri"
                        >
                          {uniqueResourceTypes.map((type) => {
                            const resource =
                              resourcePresentation[type];

                            return (
                              <li
                                key={type}
                                className={styles.resource}
                              >
                                <span
                                  className={styles.resourceIcon}
                                  aria-hidden="true"
                                >
                                  {resource.icon}
                                </span>

                                <span>
                                  {resource.label}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className={styles.lessonFooter}>
                    <div className={styles.lessonStatus}>
                      <span
                        className={styles.statusDot}
                        aria-hidden="true"
                      />

                      <span>
                        Örnek ders · İçerik hazırlanıyor
                      </span>
                    </div>

                    {href && (
                      <Link
                        href={href}
                        prefetch={false}
                        className={styles.lessonLink}
                        aria-label={`${lesson.title} — Dersi İncele`}
                      >
                        <span>Dersi İncele</span>

                        <span
                          className={styles.lessonArrow}
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </Link>
                    )}
                  </div>

                </article>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className={styles.empty}>
          Bu konuya ait dersler henüz hazırlanıyor.
        </p>
      )}
    </section>
  );
}
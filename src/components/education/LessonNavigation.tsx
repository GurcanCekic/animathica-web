
import Link from "next/link";
import { useId } from "react";

import type {
  LessonNavigation as LessonNavigationData,
} from "@/data/education/lessonNavigation";

import styles from "./LessonNavigation.module.css";

interface LessonNavigationProps {
  readonly navigation: LessonNavigationData;
  readonly topicTitle: string;
  readonly topicHref: string;
}

export default function LessonNavigation({
  navigation,
  topicTitle,
  topicHref,
}: LessonNavigationProps) {
  const headingId = useId();

  const {
    lessons,
    currentLesson,
    currentPosition,
    totalLessons,
    previousLesson,
    nextLesson,
  } = navigation;

  return (
    <section
      className={styles.section}
      aria-labelledby={headingId}
    >
      <div className={styles.heading}>
        <div className={styles.headingContent}>
          <h2
            id={headingId}
            className={styles.title}
          >
            Bu Konudaki Dersler
          </h2>

          <p className={styles.topicTitle}>
            {topicTitle}
          </p>
        </div>

        <span
          className={styles.position}
          aria-label={`Ders ${currentPosition} / ${totalLessons}`}
        >
          {currentPosition} / {totalLessons}
        </span>
      </div>

      <ol className={styles.list}>
        {lessons.map((lesson, index) => {
          const isCurrent =
            lesson.id === currentLesson.id;

          const lessonNumber = String(
            index + 1,
          ).padStart(2, "0");

          const content = (
            <>
              <span
                className={styles.number}
                aria-hidden="true"
              >
                {lessonNumber}
              </span>

              <span className={styles.lessonContent}>
                <span className={styles.lessonTitle}>
                  {lesson.title}
                </span>

                {isCurrent && (
                  <span className={styles.currentLabel}>
                    Şu anki ders
                  </span>
                )}
              </span>

              <span
                className={styles.indicator}
                aria-hidden="true"
              >
                {isCurrent ? "▤" : "›"}
              </span>
            </>
          );

          return (
            <li key={lesson.id}>
              {isCurrent ? (
                <div
                  className={`${styles.lesson} ${styles.current}`}
                  aria-current="page"
                >
                  {content}
                </div>
              ) : (
                <Link
                  href={`${topicHref}/${lesson.slug}`}
                  prefetch={false}
                  className={`${styles.lesson} ${styles.lessonLink}`}
                >
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      {(previousLesson || nextLesson) && (
        <nav
          className={styles.adjacentNavigation}
          aria-label="Önceki ve sonraki dersler"
        >
          {previousLesson && (
            <Link
              href={`${topicHref}/${previousLesson.slug}`}
              prefetch={false}
              className={styles.adjacentLink}
            >
              <span className={styles.direction}>
                ← Önceki Ders
              </span>

              <span className={styles.adjacentTitle}>
                {previousLesson.title}
              </span>
            </Link>
          )}

          {nextLesson && (
            <Link
              href={`${topicHref}/${nextLesson.slug}`}
              prefetch={false}
              className={`${styles.adjacentLink} ${styles.nextLink}`}
            >
              <span className={styles.direction}>
                Sonraki Ders →
              </span>

              <span className={styles.adjacentTitle}>
                {nextLesson.title}
              </span>
            </Link>
          )}
        </nav>
      )}

      <div className={styles.footer}>
        <Link
          href={topicHref}
          prefetch={false}
          className={styles.backLink}
        >
          <span aria-hidden="true">←</span>
          <span>Konuya Dön</span>
        </Link>
      </div>
    </section>
  );
}
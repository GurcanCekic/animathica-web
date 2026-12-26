
import { useId } from "react";

import type {
  Resource,
} from "@/data/education/curriculumTypes";

import VideoResource from "./VideoResource";
import PdfResource from "./PdfResource";

import styles from "./LessonResources.module.css";

interface LessonResourcesProps {
  readonly resources: readonly Resource[];
}

export default function LessonResources({
  resources,
}: LessonResourcesProps) {
  const headingId = useId();

  const videoResources = resources.filter(
    (resource) => resource.type === "video",
  );

  const pdfResources = resources.filter(
    (resource) => resource.type === "pdf",
  );

  const hasVideoResources = videoResources.length > 0;
  const hasPdfResources = pdfResources.length > 0;

  const hasResources =
    hasVideoResources || hasPdfResources;

  const hasBothResourceTypes =
    hasVideoResources && hasPdfResources;

  return (
    <>
      <section
        className={styles.summary}
        aria-labelledby={headingId}
      >
        <h2
          id={headingId}
          className={styles.sectionTitle}
        >
          Ders Kaynakları
        </h2>

        <p className={styles.description}>
          Bu ders için hazırlanan eğitim
          kaynaklarını incele.
        </p>

        <div className={styles.resourceCounts}>
          <div className={styles.resourceCount}>
            <span
              className={styles.resourceIcon}
              aria-hidden="true"
            >
              ▷
            </span>

            <span>
              {videoResources.length} konu anlatımı
            </span>
          </div>

          <div className={styles.resourceCount}>
            <span
              className={styles.resourceIcon}
              aria-hidden="true"
            >
              ▤
            </span>

            <span>
              {pdfResources.length} çalışma kâğıdı
            </span>
          </div>
        </div>
      </section>

      {hasResources ? (
        <div
          className={styles.resourceLayout}
          data-layout={
            hasBothResourceTypes
              ? "split"
              : "single"
          }
        >
          {hasVideoResources && (
            <div
              className={styles.resourceColumn}
              role="group"
              aria-label="Konu anlatımı kaynakları"
            >
              {videoResources.map((resource) => (
                <VideoResource
                  key={resource.id}
                  resource={resource}
                />
              ))}
            </div>
          )}

          {hasPdfResources && (
            <div
              className={styles.resourceColumn}
              role="group"
              aria-label="Çalışma kâğıdı kaynakları"
            >
              {pdfResources.map((resource) => (
                <PdfResource
                  key={resource.id}
                  resource={resource}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className={styles.emptyResources}>
          <p className={styles.emptyTitle}>
            Ders kaynakları hazırlanıyor.
          </p>

          <p className={styles.emptyDescription}>
            Bu derse ait eğitim kaynakları henüz
            eklenmedi.
          </p>
        </div>
      )}
    </>
  );
}
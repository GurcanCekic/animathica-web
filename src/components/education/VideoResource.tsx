
import type {
  Resource,
} from "@/data/education/curriculumTypes";

import styles from "./VideoResource.module.css";

interface VideoResourceProps {
  readonly resource: Resource;
}

export default function VideoResource({
  resource,
}: VideoResourceProps) {
  if (resource.type !== "video") {
    return null;
  }

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span
          className={styles.category}
        >
          Konu Anlatımı
        </span>

        <span className={styles.status}>
          Hazırlanıyor
        </span>
      </div>

      <div className={styles.preview}>
        <div className={styles.placeholder}>
          <div
            className={styles.icon}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              focusable="false"
            >
              <rect
                x="3"
                y="5"
                width="13"
                height="14"
                rx="2"
              />

              <path d="M16 10l5-3v10l-5-3" />
            </svg>
          </div>

          <p className={styles.placeholderTitle}>
            Video hazırlanıyor
          </p>

          <p className={styles.placeholderDescription}>
            İçerik henüz yayınlanmadı.
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>
          {resource.title}
        </h3>

        <p className={styles.description}>
          {resource.description}
        </p>
      </div>

      <div className={styles.footer}>
        <span
          className={styles.statusDot}
          aria-hidden="true"
        />

        <span>Örnek video kaynağı</span>
      </div>
    </article>
  );
}
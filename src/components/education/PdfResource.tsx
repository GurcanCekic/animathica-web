
import type {
  Resource,
} from "@/data/education/curriculumTypes";

import styles from "./PdfResource.module.css";

interface PdfResourceProps {
  readonly resource: Resource;
}

export default function PdfResource({
  resource,
}: PdfResourceProps) {
  if (resource.type !== "pdf") {
    return null;
  }

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.category}>
          Çalışma Kâğıdı
        </span>

        <span className={styles.status}>
          Hazırlanıyor
        </span>
      </div>

      <div className={styles.preview}>
        <div className={styles.placeholder}>
          <div
            className={styles.documentIcon}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 80 96"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              focusable="false"
            >
              <path
                d="M16 4H48L68 24V92H16Z"
                fill="currentColor"
                fillOpacity="0.06"
              />

              <path d="M48 4V24H68" />

              <path
                d="M26 36H58M26 44H52M26 52H58"
                opacity="0.6"
              />

              <rect
                x="24"
                y="64"
                width="36"
                height="18"
                rx="4"
                fill="currentColor"
                fillOpacity="0.12"
                stroke="none"
              />

              <text
                x="42"
                y="77"
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill="currentColor"
                stroke="none"
              >
                PDF
              </text>
            </svg>
          </div>

          <p className={styles.placeholderTitle}>
            Çalışma kâğıdı hazırlanıyor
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

        <span>Örnek PDF kaynağı</span>
      </div>
    </article>
  );
}
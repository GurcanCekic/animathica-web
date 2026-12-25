
import styles from "./CurriculumNotice.module.css";

interface CurriculumNoticeProps {
  readonly title?: string;
  readonly description?: string;
}

export default function CurriculumNotice({
  title = "Eğitim içeriklerimiz hazırlanıyor.",
  description = "Mevcut içerikler tasarım amaçlı örneklerdir.",
}: CurriculumNoticeProps) {
  return (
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
          {title}
        </p>

        <p className={styles.noticeDescription}>
          {description}
        </p>
      </div>
    </aside>
  );
}
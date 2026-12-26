
import styles from "./CurriculumLoading.module.css";

export default function CurriculumLoading() {
  return (
    <main
      className={styles.page}
      aria-busy="true"
    >
      <div className={styles.container}>
        <div className={styles.brand}>
          Animathica
        </div>

        <p
          className={styles.message}
          role="status"
        >
          Eğitim içeriği hazırlanıyor...
        </p>

        <div
          className={styles.skeleton}
          aria-hidden="true"
        >
          <div className={styles.hero}>
            <div className={styles.eyebrow} />

            <div className={styles.title} />

            <div className={styles.line} />

            <div className={styles.shortLine} />
          </div>

          <div className={styles.content}>
            <div className={styles.sectionTitle} />

            <div className={styles.preview} />

            <div className={styles.line} />

            <div className={styles.shortLine} />
          </div>
        </div>
      </div>
    </main>
  );
}
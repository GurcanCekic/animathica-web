
import Link from "next/link";

import EducationalDestination from
  "@/components/education/EducationalDestination";

import styles from
  "@/components/education/SupportingPage.module.css";

export default function NotFound() {
  return (
    <EducationalDestination
      accent="neutral"
      environment="neutral"
      title="Sayfa Bulunamadı"
      eyebrow="404 · ANIMATHICA"
      description="Aradığınız sayfa kaldırılmış, taşınmış veya hiç oluşturulmamış olabilir."
      breadcrumbs={[
        {
          label: "Ana Sayfa",
          href: "/",
        },
        {
          label: "Sayfa Bulunamadı",
        },
      ]}
    >
      <div
        className={`${styles.content} ${styles.notFoundContent}`}
      >
        <section
          className={`${styles.panel} ${styles.recoveryPanel}`}
          aria-labelledby="recovery-heading"
        >
          <p
            className={styles.errorCode}
            aria-hidden="true"
          >
            404
          </p>

          <h2
            id="recovery-heading"
            className={styles.heading}
          >
            Keşfetmeye Devam Et
          </h2>

          <p className={styles.paragraph}>
            Öğrenme yolculuğuna kaldığın yerden
            devam edebilirsin.
          </p>

          <div className={styles.recoveryActions}>
            <Link
              href="/"
              className={styles.recoveryLink}
              data-accent="primary"
            >
              Ana Sayfaya Dön
            </Link>

            <Link
              href="/tr/dersler"
              className={styles.recoveryLink}
              data-accent="lessons"
            >
              Dersleri Keşfet
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/tr/zihin-atolyesi"
              className={styles.recoveryLink}
              data-accent="mind-workshop"
            >
              Zihin Atölyesi
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </EducationalDestination>
  );
}
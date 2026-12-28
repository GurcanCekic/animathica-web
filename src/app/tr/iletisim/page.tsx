
import type { Metadata } from "next";

import EducationalDestination from
  "@/components/education/EducationalDestination";

import styles from
  "@/components/education/SupportingPage.module.css";

export const metadata: Metadata = {
  title: "İletişim | Animathica",
  description:
    "Animathica'nın resmî iletişim kanalları hakkında bilgi edinin.",
};

export default function ContactPage() {
  return (
    <EducationalDestination
      accent="neutral"
      environment="neutral"
      title="İletişim"
      eyebrow="ANIMATHICA"
      description="Görüşleriniz ve önerileriniz bizim için değerli."
      breadcrumbs={[
        {
          label: "Ana Sayfa",
          href: "/",
        },
        {
          label: "İletişim",
        },
      ]}
    >
      <div
        className={`${styles.content} ${styles.contactContent}`}
      >
        <section
          className={styles.panel}
          aria-labelledby="contact-heading"
        >
          <div
            className={styles.contactIcon}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24">
              <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2"
              />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </div>

          <h2
            id="contact-heading"
            className={styles.heading}
          >
            Bize Ulaşın
          </h2>

          <p className={styles.paragraph}>
            Resmî iletişim kanalımız henüz
            kullanıma açılmamıştır. İletişim
            bilgilerimiz hazır olduğunda bu
            sayfada paylaşılacaktır.
          </p>
        </section>

        <section
          className={`${styles.panel} ${styles.privacyPanel}`}
          aria-labelledby="privacy-heading"
        >
          <div
            className={styles.contactIcon}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24">
              <path
                d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"
              />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>

          <div className={styles.privacyContent}>
            <h2
              id="privacy-heading"
              className={styles.privacyHeading}
            >
              Kişisel Bilgilerinizi Koruyun
            </h2>

            <p className={styles.paragraph}>
              Güvenliğiniz için adres, telefon
              numarası, okul bilgileri ve diğer
              kişisel bilgilerinizi paylaşmayınız.
            </p>
          </div>
        </section>
      </div>
    </EducationalDestination>
  );
}
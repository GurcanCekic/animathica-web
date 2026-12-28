
import type { Metadata } from "next";
import Link from "next/link";

import EducationalDestination from
  "@/components/education/EducationalDestination";

import styles from
  "@/components/education/SupportingPage.module.css";

export const metadata: Metadata = {
  title: "Hakkımızda | Animathica",
  description:
    "Animathica'nın eğitimde fırsat eşitliği, dayanışma ve ücretsiz eğitim anlayışını keşfedin.",
};

const educationalDestinations = [
  {
    title: "Matematik Akademisi",
    description:
      "Matematiği anlamaya, problem çözmeye ve matematiksel düşünme becerilerini geliştirmeye yönelik eğitim içerikleri.",
    href: "/tr/dersler/6-sinif/matematik",
    accent: "mathematics",
  },
  {
    title: "Bilim Laboratuvarı",
    description:
      "Bilimin dünyasını keşfetmeye, merak etmeye ve bilimsel düşünme becerilerini geliştirmeye yönelik eğitim içerikleri.",
    href: "/tr/dersler/6-sinif/fen-bilimleri",
    accent: "science",
  },
  {
    title: "Zihin Atölyesi",
    description:
      "Mantık bulmacaları, sayı oyunları ve farklı düşünme becerilerini destekleyen eğlenceli etkinlikler.",
    href: "/tr/zihin-atolyesi",
    accent: "mind-workshop",
  },
] as const;

export default function AboutPage() {
  return (
    <EducationalDestination
      accent="neutral"
      environment="neutral"
      title="Hakkımızda"
      eyebrow="ANIMATHICA"
      description="Nitelikli eğitim her çocuğun hakkı."
      breadcrumbs={[
        {
          label: "Ana Sayfa",
          href: "/",
        },
        {
          label: "Hakkımızda",
        },
      ]}
    >
      <div className={styles.content}>
        <section
          className={styles.panel}
          aria-label="Animathica'nın amacı"
        >
          <p className={styles.paragraph}>
            Animathica, eğitimde fırsat eşitliğini
            ve dayanışmayı desteklemek amacıyla
            oluşturulmuş bir eğitim platformudur.
          </p>

          <p className={styles.paragraph}>
            Amacımız, çocukların öğrenme
            yolculuklarına katkı sağlamak,
            öğrenmeyi daha anlaşılır ve eğlenceli
            hâle getirmek ve nitelikli eğitim
            içeriklerini ücretsiz olarak
            erişilebilir kılmaktır.
          </p>
        </section>

        <section
          className={styles.panel}
          aria-labelledby="learning-together-heading"
        >
          <h2
            id="learning-together-heading"
            className={styles.heading}
          >
            Birlikte Öğreniyor, Birlikte Gelişiyoruz
          </h2>

          <p className={styles.paragraph}>
            Her çocuğun, koşulları ne olursa olsun,
            nitelikli eğitim olanaklarına
            erişebilmesi gerektiğine inanıyoruz.
          </p>

          <p className={styles.paragraph}>
            Animathica&apos;da öğrenmenin merak
            etmekle, soru sormakla ve keşfetmekle
            başladığını düşünüyoruz.
          </p>
        </section>

        <section
          className={styles.section}
          aria-labelledby="destinations-heading"
        >
          <h2
            id="destinations-heading"
            className={styles.heading}
          >
            Animathica&apos;da Neler Var?
          </h2>

          <div className={styles.destinationGrid}>
            {educationalDestinations.map(
              (destination) => (
                <Link
                  key={destination.href}
                  href={destination.href}
                  className={styles.destinationCard}
                  data-accent={destination.accent}
                >
                  <h3
                    className={styles.destinationTitle}
                  >
                    {destination.title}
                  </h3>

                  <p
                    className={
                      styles.destinationDescription
                    }
                  >
                    {destination.description}
                  </p>

                  <span
                    className={styles.destinationAction}
                  >
                    Keşfet
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ),
            )}
          </div>
        </section>

        <section
          className={styles.panel}
          aria-labelledby="solidarity-heading"
        >
          <h2
            id="solidarity-heading"
            className={styles.heading}
          >
            Eğitimde Dayanışma
          </h2>

          <p className={styles.paragraph}>
            Animathica&apos;nın temelinde paylaşma,
            dayanışma ve birlikte öğrenme anlayışı
            vardır.
          </p>

          <p className={styles.paragraph}>
            Çünkü bilgi paylaştıkça çoğalır.
          </p>

          <p className={styles.closingStatement}>
            Nitelikli eğitim her çocuğun hakkı.
          </p>
        </section>
      </div>
    </EducationalDestination>
  );
}
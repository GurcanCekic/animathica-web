
import Image from "next/image";
import Link from "next/link";

import IslandEnvironment from "./IslandEnvironment";
import SiteNavigation from
  "@/components/navigation/SiteNavigation";

import type { IslandId } from
  "@/components/home/worldIslandData";

import styles from "./EducationalDestination.module.css";

interface EducationalDestinationProps {
  islandId: IslandId;
  title: string;
  eyebrow: string;
  description: string;
}

export default function EducationalDestination({
  islandId,
  title,
  eyebrow,
  description,
}: EducationalDestinationProps) {
  return (
    <div className={styles.page}>
      <IslandEnvironment islandId={islandId} />

      <div className={styles.surface}>
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Link
              href="/"
              className={styles.brandLink}
              aria-label="Animathica Ana Sayfa"
            >
              <Image
                src="/assets/brand/animathica-logo.webp"
                alt="Animathica"
                width={2000}
                height={2000}
                sizes="100px"
                className={styles.logo}
              />
            </Link>

            <SiteNavigation variant="header" />

            <Link
              href="/"
              className={styles.homeLink}
            >
              <span aria-hidden="true">←</span>
              Adalara dön
            </Link>
          </div>
        </header>

        <main className={styles.main}>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>
              {eyebrow}
            </p>

            <h1 className={styles.title}>
              {title}
            </h1>

            <p className={styles.description}>
              {description}
            </p>
          </section>

          <section
            className={styles.placeholder}
            aria-labelledby="coming-soon-title"
          >
            <span
              className={styles.symbol}
              aria-hidden="true"
            >
              ✦
            </span>

            <h2 id="coming-soon-title">
              Çok yakında!
            </h2>

            <p>
              Eğitim içeriklerimiz hazırlanıyor.
              Birlikte keşfedeceğimiz pek çok konu
              bizi bekliyor.
            </p>
          </section>
        </main>

        <footer className={styles.footer}>
          Nitelikli eğitim, her çocuğun hakkıdır.
        </footer>
      </div>
    </div>
  );
}
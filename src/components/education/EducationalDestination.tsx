
import Image from "next/image";
import Link from "next/link";

import IslandEnvironment from "./IslandEnvironment";
import SiteNavigation from
  "@/components/navigation/SiteNavigation";
import type {
  EducationalDemoItem,
} from "@/data/education/demoContent";

import EducationalGrid from "./EducationalGrid";

import type { IslandId } from
  "@/components/home/worldIslandData";

import styles from "./EducationalDestination.module.css";

interface EducationalDestinationProps {
  islandId: IslandId;
  title: string;
  eyebrow: string;
  description: string;
  sectionTitle: string;
  sectionDescription: string;
  items: readonly EducationalDemoItem[];
}

export default function EducationalDestination({
  islandId,
  title,
  eyebrow,
  description,
  sectionTitle,
  sectionDescription,
  items,
}: EducationalDestinationProps) {
  return (
    <div
      className={styles.page}
      data-island-id={islandId}
    >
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

          <EducationalGrid
            title={sectionTitle}
            description={sectionDescription}
            items={items}
          />
        </main>

        <footer className={styles.footer}>
          Nitelikli eğitim, her çocuğun hakkıdır.
        </footer>
      </div>
    </div>
  );
}
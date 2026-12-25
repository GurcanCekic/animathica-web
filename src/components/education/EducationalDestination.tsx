
import Image from "next/image";
import Link from "next/link";

import type { ReactNode } from "react";

import IslandEnvironment from "./IslandEnvironment";
import EducationalSession from "./EducationalSession";

import SiteNavigation from
  "@/components/navigation/SiteNavigation";

import type {
  EducationalDemoItem,
} from "@/data/education/demoContent";

import type {
  EducationalCardItem,
  EducationalCardAccent,
} from "./educationalCardTypes";

import EducationalGrid from "./EducationalGrid";

import type { IslandId } from
  "@/components/home/worldIslandData";

import styles from "./EducationalDestination.module.css";

interface EducationalBreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

type EducationalEnvironment =
  | "island"
  | "focused"
  | "neutral";

interface EducationalDestinationBaseProps {
  islandId?: IslandId;
  accent?: EducationalCardAccent;
  environment?: EducationalEnvironment;
  title: string;
  eyebrow: string;
  description: string;
  breadcrumbs?: readonly EducationalBreadcrumbItem[];
}

interface EducationalDestinationGridProps {
  sectionTitle: string;
  sectionDescription: string;
  items: readonly (
    EducationalDemoItem | EducationalCardItem
  )[];
  children?: never;
}

interface EducationalDestinationCustomProps {
  children: ReactNode;
  sectionTitle?: never;
  sectionDescription?: never;
  items?: never;
}

type EducationalDestinationProps =
  EducationalDestinationBaseProps &
    (
      | EducationalDestinationGridProps
      | EducationalDestinationCustomProps
    );

function getDefaultAccent(
  islandId?: IslandId,
): EducationalCardAccent {
  switch (islandId) {
    case 0:
      return "mathematics";

    case 1:
      return "science";

    case 3:
      return "mind-workshop";

    default:
      return "neutral";
  }
}

export default function EducationalDestination({
  islandId,
  accent,
  environment,
  title,
  eyebrow,
  description,
  breadcrumbs,
  sectionTitle,
  sectionDescription,
  items,
  children,
}: EducationalDestinationProps) {
  const resolvedAccent =
    accent ?? getDefaultAccent(islandId);

  const resolvedEnvironment: EducationalEnvironment =
    islandId === undefined
      ? "neutral"
      : environment ?? "island";

  const hasIslandEnvironment =
    islandId !== undefined &&
    resolvedEnvironment !== "neutral";

  return (
    <div
      className={styles.page}
      data-island-id={islandId}
      data-accent={resolvedAccent}
      data-environment={resolvedEnvironment}
    >
      {hasIslandEnvironment &&
      islandId !== undefined ? (
        <IslandEnvironment islandId={islandId} />
      ) : (
        <EducationalSession />
      )}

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

            {hasIslandEnvironment && (
              <Link
                href="/"
                className={styles.homeLink}
              >
                <span aria-hidden="true">←</span>
                Adalara dön
              </Link>
            )}
          </div>
        </header>

        <main className={styles.main}>

          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav
              className={styles.breadcrumbs}
              aria-label="Sayfa konumu"
            >
              <ol className={styles.breadcrumbList}>
                {breadcrumbs.map((breadcrumb, index) => {
                  const isCurrent =
                    index === breadcrumbs.length - 1;

                  return (
                    <li
                      key={index}
                      className={styles.breadcrumbItem}
                    >
                      {index > 0 && (
                        <span
                          className={styles.breadcrumbSeparator}
                          aria-hidden="true"
                        >
                          ›
                        </span>
                      )}

                      {isCurrent ? (
                        <span
                          className={styles.breadcrumbCurrent}
                          aria-current="page"
                        >
                          {breadcrumb.label}
                        </span>
                      ) : breadcrumb.href ? (
                        <Link
                          href={breadcrumb.href}
                          className={styles.breadcrumbLink}
                          prefetch={false}
                        >
                          {breadcrumb.label}
                        </Link>
                      ) : (
                        <span>{breadcrumb.label}</span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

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

          {items !== undefined &&
          sectionTitle !== undefined ? (
            <EducationalGrid
              title={sectionTitle}
              description={sectionDescription}
              items={items}
            />
          ) : (
            children
          )}
        </main>

        <footer className={styles.footer}>
          Nitelikli eğitim, her çocuğun hakkıdır.
        </footer>
      </div>
    </div>
  );
}
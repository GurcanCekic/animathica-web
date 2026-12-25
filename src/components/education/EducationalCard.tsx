
import Link from "next/link";

import type {
  EducationalCardIcon,
  EducationalDemoItem,
} from "@/data/education/demoContent";

import type {
  EducationalCardItem,
} from "./educationalCardTypes";

import styles from "./EducationalCard.module.css";

interface EducationalCardProps {
  item: EducationalDemoItem | EducationalCardItem;
}

const iconSymbols: Record<EducationalCardIcon, string> = {
  calculator: "＋",
  shapes: "△",
  chart: "▥",
  ruler: "↔",
  lightbulb: "✦",
  compass: "✧",
  planet: "◎",
  leaf: "❋",
  flask: "⚗",
  motion: "↗",
  energy: "ϟ",
  microscope: "⊕",
  puzzle: "◇",
  numbers: "123",
  eye: "◉",
  pattern: "▦",
  strategy: "♞",
  brain: "?",
};

function normalizeCardItem(
  item: EducationalDemoItem | EducationalCardItem,
): EducationalCardItem {
  if ("categoryLabel" in item) {
    return item;
  }

  return {
    id: item.id,
    title: item.title,
    description: item.description,
    icon: item.icon,
    categoryLabel:
      item.category === "unit"
        ? "Örnek ünite"
        : "Örnek etkinlik",
    footerLabel: "Tasarım örneği",
  };
}

function isInternalHref(
  href: string | undefined,
): href is string {
  return (
    typeof href === "string" &&
    href.startsWith("/") &&
    !href.startsWith("//") &&
    !href.includes("\\") &&
    !/[\s\u0000-\u001f\u007f]/.test(href)
  );
}

export default function EducationalCard({
  item,
}: EducationalCardProps) {
  const card = normalizeCardItem(item);

  const symbol = iconSymbols[card.icon];

  const href = isInternalHref(card.href)
    ? card.href
    : undefined;

  const content = (
    <>
      <div
        className={styles.visual}
        aria-hidden="true"
      >
        <div className={styles.icon}>
          {symbol}
        </div>

        <div className={styles.decoration}>
          <span>{symbol}</span>
        </div>
      </div>

      <div className={styles.content}>
        <p className={styles.category}>
          {card.categoryLabel}
        </p>

        <h3 className={styles.title}>
          {card.title}
        </h3>

        <p className={styles.description}>
          {card.description}
        </p>

        {card.metadataLabel && (
          <p className={styles.metadata}>
            <span
              className={styles.metadataIcon}
              aria-hidden="true"
            >
              ▤
            </span>

            <span>{card.metadataLabel}</span>
          </p>
        )}
      </div>

      <div
        className={
          href
            ? `${styles.footer} ${styles.navigationFooter}`
            : styles.footer
        }
      >
        {!href && (
          <span
            className={styles.statusDot}
            aria-hidden="true"
          />
        )}

        <span>{card.footerLabel}</span>

        {href && (
          <span
            className={styles.arrow}
            aria-hidden="true"
          >
            →
          </span>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`${styles.card} ${styles.linkCard}`}
        data-accent={card.accent}
        prefetch={false}
      >
        {content}
      </Link>
    );
  }

  return (
    <article
      className={styles.card}
      data-accent={card.accent}
    >
      {content}
    </article>
  );
}
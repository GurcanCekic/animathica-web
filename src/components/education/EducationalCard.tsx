
import type {
  EducationalCardIcon,
  EducationalDemoItem,
} from "@/data/education/demoContent";

import styles from "./EducationalCard.module.css";

interface EducationalCardProps {
  item: EducationalDemoItem;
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

export default function EducationalCard({
  item,
}: EducationalCardProps) {
  const symbol = iconSymbols[item.icon];

  const categoryLabel =
    item.category === "unit"
      ? "Örnek ünite"
      : "Örnek etkinlik";

  return (
    <article className={styles.card}>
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
          {categoryLabel}
        </p>

        <h3 className={styles.title}>
          {item.title}
        </h3>

        <p className={styles.description}>
          {item.description}
        </p>
      </div>

      <div className={styles.footer}>
        <span
          className={styles.statusDot}
          aria-hidden="true"
        />

        <span>Tasarım örneği</span>
      </div>
    </article>
  );
}
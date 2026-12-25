
import { useId } from "react";

import type {
  EducationalDemoItem,
} from "@/data/education/demoContent";

import type {
  EducationalCardItem,
} from "./educationalCardTypes";

import EducationalCard from "./EducationalCard";

import styles from "./EducationalGrid.module.css";

interface EducationalGridProps {
  title: string;
  description?: string;
  items: readonly (
    EducationalDemoItem | EducationalCardItem
  )[];
}

export default function EducationalGrid({
  title,
  description,
  items,
}: EducationalGridProps) {
  const headingId = useId();

  return (
    <section
      className={styles.section}
      aria-labelledby={headingId}
    >
      <div className={styles.heading}>
        <h2
          id={headingId}
          className={styles.title}
        >
          {title}
        </h2>

        {description && (
          <p className={styles.description}>
            {description}
          </p>
        )}
      </div>

      <div className={styles.grid}>
        {items.map((item) => (
          <EducationalCard
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </section>
  );
}
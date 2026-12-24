
"use client";

import styles from "./WorldExplorer.module.css";

interface WorldExplorerProps {
  scrollLeft: number;
  viewportWidth: number;
  scrollWidth: number;
  onExplore: (direction: -1 | 1) => void;
}

const SCROLL_TOLERANCE = 1;

export default function WorldExplorer({
  scrollLeft,
  viewportWidth,
  scrollWidth,
  onExplore,
}: WorldExplorerProps) {
  const maximumScroll = Math.max(
    0,
    scrollWidth - viewportWidth
  );

  if (
    viewportWidth <= 0 ||
    maximumScroll <= SCROLL_TOLERANCE
  ) {
    return null;
  }

  const currentScroll = Math.min(
    maximumScroll,
    Math.max(0, scrollLeft)
  );

  const visiblePercentage =
    (viewportWidth / scrollWidth) * 100;

  const offsetPercentage =
    (currentScroll / scrollWidth) * 100;

  const isAtStart =
    currentScroll <= SCROLL_TOLERANCE;

  const isAtEnd =
    maximumScroll - currentScroll <=
    SCROLL_TOLERANCE;

  return (
    <div
      className={styles.explorer}
      role="group"
      aria-label="Ada keşif kontrolleri"
    >
      <button
        type="button"
        className={styles.directionButton}
        aria-label="Soldaki adaları keşfet"
        aria-controls="world"
        disabled={isAtStart}
        onClick={() => onExplore(-1)}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div className={styles.information}>
        <span className={styles.label}>
          Adaları keşfet
        </span>

        <div
          className={styles.track}
          aria-hidden="true"
        >
          <div
            className={styles.indicator}
            style={{
              width: `${visiblePercentage}%`,
              left: `${offsetPercentage}%`,
            }}
          />
        </div>
      </div>

      <button
        type="button"
        className={styles.directionButton}
        aria-label="Sağdaki adaları keşfet"
        aria-controls="world"
        disabled={isAtEnd}
        onClick={() => onExplore(1)}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}
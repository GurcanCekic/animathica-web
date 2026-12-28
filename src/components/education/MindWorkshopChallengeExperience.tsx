
"use client";

import {
  useId,
  useState,
} from "react";

import styles from "./MindWorkshopChallengeExperience.module.css";


interface MindWorkshopChallengeExperienceProps {
  readonly prompt: string;
  readonly hint: string | null;
  readonly solution: string;
}


export default function MindWorkshopChallengeExperience({
  prompt,
  hint,
  solution,
}: MindWorkshopChallengeExperienceProps) {
  const [isHintVisible, setIsHintVisible] =
    useState(false);

  const [isSolutionVisible, setIsSolutionVisible] =
    useState(false);

  const promptHeadingId = useId();
  const hintHeadingId = useId();
  const hintPanelId = useId();
  const solutionHeadingId = useId();
  const solutionPanelId = useId();

  return (
    <div className={styles.experience}>
      <section
        className={styles.prompt}
        aria-labelledby={promptHeadingId}
      >
        <h2
          id={promptHeadingId}
          className={styles.heading}
        >
          Görev
        </h2>

        <p className={styles.content}>
          {prompt}
        </p>
      </section>

      {hint !== null && (
        <div className={styles.disclosure}>
          <button
            type="button"
            className={`${styles.toggleButton} ${styles.hintButton}`}
            aria-expanded={isHintVisible}
            aria-controls={hintPanelId}
            onClick={() =>
              setIsHintVisible(
                (previous) => !previous,
              )
            }
          >
            <span>
              {isHintVisible
                ? "İpucunu Gizle"
                : "İpucunu Göster"}
            </span>

            <span
              className={styles.toggleIcon}
              aria-hidden="true"
            >
              {isHintVisible ? "−" : "+"}
            </span>
          </button>

          <section
            id={hintPanelId}
            className={styles.revealPanel}
            aria-labelledby={hintHeadingId}
            hidden={!isHintVisible}
          >
            <h2
              id={hintHeadingId}
              className={styles.heading}
            >
              İpucu
            </h2>

            <p className={styles.content}>
              {hint}
            </p>
          </section>
        </div>
      )}

      <div className={styles.disclosure}>
        <button
          type="button"
          className={`${styles.toggleButton} ${styles.solutionButton}`}
          aria-expanded={isSolutionVisible}
          aria-controls={solutionPanelId}
          onClick={() =>
            setIsSolutionVisible(
              (previous) => !previous,
            )
          }
        >
          <span>
            {isSolutionVisible
              ? "Çözümü Gizle"
              : "Çözümü Göster"}
          </span>

          <span
            className={styles.toggleIcon}
            aria-hidden="true"
          >
            {isSolutionVisible ? "−" : "+"}
          </span>
        </button>

        <section
          id={solutionPanelId}
          className={styles.revealPanel}
          aria-labelledby={solutionHeadingId}
          hidden={!isSolutionVisible}
        >
          <h2
            id={solutionHeadingId}
            className={styles.heading}
          >
            Çözüm
          </h2>

          <p className={styles.content}>
            {solution}
          </p>
        </section>
      </div>
    </div>
  );
}
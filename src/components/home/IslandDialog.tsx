
"use client";

import {
  useEffect,
  useRef,
  type SyntheticEvent,
} from "react";

import {
  WORLD_ISLANDS,
  type IslandDefinition,
} from "./worldIslandData";

import styles from "./IslandDialog.module.css";

interface IslandDialogProps {
  island: IslandDefinition;
  isOpen: boolean;
  onBack: () => void;
}

const AVAILABLE_ISLANDS = WORLD_ISLANDS.filter(
  (island) => Boolean(island.destinationHref)
);

export default function IslandDialog({
  island,
  isOpen,
  onBack,
}: IslandDialogProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const backButtonRef =
    useRef<HTMLButtonElement>(null);

  // Synchronize React visibility state
  // with the native HTML dialog.

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();

        backButtonRef.current?.focus({
          preventScroll: true,
        });
      }
    } else if (dialog.open) {
      dialog.close();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  // Escape follows the same return workflow
  // as the Adalara dön button.

  function handleCancel(
    event: SyntheticEvent<HTMLDialogElement>
  ) {
    event.preventDefault();

    onBack();
  }

  return (
    <dialog
      id="panel"
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="name"
      aria-describedby="availability-description"
      onCancel={handleCancel}
    >
      <button
        id="back"
        ref={backButtonRef}
        type="button"
        className={styles.backButton}
        onClick={onBack}
      >
        <span aria-hidden="true">←</span>
        {" "}Adalara dön
      </button>

      <h1
        id="name"
        className={styles.title}
      >
        {island.name}
      </h1>

      <p className={styles.availabilityLabel}>
        Henüz açık değil
      </p>

      <section
        className={styles.availabilityContent}
        aria-labelledby="availability-title"
      >
        <h2
          id="availability-title"
          className={styles.availabilityTitle}
        >
          Bu ada henüz ziyarete açık değil!
        </h2>

        <p
          id="availability-description"
          className={styles.description}
        >
          Şimdilik aşağıdaki adaları keşfedebilirsin.
        </p>

        <ul className={styles.availableIslands}>
          {AVAILABLE_ISLANDS.map((availableIsland) => (
            <li
              key={availableIsland.id}
              className={styles.availableIsland}
            >
              {availableIsland.name}
            </li>
          ))}
        </ul>
      </section>

      <small className={styles.footer}>
        Merak et. Keşfet. Güçlen.
      </small>
    </dialog>
  );
}
"use client";

import {
  useEffect,
  useRef,
  type SyntheticEvent,
} from "react";

import type {
  IslandDefinition,
} from "./worldIslandData";

import styles from "./IslandDialog.module.css";

interface IslandDialogProps {
  island: IslandDefinition;
  isOpen: boolean;
  onBack: () => void;
}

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

      <ul
        id="topics"
        className={styles.topics}
      >
        {island.topics.map((topic) => (
          <li
            key={topic}
            className={styles.topic}
          >
            {topic}
          </li>
        ))}
      </ul>

      <small className={styles.footer}>
        Örnek içerikler · Prototip
      </small>
    </dialog>
  );
}

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import IntroArtwork from "./IntroArtwork";
import IntroBrand from "./IntroBrand";

import {
  startIntroAnimation,
  BRAND_DISPLAY_DURATION,
} from "./introAnimation";

import styles from "./AnimathicaIntro.module.css";

type IntroStatus = "playing" | "brand" | "ready";

type AnimathicaIntroProps = {
  onReady?: () => void;
};

export default function AnimathicaIntro({
  onReady,
}: AnimathicaIntroProps) {
  const introRef = useRef<HTMLDivElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const replayButtonRef = useRef<HTMLButtonElement>(null);

  const pendingFocusRef = useRef<"skip" | "replay" | null>(
    null
  )

  const [status, setStatus] =
    useState<IntroStatus>("playing");

  const isComplete = status !== "playing";

  // Start and stop the original animation engine.
  useEffect(() => {
    if (
      status !== "playing" ||
      !introRef.current
    ) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) {
        const frameId = window.requestAnimationFrame(() => {
            setStatus("ready");
    });

    return () => {
            window.cancelAnimationFrame(frameId);
        };
    }

    const cleanup = startIntroAnimation({
      root: introRef.current,

      onComplete: () => {
        if (document.activeElement === skipButtonRef.current) {
          pendingFocusRef.current = "replay";
        }

        if (reducedMotion.matches) {
          setStatus("ready");
        } else {
          setStatus("brand");
        }
      },
    });

    return cleanup;
  }, [status]);

  // Preserve the original two-second brand delay.
  useEffect(() => {
    if (status !== "brand") {
      return;
    }

    const timer = window.setTimeout(() => {
      setStatus("ready");
    }, BRAND_DISPLAY_DURATION);

    return () => {
      window.clearTimeout(timer);
    };
  }, [status]);

  // Notify the parent when the portal can be shown.
  useEffect(() => {
    if (
      status === "playing" &&
      pendingFocusRef.current === "skip"
    ) {
      pendingFocusRef.current = null;
      skipButtonRef.current?.focus();
    }

    if (
      status !== "playing" &&
      pendingFocusRef.current === "replay"
    ) {
      pendingFocusRef.current = null;
      replayButtonRef.current?.focus();
    }
  }, [status]);

  function handleSkip() {
    pendingFocusRef.current = "replay";
    setStatus("ready");
  }

  function handleReplay() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) {
      replayButtonRef.current?.focus();
      return;
    }

    pendingFocusRef.current = "skip";
    setStatus("playing");
  }

  return (
    <div
      ref={introRef}
      id="intro"
      data-intro-status={status}
      className={`${styles.intro} ${
        isComplete ? styles.done : ""
      }`}
    >
      <header className={styles.header}>
        <Image
          src="/assets/brand/animathica-logo.webp"
          alt="Animathica"
          width={2000}
          height={2000}
          className={styles.headerLogo}
        />

        <div className={styles.controls}>
          <button
            ref={skipButtonRef}
            id="skip"
            type="button"
            className={styles.button}
            hidden={isComplete}
            onClick={handleSkip}
          >
            Atla ↗
          </button>

          <button
            ref={replayButtonRef}
            id="replay"
            type="button"
            className={styles.button}
            hidden={!isComplete}
            onClick={handleReplay}
          >
            ↻ Tekrar
          </button>
        </div>
      </header>

      <main id="main" className={styles.main}>
        <canvas
          id="fx"
          className={styles.canvas}
          aria-hidden="true"
        />

        <div className={styles.stage}>
          <IntroArtwork />
        </div>

        <IntroBrand isVisible={isComplete} />

        <div className={styles.progress}>
          <span id="phase">Keşif başlıyor…</span>

          <div className={styles.track}>
            <div
              id="bar"
              className={styles.bar}
            />
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>© 2026 ANIMATHICA</span>
        <span>MERAKLA BAŞLAR.</span>
      </footer>
    </div>
  );
}

"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import AnimathicaIntro from "./AnimathicaIntro";
import IslandWorld from "./IslandWorld";

import {
  hasCompletedIntro,
  markIntroCompleted,
} from "./introSession";

import styles from "./AnadoluAdalari.module.css";

type HomepageStage =
  | "initializing"
  | "intro"
  | "transitioning"
  | "world";

const PORTAL_TRANSITION_DURATION = 5050;

const REDUCED_MOTION_QUERY =
  "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(
  onChange: () => void
) {
  const mediaQuery = window.matchMedia(
    REDUCED_MOTION_QUERY
  );

  mediaQuery.addEventListener("change", onChange);

  return () => {
    mediaQuery.removeEventListener(
      "change",
      onChange
    );
  };
}

function getReducedMotionSnapshot() {
  return window.matchMedia(
    REDUCED_MOTION_QUERY
  ).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function AnadoluAdalari() {
  const [stage, setStage] =
    useState<HomepageStage>("initializing");

  const [isReplay, setIsReplay] =
    useState(false);

  const replayButtonRef =
    useRef<HTMLButtonElement>(null);

  const worldLayerRef =
    useRef<HTMLDivElement>(null);

  const shouldFocusWorldRef =
    useRef(false);

  const prefersReducedMotion =
    useSyncExternalStore(
      subscribeToReducedMotion,
      getReducedMotionSnapshot,
      getReducedMotionServerSnapshot
    );

  const isTransitioning =
    stage === "transitioning";

  const showIntro =
    stage === "intro" ||
    stage === "transitioning";

  const showWorld =
    stage === "transitioning" ||
    stage === "world";

  // Determine the initial homepage stage
  // after client-side hydration.
  useEffect(() => {
    const frameId =
      window.requestAnimationFrame(() => {
        const reducedMotion =
          window.matchMedia(
            REDUCED_MOTION_QUERY
          ).matches;

        if (
          hasCompletedIntro() ||
          reducedMotion
        ) {
          markIntroCompleted();
          setStage("world");
        } else {
          setStage("intro");
        }
      });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  const handleIntroReady = useCallback(() => {
    const reducedMotion = window.matchMedia(
      REDUCED_MOTION_QUERY
    ).matches;

    markIntroCompleted();

    shouldFocusWorldRef.current = true;

    setStage((currentStage) => {
      if (currentStage !== "intro") {
        return currentStage;
      }

      return reducedMotion
        ? "world"
        : "transitioning";
    });
  }, []);

  useEffect(() => {
    if (stage !== "transitioning") {
      return;
    }

    const reducedMotion = window.matchMedia(
      REDUCED_MOTION_QUERY
    );

    function finishTransition() {
      setStage("world");
    }

    function handleMotionPreferenceChange(
      event: MediaQueryListEvent
    ) {
      if (event.matches) {
        finishTransition();
      }
    }

    const timer = window.setTimeout(
      finishTransition,
      reducedMotion.matches
        ? 0
        : PORTAL_TRANSITION_DURATION
    );

    reducedMotion.addEventListener(
      "change",
      handleMotionPreferenceChange
    );

    return () => {
      window.clearTimeout(timer);

      reducedMotion.removeEventListener(
        "change",
        handleMotionPreferenceChange
      );
    };
  }, [stage]);

  useEffect(() => {
    if (
      stage !== "world" ||
      !shouldFocusWorldRef.current
    ) {
      return;
    }

    shouldFocusWorldRef.current = false;

    if (
      window.matchMedia(
        REDUCED_MOTION_QUERY
      ).matches
    ) {
      worldLayerRef.current?.focus({
        preventScroll: true,
      });
    } else {
      replayButtonRef.current?.focus({
        preventScroll: true,
      });
    }
  }, [stage]);

  function handleReplay() {
    if (
      window.matchMedia(
        REDUCED_MOTION_QUERY
      ).matches
    ) {
      return;
    }

    setIsReplay(true);
    setStage("intro");
  }

  return (
    <div
      className={[
        styles.homepage,
        isTransitioning
          ? styles.transitioning
          : "",
      ].join(" ")}
      data-homepage-stage={stage}
      aria-busy={stage === "initializing"}
    >
      {showWorld && (
        <div
          ref={worldLayerRef}
          className={styles.worldLayer}
          tabIndex={-1}
          role="region"
          aria-label="Anadolu Adaları"
          inert={isTransitioning}
        >
          <IslandWorld />

          {stage === "world" && (
            <button
              ref={replayButtonRef}
              type="button"
              className={styles.replayButton}
              onClick={handleReplay}
              disabled={prefersReducedMotion}
              aria-label={
                prefersReducedMotion
                  ? "Hareket azaltma tercihi nedeniyle tanıtım animasyonu devre dışı"
                  : "Tanıtım animasyonunu tekrar izle"
              }
            >
              <span aria-hidden="true">↻</span>
              {" "}Tekrar İzle
            </button>
          )}
        </div>
      )}

      {showIntro && (
        <div
          className={styles.introLayer}
          inert={isTransitioning}
          aria-hidden={isTransitioning}
        >
          <AnimathicaIntro
            onReady={handleIntroReady}
            autoFocusSkip={isReplay}
          />
        </div>
      )}
    </div>
  );
}
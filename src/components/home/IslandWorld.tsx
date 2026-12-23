import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import WorldLandscape from "./WorldLandscape";
import WorldIslands from "./WorldIslands";
import WorldTravelers from "./WorldTravelers";
import IslandDialog from "./IslandDialog";

import type {
  IslandDefinition,
} from "./worldIslandData";

import styles from "./IslandWorld.module.css";

type JourneyStatus =
  | "idle"
  | "traveling"
  | "arrived"
  | "returning";

export default function IslandWorld() {
  const [selectedIsland, setSelectedIsland] =
    useState<IslandDefinition | null>(null);

  const [journeyStatus, setJourneyStatus] =
    useState<JourneyStatus>("idle");

  const pendingFocusIslandId =
    useRef<IslandDefinition["id"] | null>(null);

  function handleIslandSelect(
    island: IslandDefinition
  ) {
    if (
      journeyStatus !== "idle" ||
      selectedIsland !== null
    ) {
      return;
    }

    setSelectedIsland(island);
    setJourneyStatus("traveling");
  }

  function handleIslandReset() {
    if (
      selectedIsland === null ||
      journeyStatus === "idle" ||
      journeyStatus === "returning"
    ) {
      return;
    }

    pendingFocusIslandId.current =
      selectedIsland.id;

    if (journeyStatus === "arrived") {
      setJourneyStatus("returning");
      return;
    }

    // Preserve immediate cancellation
    // during outbound travel.

    setSelectedIsland(null);
    setJourneyStatus("idle");
  }

  const handleIslandArrival = useCallback(() => {
    setJourneyStatus((currentStatus) => {
      if (currentStatus !== "traveling") {
        return currentStatus;
      }

      return "arrived";
    });
  }, []);

  const handleIslandReturnComplete =
    useCallback(() => {
      setSelectedIsland(null);
      setJourneyStatus("idle");
  }, []);

  useEffect(() => {
  if (journeyStatus !== "idle") {
    return;
  }

  const islandId =
    pendingFocusIslandId.current;

  if (islandId === null) {
    return;
  }

  const frameId =
    requestAnimationFrame(() => {
      document
        .querySelector<SVGGElement>(
          `#world-islands .island[data-i="${islandId}"]`
        )
        ?.focus({
          preventScroll: true,
        });

      pendingFocusIslandId.current = null;
    });

  return () => {
    cancelAnimationFrame(frameId);
  };
}, [journeyStatus]);

  return (
    <section
      id="portal"
      className={styles.portal}
      aria-label="Anadolu Adaları"
      data-selected-island={
        selectedIsland?.id ?? "none"
      }
      data-journey-status={journeyStatus}
    >
      <svg
        id="world"
        className={styles.world}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="traveler-cape"
            x2="1"
            y2="1"
          >
            <stop stopColor="#bd77f5" />
            <stop offset="1" stopColor="#5633aa" />
          </linearGradient>
          {/* Original sky gradient */}
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="#249eea" />
            <stop offset=".48" stopColor="#79e0fa" />
            <stop offset="1" stopColor="#fff1ae" />
          </linearGradient>

          {/* Original island rock gradient */}
          <linearGradient id="rock" x2=".7" y2="1">
            <stop stopColor="#c5a27c" />
            <stop offset="1" stopColor="#655b67" />
          </linearGradient>

          {/* Original island grass gradient */}
          <linearGradient id="grass" x2="0" y2="1">
            <stop stopColor="#b9ec61" />
            <stop offset="1" stopColor="#46a86a" />
          </linearGradient>

          {/* Original waterfall gradient */}
          <linearGradient id="water" x2="0" y2="1">
            <stop stopColor="#f0ffff" />

            <stop
              offset="1"
              stopColor="#7cd6e7"
              stopOpacity="0"
            />
          </linearGradient>

          {/* Original decorative tile pattern */}
          <pattern
            id="tile"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <rect
              width="14"
              height="14"
              fill="#12a9c6"
            />

            <path
              d="M7 0 14 7 7 14 0 7Z"
              fill="none"
              stroke="#8cd5c8"
            />
          </pattern>

          {/* Original stone wall pattern */}
          <pattern
            id="stone"
            width="32"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <rect
              width="32"
              height="16"
              fill="#e5c49b"
            />

            <path
              d="M0 0H32 M0 8H32 M16 0V8 M8 8V16 M24 8V16"
              stroke="#b89470"
              strokeOpacity=".45"
            />
          </pattern>

          {/* Original shadow filter */}
          <filter id="shadow">
            <feDropShadow
              dx="0"
              dy="12"
              stdDeviation="12"
              floodColor="#304e69"
              floodOpacity=".3"
            />
          </filter>
        </defs>

        <WorldLandscape />
        <WorldIslands
          selectedIslandId={selectedIsland?.id ?? null}
          isReturning={journeyStatus === "returning"}
          onSelect={handleIslandSelect}
          onReset={handleIslandReset}
          onArrival={handleIslandArrival}
          onReturnComplete={handleIslandReturnComplete}
        />
        <WorldTravelers />
      </svg>

      {selectedIsland &&
        journeyStatus === "traveling" && (
          <div
            className={styles.selectionPanel}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                handleIslandReset();
              }
            }}
          >
            <div role="status">
              <span>Seçilen Ada</span>

              <strong>
                {selectedIsland.name}
              </strong>
            </div>

            <button
              type="button"
              onClick={handleIslandReset}
            >
              Seçimi Kaldır
            </button>
          </div>
        )}

        {selectedIsland &&
          journeyStatus === "arrived" && (
            <IslandDialog
              island={selectedIsland}
              isOpen={true}
              onBack={handleIslandReset}
            />
        )}

      {/* Official Animathica brand logo */}
      <Image
        src="/assets/brand/animathica-logo.webp"
        alt="Animathica"
        width={2000}
        height={2000}
        sizes="(max-width: 766px) 115px, (max-width: 1633px) 15vw, 245px"
        className={styles.logo}
      />
    </section>
  );
}
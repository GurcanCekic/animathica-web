
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import Image from "next/image";

import WorldDefinitions from "./WorldDefinitions";
import WorldLandscape from "./WorldLandscape";
import WorldIslands from "./WorldIslands";
import WorldTravelers from "./WorldTravelers";
import IslandDialog from "./IslandDialog";
import SiteNavigation from
  "@/components/navigation/SiteNavigation";

import type {
  IslandDefinition,
} from "./worldIslandData";

import styles from "./IslandWorld.module.css";

type JourneyStatus =
  | "idle"
  | "traveling"
  | "arrived"
  | "returning";

type IslandWorldContentProps = {
  initialReturningIsland: IslandDefinition | null;
  onDeparture: (island: IslandDefinition) => void;
};

/**
 * Manages the island world lifecycle.
 *
 * Preserves educational departure information
 * and recreates the world with the appropriate
 * reverse journey when the homepage is restored.
 */
export default function IslandWorld() {
  const [worldVersion, setWorldVersion] =
    useState(0);

  const [
    initialReturningIsland,
    setInitialReturningIsland,
  ] = useState<IslandDefinition | null>(null);

  const departedIslandRef =
    useRef<IslandDefinition | null>(null);

  /**
   * Remember the island before navigating
   * to its educational destination.
   */
  const handleDeparture = useCallback(
    (island: IslandDefinition) => {
      departedIslandRef.current = island;
    },
    []
  );

  /**
   * Restore the educational return journey
   * when the preserved homepage becomes active.
   */
  useLayoutEffect(() => {
    const departedIsland =
      departedIslandRef.current;

    if (departedIsland === null) {
      return;
    }

    departedIslandRef.current = null;

    setInitialReturningIsland(departedIsland);

    setWorldVersion((version) => version + 1);
  }, []);

  return (
    <IslandWorldContent
      key={worldVersion}
      initialReturningIsland={
        initialReturningIsland
      }
      onDeparture={handleDeparture}
    />
  );
}

/**
 * Renders the original Anadolu Adalari world
 * and manages island selection, outbound journeys,
 * reverse journeys, dialogs and educational navigation.
 */
function IslandWorldContent({
  initialReturningIsland,
  onDeparture,
}: IslandWorldContentProps) {
  const router = useRouter();

  const [selectedIsland, setSelectedIsland] =
    useState<IslandDefinition | null>(
      initialReturningIsland
    );

  const [journeyStatus, setJourneyStatus] =
    useState<JourneyStatus>(
      initialReturningIsland
        ? "returning"
        : "idle"
    );

  const [
    restoreReturnPosition,
    setRestoreReturnPosition,
  ] = useState(
    initialReturningIsland !== null
  );

  const pendingFocusIslandId =
    useRef<IslandDefinition["id"] | null>(
      initialReturningIsland?.id ?? null
    );

  const pendingNavigationRef =
    useRef<string | null>(null);

  /**
   * Start an island journey.
   */
  const handleIslandSelect = useCallback(
    (island: IslandDefinition) => {
      if (
        journeyStatus !== "idle" ||
        selectedIsland !== null
      ) {
        return;
      }

      pendingNavigationRef.current = null;

      setSelectedIsland(island);
      setJourneyStatus("traveling");
    },
    [journeyStatus, selectedIsland]
  );

  /**
   * Cancel outbound travel or start
   * the original island return animation.
   */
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

  /**
   * Complete the outbound island journey.
   */
  const handleIslandArrival = useCallback(() => {
    setJourneyStatus((currentStatus) => {
      if (currentStatus !== "traveling") {
        return currentStatus;
      }

      return "arrived";
    });
  }, []);

  /**
   * Complete the original reverse journey
   * and restore normal island interactions.
   */
  const handleIslandReturnComplete =
    useCallback(() => {
      setRestoreReturnPosition(false);
      setSelectedIsland(null);
      setJourneyStatus("idle");
    }, []);

  /**
   * Restore island keyboard focus after
   * cancellation, dialog return or
   * educational destination return.
   */
  useEffect(() => {
    if (
      journeyStatus !== "idle" ||
      pendingFocusIslandId.current === null
    ) {
      return;
    }

    const islandId =
      pendingFocusIslandId.current;

    const frameId = requestAnimationFrame(() => {
      const islandElement =
        document.querySelector<SVGElement>(
          `#world-islands .island[data-i="${islandId}"]`
        );

      islandElement?.focus({
        preventScroll: true,
      });

      pendingFocusIslandId.current = null;
    });

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [journeyStatus]);

  /**
   * Navigate to an active educational destination
   * after completing the original outbound journey.
   */
  useEffect(() => {
    if (
      journeyStatus !== "arrived" ||
      !selectedIsland?.destinationHref
    ) {
      return;
    }

    const destinationHref =
      selectedIsland.destinationHref;

    if (
      pendingNavigationRef.current ===
      destinationHref
    ) {
      return;
    }

    pendingNavigationRef.current =
      destinationHref;

    // Preserve the selected island so the
    // original reverse journey can be restored
    // when returning to Anadolu Adalari.

    onDeparture(selectedIsland);

    router.push(destinationHref);
  }, [
    journeyStatus,
    selectedIsland,
    router,
    onDeparture,
  ]);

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
        <WorldDefinitions />

        <WorldLandscape />

        <WorldIslands
          selectedIslandId={
            selectedIsland?.id ?? null
          }
          isReturning={
            journeyStatus === "returning"
          }
          restoreReturnPosition={
            restoreReturnPosition
          }
          onSelect={handleIslandSelect}
          onReset={handleIslandReset}
          onArrival={handleIslandArrival}
          onReturnComplete={
            handleIslandReturnComplete
          }
        />

        <WorldTravelers />
      </svg>



      {/* Outbound island journey controls */}
      {selectedIsland &&
        journeyStatus === "traveling" && (
          <>
            <span
              role="status"
              className={styles.journeyAnnouncement}
            >
              {selectedIsland.name} adasına gidiliyor.
            </span>

            <button
              type="button"
              className={styles.cancelJourneyButton}
              onClick={handleIslandReset}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.preventDefault();
                  handleIslandReset();
                }
              }}
              aria-label="Ada yolculuğunu iptal et"
            >
              <span aria-hidden="true">×</span>
              İptal
            </button>
          </>
        )}

      {/* Availability dialogs for unopened islands */}
      {journeyStatus === "arrived" &&
        selectedIsland &&
        !selectedIsland.destinationHref && (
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

      {/* Independent educational navigation */}
      {journeyStatus === "idle" && (
        <SiteNavigation variant="floating" />
      )}

    </section>
  );
}
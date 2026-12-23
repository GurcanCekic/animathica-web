"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";

import WorldDefinitions from
  "@/components/home/WorldDefinitions";

import WorldLandscape from
  "@/components/home/WorldLandscape";

import { worldIslandArtwork } from
  "@/components/home/worldIslandArtwork";

import { markIntroCompleted } from
  "@/components/home/introSession";

import {
  applyIslandTransform,
  getIslandTravelTransform,
} from "@/components/home/worldIslandMotion";

import {
  getIslandById,
  type IslandId,
} from "@/components/home/worldIslandData";

import styles from "./IslandEnvironment.module.css";

interface IslandEnvironmentProps {
  islandId: IslandId;
}

const islandMarkup = {
  __html: worldIslandArtwork,
};

const WORLD_CENTER = {
  x: 800,
  y: 450,
};

export default function IslandEnvironment({
  islandId,
}: IslandEnvironmentProps) {
  const islandsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    markIntroCompleted();
  }, []);

  useLayoutEffect(() => {
    const container = islandsRef.current;

    if (!container) return;

    const definition = getIslandById(islandId);

    if (!definition) return;

    const islands =
      container.querySelectorAll<SVGGElement>(
        ".island"
      );

    islands.forEach((island) => {
      const id = Number(
        island.getAttribute("data-i")
      );

      const isSelected = id === islandId;

      // Decorative artwork must not be interactive.
      island.removeAttribute("tabindex");
      island.removeAttribute("role");
      island.removeAttribute("aria-label");
      island.removeAttribute("aria-pressed");
      island.removeAttribute("aria-disabled");

      island.classList.remove("active", "dim");

      island.style.display =
        isSelected ? "" : "none";

      if (!isSelected) return;

      const transform =
        getIslandTravelTransform(
          {
            x: definition.x,
            y: definition.y,
          },
          WORLD_CENTER,
          1
        );

      applyIslandTransform(island, transform);
    });

    container.dataset.ready = "true";
  }, [islandId]);

  return (
    <div
      className={styles.environment}
      aria-hidden="true"
      inert
    >
      <svg
        className={styles.world}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
      >
        <WorldDefinitions />

        <WorldLandscape />

        <g
          ref={islandsRef}
          className={styles.islands}
          dangerouslySetInnerHTML={islandMarkup}
        />
      </svg>
    </div>
  );
}
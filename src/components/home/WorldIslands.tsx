
"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type MouseEvent,
  type KeyboardEvent,
} from "react";

import { worldIslandArtwork } from "./worldIslandArtwork";

import {
  getWorldViewportCenter,
  getIslandTravelTransform,
  applyIslandTransform,
  getIslandReturnTravelerPosition,
  getCurrentIslandTransform,
  getIslandReturnTransform,
} from "./worldIslandMotion";

import {
  WORLD_TRAVEL_DURATION,
  WORLD_RETURN_DURATION,
  drawTravelers,
  getTravelerPosition,
  type TravelerPosition,
} from "./worldTravelerMotion";

import {
  TRAVELER_ORIGIN,
} from "./worldTravelerArtwork";

import {
  getIslandById,
  type IslandId,
  type IslandDefinition,
} from "./worldIslandData";

interface WorldIslandsProps {
  selectedIslandId: IslandId | null;
  isReturning: boolean;
  restoreReturnPosition?: boolean;
  onSelect: (island: IslandDefinition) => void;
  onReset: () => void;
  onArrival: () => void;
  onReturnComplete: () => void;
}

const islandMarkup = {
  __html: worldIslandArtwork,
};


const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

const UNAVAILABLE_LABEL = "Henüz açık değil";

/**
 * Synchronize an island's availability label
 * without modifying the original SVG artwork.
 */
function syncIslandAvailability(
  island: SVGGElement,
  definition: IslandDefinition
) {
  const isAvailable = Boolean(
    definition.destinationHref
  );

  const floatingGroup =
    island.querySelector<SVGGElement>(".float");

  if (!floatingGroup) return;

  const existingLabel =
    floatingGroup.querySelector<SVGGElement>(
      ".availability-label"
    );

  island.setAttribute(
    "aria-label",
    isAvailable
      ? definition.name
      : `${definition.name} — ${UNAVAILABLE_LABEL}`
  );

  // Available islands must not have a status label.

  if (isAvailable) {
    existingLabel?.remove();
    return;
  }

  // Prevent duplicate labels during React updates.

  if (existingLabel) return;

  const label = document.createElementNS(
    SVG_NAMESPACE,
    "g"
  );

  label.setAttribute(
    "class",
    "availability-label"
  );

  label.setAttribute(
    "transform",
    "translate(0 68)"
  );

  label.setAttribute(
    "aria-hidden",
    "true"
  );

  const background = document.createElementNS(
    SVG_NAMESPACE,
    "rect"
  );

  background.setAttribute("x", "-95");
  background.setAttribute("y", "-14");
  background.setAttribute("width", "190");
  background.setAttribute("height", "28");
  background.setAttribute("rx", "14");

  const text = document.createElementNS(
    SVG_NAMESPACE,
    "text"
  );

  text.setAttribute("x", "0");
  text.setAttribute("y", "5");
  text.setAttribute("text-anchor", "middle");

  text.textContent = UNAVAILABLE_LABEL;

  label.append(background, text);

  floatingGroup.appendChild(label);
}

/**
 * Identify the island associated with
 * a mouse or keyboard event.
 */
function findIsland(
  target: EventTarget | null,
  container: SVGGElement
): IslandDefinition | undefined {
  if (!(target instanceof Element)) {
    return undefined;
  }

  const island = target.closest(".island");

  if (!island || !container.contains(island)) {
    return undefined;
  }

  const id = island.getAttribute("data-i");

  if (id === null) {
    return undefined;
  }

  return getIslandById(Number(id));
}

export default function WorldIslands({
  selectedIslandId,
  isReturning,
  restoreReturnPosition = false,
  onSelect,
  onReset,
  onArrival,
  onReturnComplete,
}: WorldIslandsProps) {
  const islandsRef = useRef<SVGGElement>(null);

  const travelerPositionRef =
    useRef<TravelerPosition>({
      ...TRAVELER_ORIGIN,
    });

  /**
   * Synchronize React selection state
   * with the original SVG island elements.
   */
  useLayoutEffect(() => {
    const container = islandsRef.current;

    if (!container) return;

    const islands =
      container.querySelectorAll<SVGGElement>(
        ".island"
      );

    const hasSelection =
      selectedIslandId !== null;


  islands.forEach((island) => {
    const id = Number(
      island.getAttribute("data-i")
    );

    const definition = getIslandById(id);

    if (definition) {
      syncIslandAvailability(
        island,
        definition
      );
    }

    const isActive =
      hasSelection &&
      id === selectedIslandId;

      const isDimmed =
        hasSelection &&
        !isActive &&
        !isReturning;

      island.classList.toggle(
        "active",
        isActive
      );

      island.classList.toggle(
        "dim",
        isDimmed
      );

      island.setAttribute(
        "aria-pressed",
        String(isActive)
      );

      island.setAttribute(
        "aria-disabled",
        String(hasSelection)
      );

      island.setAttribute(
        "tabindex",
        hasSelection ? "-1" : "0"
      );
    });
  }, [
    selectedIslandId,
    isReturning,
  ]);

  /**
   * Original outbound island journey.
   *
   * Synchronize island zoom, superhero movement
   * and journey completion.
   */
  useEffect(() => {
    if (
      selectedIslandId === null ||
      restoreReturnPosition
    ) {
      return;
    }

    const container = islandsRef.current;

    if (!container) return;

    const world = container.ownerSVGElement;

    if (!world) return;

    const definition =
      getIslandById(selectedIslandId);

    if (!definition) return;

    const island =
      container.querySelector<SVGGElement>(
        `.island[data-i="${selectedIslandId}"]`
      );

    const travelers =
      world.querySelector<SVGGElement>(
        "#travelers"
      );

    if (!island || !travelers) return;

    const selectedElement = island;
    const travelerContainer = travelers;

    const originalTransform =
      selectedElement.getAttribute("transform");

    const originalNextSibling =
      selectedElement.nextSibling;

    const origin = {
      x: definition.x,
      y: definition.y,
    };

    const travelerOrigin = {
      ...travelerPositionRef.current,
    };

    const center =
      getWorldViewportCenter(world);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frameId = 0;
    let completed = false;
    let cancelled = false;

    const begin = performance.now();

    // Keep the selected island above the other
    // islands and below the superhero layer.

    container.appendChild(selectedElement);

    drawTravelers(
      travelerContainer,
      travelerOrigin
    );

    function renderFrame(
      progress: number,
      elapsedSeconds: number
    ) {
      const islandTransform =
        getIslandTravelTransform(
          origin,
          center,
          progress
        );

      applyIslandTransform(
        selectedElement,
        islandTransform
      );

      const travelerPosition =
        getTravelerPosition(
          travelerOrigin,
          islandTransform,
          islandTransform.scale,
          progress
        );

      const walk = Math.min(
        1,
        progress * 1.8
      );

      const walking = walk < 1;

      drawTravelers(
        travelerContainer,
        travelerPosition,
        elapsedSeconds,
        walking
      );
    }

    /**
     * Complete the outbound journey only once.
     */
    function completeJourney() {
      if (cancelled || completed) {
        return;
      }

      completed = true;

      cancelAnimationFrame(frameId);
      frameId = 0;

      renderFrame(
        1,
        WORLD_TRAVEL_DURATION / 1000
      );

      travelerPositionRef.current =
        getIslandReturnTravelerPosition({
          x: origin.x,
          y: origin.y,
          scale: 1,
        });

      onArrival();
    }

    function animate(now: number) {
      frameId = 0;

      if (cancelled || completed) return;

      if (reducedMotion.matches) {
        completeJourney();
        return;
      }

      const elapsed = Math.max(
        0,
        now - begin
      );

      const progress = Math.min(
        1,
        elapsed / WORLD_TRAVEL_DURATION
      );

      if (progress >= 1) {
        completeJourney();
        return;
      }

      renderFrame(
        progress,
        elapsed / 1000
      );

      frameId =
        requestAnimationFrame(animate);
    }

    function handleMotionChange(
      event: MediaQueryListEvent
    ) {
      if (cancelled || completed) return;

      if (event.matches) {
        completeJourney();
      }
    }

    reducedMotion.addEventListener(
      "change",
      handleMotionChange
    );

    // Start on the next animation frame.
    // Reduced motion completes on that frame.

    frameId =
      requestAnimationFrame(animate);

    /**
     * Cancel pending work and restore the
     * original world when selection ends.
     */
    return () => {
      cancelled = true;

      cancelAnimationFrame(frameId);
      frameId = 0;

      reducedMotion.removeEventListener(
        "change",
        handleMotionChange
      );

      if (originalTransform !== null) {
        selectedElement.setAttribute(
          "transform",
          originalTransform
        );
      } else {
        selectedElement.removeAttribute(
          "transform"
        );
      }

      if (
        selectedElement.parentNode === container
      ) {
        container.insertBefore(
          selectedElement,
          originalNextSibling?.parentNode === container
            ? originalNextSibling
            : null
        );
      }

      drawTravelers(
        travelerContainer,
        travelerPositionRef.current
      );
    };
  }, [
    selectedIslandId,
    restoreReturnPosition,
    onArrival,
  ]);

  /**
   * Restore the completed outbound transformation
   * when returning from an educational destination.
   *
   * This prepares the enlarged island before
   * the browser paints the restored world.
   */
  useLayoutEffect(() => {
    if (
      !restoreReturnPosition ||
      !isReturning ||
      selectedIslandId === null
    ) {
      return;
    }

    const container = islandsRef.current;

    if (!container) return;

    const world = container.ownerSVGElement;

    if (!world) return;

    const definition =
      getIslandById(selectedIslandId);

    if (!definition) return;

    const island =
      container.querySelector<SVGGElement>(
        `.island[data-i="${selectedIslandId}"]`
      );

    if (!island) return;

    const originalTransform =
      island.getAttribute("transform");

    const originalNextSibling =
      island.nextSibling;

    const origin = {
      x: definition.x,
      y: definition.y,
    };

    const center =
      getWorldViewportCenter(world);

    const islandTransform =
      getIslandTravelTransform(
        origin,
        center,
        1
      );

    // Keep the restored island above
    // the other island artwork.

    container.appendChild(island);

    applyIslandTransform(
      island,
      islandTransform
    );

    return () => {
      if (originalTransform !== null) {
        island.setAttribute(
          "transform",
          originalTransform
        );
      } else {
        island.removeAttribute("transform");
      }

      if (island.parentNode === container) {
        container.insertBefore(
          island,
          originalNextSibling?.parentNode === container
            ? originalNextSibling
            : null
        );
      }
    };
  }, [
    restoreReturnPosition,
    isReturning,
    selectedIslandId,
  ]);

  /**
   * Original reverse island journey.
   *
   * Animate the selected island back to
   * its original world position.
   *
   * Supports both prototype dialog returns
   * and educational destination returns.
   */
  useEffect(() => {
    if (
      !isReturning ||
      selectedIslandId === null
    ) {
      return;
    }

    const container = islandsRef.current;

    if (!container) return;

    const world = container.ownerSVGElement;

    if (!world) return;

    const definition =
      getIslandById(selectedIslandId);

    if (!definition) return;

    const island =
      container.querySelector<SVGGElement>(
        `.island[data-i="${selectedIslandId}"]`
      );

    const travelers =
      world.querySelector<SVGGElement>(
        "#travelers"
      );

    if (!island || !travelers) return;

    const selectedElement = island;
    const travelerContainer = travelers;

    const currentTransform =
      getCurrentIslandTransform(
        selectedElement
      );

    if (!currentTransform) {
      onReturnComplete();
      return;
    }

    const from = currentTransform;

    /**
     * Restore the characters to the enlarged
     * island when returning from educational
     * content.
     */
    if (restoreReturnPosition) {
      const travelerPosition =
        getIslandReturnTravelerPosition(from);

      drawTravelers(
        travelerContainer,
        travelerPosition,
        0,
        false
      );
    }

    const origin = {
      x: definition.x,
      y: definition.y,
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frameId = 0;
    let completed = false;
    let cancelled = false;

    const begin = performance.now();

    function renderReturnFrame(
      progress: number
    ) {
      const islandTransform =
        getIslandReturnTransform(
          from,
          origin,
          progress
        );

      applyIslandTransform(
        selectedElement,
        islandTransform
      );

      const travelerPosition =
        getIslandReturnTravelerPosition(
          islandTransform
        );

      drawTravelers(
        travelerContainer,
        travelerPosition,
        0,
        false
      );
    }

    /**
     * Complete the reverse journey only once.
     */
    function completeReturn() {
      if (cancelled || completed) {
        return;
      }

      completed = true;

      cancelAnimationFrame(frameId);
      frameId = 0;

      renderReturnFrame(1);

      travelerPositionRef.current =
        getIslandReturnTravelerPosition({
          x: origin.x,
          y: origin.y,
          scale: 1,
        });

      onReturnComplete();
    }

    function animateReturn(now: number) {
      frameId = 0;

      if (cancelled || completed) {
        return;
      }

      if (reducedMotion.matches) {
        completeReturn();
        return;
      }

      const elapsed = Math.max(
        0,
        now - begin
      );

      const progress = Math.min(
        1,
        elapsed / WORLD_RETURN_DURATION
      );

      if (progress >= 1) {
        completeReturn();
        return;
      }

      renderReturnFrame(progress);

      frameId =
        requestAnimationFrame(
          animateReturn
        );
    }

    function handleMotionChange(
      event: MediaQueryListEvent
    ) {
      if (
        !cancelled &&
        !completed &&
        event.matches
      ) {
        completeReturn();
      }
    }

    reducedMotion.addEventListener(
      "change",
      handleMotionChange
    );

    frameId =
      requestAnimationFrame(
        animateReturn
      );

    return () => {
      cancelled = true;

      cancelAnimationFrame(frameId);
      frameId = 0;

      reducedMotion.removeEventListener(
        "change",
        handleMotionChange
      );
    };
  }, [
    isReturning,
    selectedIslandId,
    restoreReturnPosition,
    onReturnComplete,
  ]);

  /**
   * Mouse interaction.
   */
  function handleClick(
    event: MouseEvent<SVGGElement>
  ) {
    if (selectedIslandId !== null) return;

    const island = findIsland(
      event.target,
      event.currentTarget
    );

    if (island) {
      onSelect(island);
    }
  }

  /**
   * Keyboard interaction.
   */
  function handleKeyDown(
    event: KeyboardEvent<SVGGElement>
  ) {
    if (event.key === "Escape") {
      event.preventDefault();
      onReset();
      return;
    }

    if (selectedIslandId !== null) return;

    if (
      event.key !== "Enter" &&
      event.key !== " "
    ) {
      return;
    }

    const island = findIsland(
      event.target,
      event.currentTarget
    );

    if (!island) return;

    event.preventDefault();

    if (!event.repeat) {
      onSelect(island);
    }
  }

  return (
    <g
      id="world-islands"
      ref={islandsRef}
      className={
        isReturning
          ? "returning"
          : undefined
      }
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      dangerouslySetInnerHTML={islandMarkup}
    />
  );
}
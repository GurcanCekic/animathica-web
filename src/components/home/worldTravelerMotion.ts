import {
  TRAVELER_ORIGIN,
  TRAVELER_SCALE,
  TRAVELER_HORIZONTAL_OFFSET,
  TRAVELER_VERTICAL_OFFSET,
} from "./worldTravelerArtwork";

export interface TravelerPosition {
  x: number;
  y: number;
}

export const WORLD_TRAVEL_DURATION = 5000;
export const WORLD_RETURN_DURATION = 3000;

export function smoothStep(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));

  return p * p * (3 - 2 * p);
}

export function drawTravelers(
  container: SVGGElement,
  position: TravelerPosition,
  elapsedSeconds = 0,
  walking = false
): void {
  const heroes =
    container.querySelectorAll<SVGGElement>(
      ":scope > g[data-traveler]"
    );

  heroes.forEach((hero) => {
    const index =
      hero.getAttribute("data-traveler") === "boy"
        ? 1
        : 0;

    const wave = Math.sin(
      elapsedSeconds * 15 + index
    );

    const swing = walking ? wave * 24 : 0;

    const bounce = walking
      ? Math.abs(wave) * 4
      : 0;

    const horizontalOffset =
      index === 1
        ? TRAVELER_HORIZONTAL_OFFSET
        : -TRAVELER_HORIZONTAL_OFFSET;

    const x = position.x + horizontalOffset;

    const y =
      position.y -
      TRAVELER_VERTICAL_OFFSET -
      bounce;

    hero.setAttribute(
      "transform",
      `translate(${x} ${y}) scale(${TRAVELER_SCALE})`
    );

    const limbs = [
      {
        part: "leg1",
        angle: swing,
        cx: -12,
        cy: 75,
      },
      {
        part: "leg2",
        angle: -swing,
        cx: 12,
        cy: 75,
      },
      {
        part: "arm1",
        angle: -swing,
        cx: -24,
        cy: 36,
      },
      {
        part: "arm2",
        angle: swing,
        cx: 24,
        cy: 36,
      },
    ];

    limbs.forEach(({ part, angle, cx, cy }) => {
      hero
        .querySelector(`[data-part="${part}"]`)
        ?.setAttribute(
          "transform",
          `rotate(${angle} ${cx} ${cy})`
        );
    });
  });
}

export function getTravelerPosition(
  from: TravelerPosition,
  target: TravelerPosition,
  islandScale: number,
  progress: number
): TravelerPosition {
  const p = Math.max(0, Math.min(1, progress));

  const walk = Math.min(1, p * 1.8);

  const w = smoothStep(walk);

  return {
    x: from.x + (target.x - from.x) * w,

    y:
      from.y +
      (target.y + 25 * islandScale - from.y) * w -
      Math.sin(Math.PI * walk) * 45,
  };
}

export function resetTravelers(
  container: SVGGElement
): void {
  drawTravelers(container, TRAVELER_ORIGIN);
}
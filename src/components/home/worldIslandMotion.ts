import {
  smoothStep,
  type TravelerPosition,
} from "./worldTravelerMotion";

export interface IslandTransform {
  x: number;
  y: number;
  scale: number;
}

export const ISLAND_INITIAL_SCALE = 1;
export const ISLAND_TARGET_SCALE = 2.25;

export function getWorldViewportCenter(
  world: SVGSVGElement
): TravelerPosition {
  const matrix = world.getScreenCTM();

  if (!matrix) {
    const viewBox = world.viewBox.baseVal;

    return {
      x: viewBox.x + viewBox.width / 2,
      y: viewBox.y + viewBox.height / 2,
    };
  }

  const center = new DOMPoint(
    window.innerWidth / 2,
    window.innerHeight / 2
  ).matrixTransform(matrix.inverse());

  return {
    x: center.x,
    y: center.y,
  };
}

export function getIslandTravelTransform(
  origin: TravelerPosition,
  center: TravelerPosition,
  progress: number
): IslandTransform {
  const q = smoothStep(progress);

  return {
    x: origin.x + (center.x - origin.x) * q,

    y: origin.y + (center.y - origin.y) * q,

    scale:
      ISLAND_INITIAL_SCALE +
      (ISLAND_TARGET_SCALE -
        ISLAND_INITIAL_SCALE) *
        q,
  };
}

export function applyIslandTransform(
  island: SVGGElement,
  transform: IslandTransform
): void {
  const { x, y, scale } = transform;

  island.setAttribute(
    "transform",
    `translate(${x} ${y}) scale(${scale})`
  );
}

export function getCurrentIslandTransform(
  island: SVGGElement
): IslandTransform | null {
  const matrix =
    island.transform.baseVal
      .consolidate()?.matrix;

  if (!matrix) {
    return null;
  }

  return {
    x: matrix.e,
    y: matrix.f,
    scale: matrix.a,
  };
}

export function getIslandReturnTransform(
  from: IslandTransform,
  origin: TravelerPosition,
  progress: number
): IslandTransform {
  const q = smoothStep(progress);

  return {
    x: from.x + (origin.x - from.x) * q,

    y: from.y + (origin.y - from.y) * q,

    scale:
      from.scale +
      (ISLAND_INITIAL_SCALE - from.scale) * q,
  };
}

export function getIslandReturnTravelerPosition(
  islandTransform: IslandTransform
): TravelerPosition {
  return {
    x: islandTransform.x,

    y:
      islandTransform.y +
      25 * islandTransform.scale,
  };
}
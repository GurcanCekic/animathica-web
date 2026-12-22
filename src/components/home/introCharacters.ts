import { getHeroProgress } from "./introTimeline";

function getSvgGroup(
  root: HTMLElement,
  id: string
): SVGGElement {
  const element =
    root.querySelector<SVGGElement>(`#${id}`);

  if (!element) {
    throw new Error(
      `Animathica SVG element is missing: ${id}`
    );
  }

  return element;
}

function rotate(
  element: SVGGElement,
  angle: number,
  cx: number,
  cy: number
): void {
  element.setAttribute(
    "transform",
    `rotate(${angle} ${cx} ${cy})`
  );
}

export function createCharacterAnimator(
  root: HTMLElement
) {
  // Girl SVG elements.
  const girl = getSvgGroup(root, "girl");
  const leg1 = getSvgGroup(root, "leg1");
  const leg2 = getSvgGroup(root, "leg2");
  const arm1 = getSvgGroup(root, "arm1");
  const arm2 = getSvgGroup(root, "arm2");

  // Boy SVG elements.
  const boy = getSvgGroup(root, "boy");
  const bLeg1 = getSvgGroup(root, "b_leg1");
  const bLeg2 = getSvgGroup(root, "b_leg2");
  const bArm1 = getSvgGroup(root, "b_arm1");
  const bArm2 = getSvgGroup(root, "b_arm2");

  function update(t: number): void {
    // Original walking progress.
    const walk = Math.min(t / 4, 1);

    // Original girl horizontal position.
    const x = 150 + 155 * walk;

    // Original vertical bouncing.
    const bob =
      t < 4
        ? Math.abs(Math.sin(t * 9)) * 6
        : Math.sin(t * 3) * 3;

    // Original superhero transformation progress.
    const hero = getHeroProgress(t);

    // Original walking limb swing.
    const swing =
      t < 4 ? Math.sin(t * 9) * 23 : 0;

    // Girl position and scale.
    girl.setAttribute(
      "transform",
      `translate(${x} ${180 - bob - hero * 35})
       scale(${1 + hero * 0.48})`
    );

    // Girl limb movements.
    rotate(leg1, swing, -12, 75);
    rotate(leg2, -swing, 12, 75);

    rotate(
      arm1,
      -swing - hero * 35,
      -24,
      36
    );

    rotate(
      arm2,
      swing + hero * 95,
      24,
      36
    );

    // Boy position and scale.
    boy.setAttribute(
      "transform",
      `translate(${650 - 155 * walk}
       ${180 - bob - hero * 35})
       scale(${1 + hero * 0.48})`
    );

    // Boy limb movements.
    rotate(bLeg1, -swing, -12, 75);
    rotate(bLeg2, swing, 12, 75);

    rotate(
      bArm1,
      swing - hero * 95,
      -24,
      36
    );

    rotate(
      bArm2,
      -swing + hero * 35,
      24,
      36
    );
  }

  function reset(): void {
    update(0);
  }

  return {
    update,
    reset,
  };
}
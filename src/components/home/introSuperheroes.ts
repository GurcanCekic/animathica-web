import { getHeroProgress } from "./introTimeline";

function getSvgElement<T extends SVGElement>(
  root: HTMLElement,
  id: string
): T {
  const element = root.querySelector<T>(`#${id}`);

  if (!element) {
    throw new Error(
      `Animathica superhero element is missing: ${id}`
    );
  }

  return element;
}

export function createSuperheroAnimator(
  root: HTMLElement
) {
  // Original energy effects.
  const power = getSvgElement<SVGGElement>(
    root,
    "power"
  );

  const ring1 = getSvgElement<SVGElement>(
    root,
    "ring1"
  );

  const ring2 = getSvgElement<SVGElement>(
    root,
    "ring2"
  );

  // Girl superhero elements.
  const cloak = getSvgElement<SVGPathElement>(
    root,
    "cloak"
  );

  const star = getSvgElement<SVGElement>(
    root,
    "star"
  );

  // Boy superhero elements.
  const bCloak = getSvgElement<SVGPathElement>(
    root,
    "b_cloak"
  );

  const bStar = getSvgElement<SVGElement>(
    root,
    "b_star"
  );

  function update(t: number): void {
    // Original transformation progress.
    const hero = getHeroProgress(t);

    // Original energy rings and power label.
    power.setAttribute(
      "opacity",
      String(hero)
    );

    ring1.setAttribute(
      "stroke-dashoffset",
      String(-t * 18)
    );

    ring2.setAttribute(
      "stroke-dashoffset",
      String(t * 18)
    );

    // Original girl cape.
    cloak.setAttribute(
      "opacity",
      String(hero)
    );

    cloak.setAttribute(
      "d",
      `M-17 28
       Q${-60 + Math.sin(t * 5) * 10} 55
       -53 125
       Q-10 106 20 125
       L23 30Z`
    );

    // Original girl chest star.
    star.setAttribute(
      "opacity",
      String(hero)
    );

    // Original boy cape.
    bCloak.setAttribute(
      "opacity",
      String(hero)
    );

    bCloak.setAttribute(
      "d",
      `M-17 28
       Q-20 60 -20 125
       Q10 106 53 125
       Q${60 + Math.sin(t * 5) * 10} 55
       23 30Z`
    );

    // Original boy chest star.
    bStar.setAttribute(
      "opacity",
      String(hero)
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
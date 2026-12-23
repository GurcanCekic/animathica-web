export const TRAVELER_ORIGIN = {
  x: 800,
  y: 435,
} as const;

export const TRAVELER_SCALE = 0.32;

export const TRAVELER_HORIZONTAL_OFFSET = 25;

export const TRAVELER_VERTICAL_OFFSET = 48;

export function createTravelerArtwork(
  source: SVGGElement,
  character: "girl" | "boy"
): SVGGElement {
  const traveler = source.cloneNode(true) as SVGGElement;

  traveler.removeAttribute("id");

  traveler.setAttribute("data-traveler", character);
  traveler
  .querySelectorAll('[fill="url(#cape)"]')
  .forEach((element) => {
    element.setAttribute(
      "fill",
      "url(#traveler-cape)"
    );
  });

  traveler
    .querySelectorAll("[id]")
    .forEach((element) => {
      const originalId = element.getAttribute("id");

      if (!originalId) return;

      const part = originalId.replace(/^b_/, "");

      element.setAttribute("data-part", part);

      element.removeAttribute("id");
    });

  traveler
    .querySelectorAll(
      '[data-part="cloak"], [data-part="star"]'
    )
    .forEach((element) => {
      element.setAttribute("opacity", "1");
    });

  const horizontalOffset =
    character === "girl"
      ? -TRAVELER_HORIZONTAL_OFFSET
      : TRAVELER_HORIZONTAL_OFFSET;

  const x = TRAVELER_ORIGIN.x + horizontalOffset;

  const y = TRAVELER_ORIGIN.y - TRAVELER_VERTICAL_OFFSET;

  traveler.setAttribute(
    "transform",
    `translate(${x} ${y}) scale(${TRAVELER_SCALE})`
  );

  const limbs = [
    { part: "leg1", cx: -12, cy: 75 },
    { part: "leg2", cx: 12, cy: 75 },
    { part: "arm1", cx: -24, cy: 36 },
    { part: "arm2", cx: 24, cy: 36 },
  ];

  limbs.forEach(({ part, cx, cy }) => {
    traveler
      .querySelector(`[data-part="${part}"]`)
      ?.setAttribute(
        "transform",
        `rotate(0 ${cx} ${cy})`
      );
  });

  return traveler;
}
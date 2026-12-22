
const SVG_NS = "http://www.w3.org/2000/svg";

const COLORS = [
  "#ff565f",
  "#ffd95c",
  "#82d44d",
  "#16b9d5",
  "#ff9053",
  "#9c91f7",
  "#d36ee4",
];

const SYMBOLS = [
  ["π", 0],
  ["√", 1],
  ["½", 2],
  ["×", 3],
  ["∞", 4],
  ["△", 5],
  ["atom", 6],
  ["planet", 3],
  ["dna", 0],
  ["flask", 2],
  ["bulb", 1],
  ["cube", 5],
  ["book", 4],
  ["magnet", 0],
] as const;

const ART: Record<string, string> = {
  atom: `
    <ellipse rx="29" ry="11"/>
    <ellipse rx="29" ry="11"
      transform="rotate(60)"/>
    <ellipse rx="29" ry="11"
      transform="rotate(120)"/>
    <circle r="4" fill="currentColor"/>
  `,

  planet: `
    <circle r="20"
      fill="currentColor"
      fill-opacity=".18"/>
    <ellipse rx="34" ry="9"
      transform="rotate(-25)"/>
  `,

  dna: `
    <path d="M-16 -29 C30 -10 -30 10 16 29
      M16 -29 C-30 -10 30 10 -16 29
      M-11 -22 H11 M-10 -8 H10
      M-10 8 H10 M-11 22 H11"/>
  `,

  flask: `
    <path d="M-9 -28 H9
      M-6 -28 V-7 L-25 22
      Q-28 28 -18 28 H18
      Q28 28 25 22 L6 -7 V-28
      M-17 10 H17"/>
    <circle cx="-5" cy="17" r="3"/>
  `,

  bulb: `
    <path d="M-12 15 Q-12 7 -20 0
      A22 22 0 1 1 20 0
      Q12 7 12 15 Z
      M-10 22 H10 M-6 28 H6
      M0 -34 V-40
      M-30 -22 L-36 -27
      M30 -22 L36 -27"/>
  `,

  cube: `
    <path d="M0 -29 L26 -15 V15
      L0 29 -26 15 V-15 Z
      M-26 -15 L0 0 26 -15
      M0 0 V29"/>
  `,

  book: `
    <path d="M0 -19 Q-15 -30 -31 -21
      V20 Q-15 12 0 24
      Q15 12 31 20 V-21
      Q15 -30 0 -19 Z
      M0 -19 V24
      M-23 -9 L-8 -5
      M8 -5 L23 -9"/>
  `,

  magnet: `
    <path d="M-23 -25 V5
      A23 23 0 0 0 23 5
      V-25 H9 V5
      A9 9 0 0 1 -9 5
      V-25 Z
      M-23 -12 H-9 M9 -12 H23"/>
  `,
};

const SLOTS = [
  [95, 88],
  [205, 65],
  [340, 65],
  [465, 65],
  [595, 65],
  [705, 90],
  [95, 205],
  [705, 205],
  [100, 315],
  [700, 315],
  [215, 345],
  [585, 345],
  [400, 115],
  [400, 345],
];

export function createSymbolAnimator(
  root: HTMLElement
) {
  const symbolGroup =
    root.querySelector<SVGGElement>("#symbols");

  const trailGroup =
    root.querySelector<SVGGElement>("#trails");

  if (!symbolGroup || !trailGroup) {
    throw new Error(
      "Animathica symbol or trail group is missing."
    );
  }

  // Prevent duplicated SVG elements.
  symbolGroup.replaceChildren();
  trailGroup.replaceChildren();

  // Create the original 14 symbols.
  const nodes = SYMBOLS.map(([value, colorIndex]) => {
    const node = document.createElementNS(
      SVG_NS,
      "g"
    );

    node.setAttribute(
      "color",
      COLORS[colorIndex]
    );

    node.dataset.colorIndex = String(colorIndex);
    node.setAttribute("opacity", "0");

    if (ART[value]) {
      node.innerHTML = `
        <g
          stroke="currentColor"
          stroke-width="3.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
        >
          ${ART[value]}
        </g>
      `;
    } else {
      const text = document.createElementNS(
        SVG_NS,
        "text"
      );

      text.setAttribute("fill", "currentColor");
      text.setAttribute("font-size", "66");

      text.setAttribute(
        "dominant-baseline",
        "central"
      );

      text.textContent = value;
      node.append(text);
    }

    symbolGroup.append(node);

    return node;
  });

  // Create one energy trail for each symbol.
  const trails = SYMBOLS.map(([, colorIndex]) => {
    const path = document.createElementNS(
      SVG_NS,
      "path"
    );

    path.setAttribute(
      "stroke",
      COLORS[colorIndex]
    );

    path.setAttribute("stroke-width", "3");
    path.setAttribute("fill", "none");
    path.setAttribute("opacity", "0");

    trailGroup.append(path);

    return path;
  });

  function update(t: number): void {
    nodes.forEach((node, i) => {
      const [x, y] = SLOTS[i];

      // Original appearance delay.
      const delay =
        i < 6
          ? 0.3 + i * 0.20
          : 1.3 + (i - 6) * 0.19;

      const p = Math.max(
        0,
        Math.min(1, (t - delay) / 0.55)
      );

      // Original fading and gathering.
      const fade = Math.max(
        0,
        1 - Math.max(0, (t - 7.8) / 1.7)
      );

      const gather = Math.max(
        0,
        Math.min(1, (t - 7.8) / 1.7)
      );

      // Original floating movement.
      let xx = x + Math.sin(t * 1.6 + i) * 10;
      let yy = y + Math.cos(t * 1.8 + i) * 9;

      // Original absorption progress.
      const absorb = Math.max(
        0,
        Math.min(
          1,
          (t - 4.1 - i * 0.12) / 2.0
        )
      );

      // Alternate between girl and boy.
      const target = i % 2 ? 495 : 305;

      xx += (target - xx) * absorb;
      yy += (225 - yy) * absorb;

      // Original curved energy trail.
      const tail = trails[i];

      tail.setAttribute(
        "d",
        `M${x} ${y}
         Q${(x + target) / 2} ${y - 45}
         ${xx} ${yy}`
      );

      tail.setAttribute(
        "opacity",
        String(Math.sin(Math.PI * absorb) * 0.7)
      );

      // Original symbol movement and scaling.
      node.setAttribute(
        "transform",
        `translate(${xx} ${yy})
         rotate(${Math.sin(t * 1.3 + i) * 9})
         scale(${(0.65 + 0.35 * p) *
           (1 - 0.45 * gather)})`
      );

      node.setAttribute(
        "opacity",
        String(
          p * fade *
          (1 - Math.pow(absorb, 4))
        )
      );
    });
  }

  function reset(): void {
    update(0);
  }

  function cleanup(): void {
    nodes.forEach((node) => node.remove());
    trails.forEach((trail) => trail.remove());
  }

  return {
    update,
    reset,
    cleanup,
  };
}
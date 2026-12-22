
const COLORS = [
  "#ff565f",
  "#ffd95c",
  "#82d44d",
  "#16b9d5",
  "#ff9053",
  "#9c91f7",
  "#d36ee4",
];

const PARTICLE_COUNT = 100;

// Original particle definitions.
const dots = Array.from(
  { length: PARTICLE_COUNT },
  (_, i) => ({
    a: i * 2.399,
    r: 35 + ((i * 73) % 240),
    c: COLORS[i % 7],
    s: 2 + (i % 5),
  })
);

export function createParticleAnimator(
  root: HTMLElement
) {
  const canvas =
    root.querySelector<HTMLCanvasElement>("#fx");

  if (!canvas) {
    throw new Error(
      "Animathica particle canvas is missing."
    );
  }

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error(
      "Canvas 2D context is unavailable."
    );
  }

  const ctx = context;
  const surface = canvas;

  let w = 0;
  let h = 0;

  // Adapt the canvas to its displayed size.
  function resize(): void {
    const rect =
      surface.getBoundingClientRect();

    w = rect.width;
    h = rect.height;

    // Original high-DPI limit.
    const d = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    surface.width = Math.round(w * d);
    surface.height = Math.round(h * d);

    ctx.setTransform(d, 0, 0, d, 0, 0);
  }

  function clear(): void {
    ctx.clearRect(0, 0, w, h);
  }

  function update(
    t: number,
    elapsed: number
  ): void {
    clear();

    for (const dot of dots) {
      // Original orbital movement.
      const a = dot.a + elapsed * 0.16;

      // Original final energy burst.
      const burst =
        t > 7 && t < 10
          ? 1 +
            Math.sin(
              ((t - 7) / 3) * Math.PI
            ) * 0.7
          : 1;

      // Original responsive orbit radius.
      const r =
        dot.r *
        burst *
        (Math.min(w, 800) / 800);

      // Original particle opacity.
      ctx.globalAlpha = Math.min(
        0.65,
        t / 4
      );

      ctx.fillStyle = dot.c;

      ctx.beginPath();

      ctx.arc(
        w / 2 + Math.cos(a) * r * 1.65,
        h / 2 + Math.sin(a) * r,
        dot.s,
        0,
        Math.PI * 2
      );

      ctx.fill();
    }

    // Restore the default drawing opacity.
    ctx.globalAlpha = 1;
  }

  function reset(): void {
    resize();
    clear();
  }

  // Keep the canvas responsive.
  window.addEventListener("resize", resize);

  resize();

  function cleanup(): void {
    window.removeEventListener(
        "resize",
        resize
    );
  }

  return {
    update,
    reset,
    cleanup,
  };
}
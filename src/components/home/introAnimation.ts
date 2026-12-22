
import { createCharacterAnimator } from "./introCharacters";
import { createSymbolAnimator } from "./introSymbols";
import { createParticleAnimator } from "./introParticles";
import { createSuperheroAnimator } from "./introSuperheroes";

export const INTRO_DURATION = 10.04;

export const BRAND_DISPLAY_DURATION = 2000;

type IntroAnimationOptions = {
  root: HTMLDivElement;
  onComplete: () => void;
};

export function startIntroAnimation({
  root,
  onComplete,
}: IntroAnimationOptions): () => void {
  const phase =
    root.querySelector<HTMLElement>("#phase");

  const bar =
    root.querySelector<HTMLElement>("#bar");

  if (!phase || !bar) {
    throw new Error(
      "Animathica introduction elements are missing."
    );
  }

  const characters = createCharacterAnimator(root);
  const symbols = createSymbolAnimator(root);
  const particles = createParticleAnimator(root);
  const superheroes = createSuperheroAnimator(root);

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let frameId = 0;
  let finished = false;

  const start = performance.now();

  phase.textContent = "Keşif başlıyor…";
  bar.style.width = "0%";

  characters.reset();
  symbols.reset();
  particles.reset();
  superheroes.reset();

  function finish() {
    if (finished) return;

    finished = true;

    cancelAnimationFrame(frameId);

    onComplete();
  }

  function tick(now: number) {
    if (finished) return;

    if (reducedMotion.matches) {
      finish();
      return;
    }

    const elapsed = Math.max(
      0,
      (now - start) / 1000
    );

    // Original variable-speed timeline.
    const t = Math.min(
      10,
      elapsed < 3.28
        ? elapsed / 0.8
        : elapsed < 8.28
          ? 4.1 + ((elapsed - 3.28) * 3.7) / 5
          : 7.8 + (elapsed - 8.28) / 0.8
    );

    // Original character movements.
    characters.update(t);

    // Original superhero transformation.
    superheroes.update(t);

    // Educational symbols and trails.
    symbols.update(t);

    // Canvas particle effects.
    particles.update(t, elapsed);

    phase!.textContent =
      t < 2
        ? "MERAK ET"
        : t < 4.1
          ? "KEŞFET"
          : t < 7.8
            ? "BİLGİYLE GÜÇLEN"
            : "BİRLİKTE DAHA GÜÇLÜYÜZ";

    bar!.style.width = `${
      Math.min(
        100,
        (elapsed / INTRO_DURATION) * 100
      )
    }%`;

    if (t >= 10) {
      finish();
      return;
    }

    frameId = requestAnimationFrame(tick);
  }

  frameId = requestAnimationFrame(tick);

  // React lifecycle cleanup.
  return function cleanup() {
    finished = true;

    cancelAnimationFrame(frameId);

    symbols.cleanup();
    particles.cleanup();
  };
}
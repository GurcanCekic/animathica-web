
import { useState } from "react";
import Image from "next/image";
import IntroArtwork from "./IntroArtwork";
import IntroBrand from "./IntroBrand";
import styles from "./AnimathicaIntro.module.css";

export default function AnimathicaIntro() {
  const [isComplete, setIsComplete] = useState(false);

  return (
    <div
      id="intro"
      className={`${styles.intro} ${
        isComplete ? styles.done : ""
      }`}
    >
      <header className={styles.header}>
        <Image
          src="/assets/brand/animathica-logo.webp"
          alt="Animathica"
          width={2000}
          height={2000}
          className={styles.headerLogo}
        />

        <div className={styles.controls}>
          <button
            id="skip"
            type="button"
            className={styles.button}
            hidden={isComplete}
            onClick={() => setIsComplete(true)}
          >
            Atla ↗
          </button>

          <button
            id="replay"
            type="button"
            className={styles.button}
            hidden={!isComplete}
            onClick={() => setIsComplete(false)}
          >
            ↻ Tekrar
          </button>
        </div>
      </header>

      <main id="main" className={styles.main}>
        <canvas
          id="fx"
          className={styles.canvas}
          aria-hidden="true"
        />

        <div className={styles.stage}>
          <IntroArtwork />
        </div>

        <div aria-hidden={!isComplete}>
          <IntroBrand />
        </div>

        <div className={styles.progress}>
          <span id="phase">Keşif başlıyor…</span>

          <div className={styles.track}>
            <div id="bar" className={styles.bar} />
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>© 2026 ANIMATHICA</span>
        <span>MERAKLA BAŞLAR.</span>
      </footer>
    </div>
  );
}
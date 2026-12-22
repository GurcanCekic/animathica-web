import Image from "next/image";

import WorldLandscape from "./WorldLandscape";
import WorldIslands from "./WorldIslands";

import styles from "./IslandWorld.module.css";

export default function IslandWorld() {
  return (
    <section
      id="portal"
      className={styles.portal}
      aria-label="Anadolu Adaları"
    >
      <svg
        id="world"
        className={styles.world}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Original sky gradient */}
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="#249eea" />
            <stop offset=".48" stopColor="#79e0fa" />
            <stop offset="1" stopColor="#fff1ae" />
          </linearGradient>

          {/* Original island rock gradient */}
          <linearGradient id="rock" x2=".7" y2="1">
            <stop stopColor="#c5a27c" />
            <stop offset="1" stopColor="#655b67" />
          </linearGradient>

          {/* Original island grass gradient */}
          <linearGradient id="grass" x2="0" y2="1">
            <stop stopColor="#b9ec61" />
            <stop offset="1" stopColor="#46a86a" />
          </linearGradient>

          {/* Original waterfall gradient */}
          <linearGradient id="water" x2="0" y2="1">
            <stop stopColor="#f0ffff" />

            <stop
              offset="1"
              stopColor="#7cd6e7"
              stopOpacity="0"
            />
          </linearGradient>

          {/* Original decorative tile pattern */}
          <pattern
            id="tile"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <rect
              width="14"
              height="14"
              fill="#12a9c6"
            />

            <path
              d="M7 0 14 7 7 14 0 7Z"
              fill="none"
              stroke="#8cd5c8"
            />
          </pattern>

          {/* Original stone wall pattern */}
          <pattern
            id="stone"
            width="32"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <rect
              width="32"
              height="16"
              fill="#e5c49b"
            />

            <path
              d="M0 0H32 M0 8H32 M16 0V8 M8 8V16 M24 8V16"
              stroke="#b89470"
              strokeOpacity=".45"
            />
          </pattern>

          {/* Original shadow filter */}
          <filter id="shadow">
            <feDropShadow
              dx="0"
              dy="12"
              stdDeviation="12"
              floodColor="#304e69"
              floodOpacity=".3"
            />
          </filter>
        </defs>

        <WorldLandscape />

        <WorldIslands />
      </svg>

      {/* Official Animathica brand logo */}
      <Image
        src="/assets/brand/animathica-logo.webp"
        alt="Animathica"
        width={2000}
        height={2000}
        sizes="(max-width: 766px) 115px, (max-width: 1633px) 15vw, 245px"
        className={styles.logo}
      />
    </section>
  );
}
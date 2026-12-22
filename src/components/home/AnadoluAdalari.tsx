
"use client";

import Image from "next/image";
import styles from "./AnadoluAdalari.module.css";

export default function AnadoluAdalari() {
  return (
    <main className={styles.homepage}>
      <div className={styles.brand}>
        <Image
          src="/assets/brand/animathica-logo.webp"
          alt="Animathica"
          width={2000}
          height={2000}
          className={styles.logo}
        />

        <h1 className={styles.title}>
          Anadolu Adaları
        </h1>

        <p className={styles.subtitle}>
          Nitelikli eğitim her çocuğun hakkı.
        </p>
      </div>
    </main>
  );
}

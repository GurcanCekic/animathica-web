import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import styles from "./admin.module.css";

export const metadata: Metadata = {
  title: "Yönetim | Animathica",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className={styles.shell}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.brand}>Animathica</span>
          <span className={styles.sectionLabel}>Yönetim</span>
        </header>

        {children}

        <footer className={styles.footer}>
          <Link href="/tr/dersler" prefetch={false}>
            Animathica&apos;ya dön
          </Link>
        </footer>
      </div>
    </main>
  );
}

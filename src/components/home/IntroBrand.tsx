
import Image from "next/image";
import styles from "./AnimathicaIntro.module.css";

type IntroBrandProps = {
  isVisible: boolean;
};

export default function IntroBrand({
  isVisible,
}: IntroBrandProps) {
  return (
    <section
      className={styles.copy}
      aria-hidden={!isVisible}
    >
      <Image
        src="/assets/brand/animathica-logo.webp"
        alt="Animathica"
        width={2000}
        height={2000}
        className={styles.brandLogo}
      />

      <span className={styles.pill}>
        BİLGİYLE GÜÇLEN!
      </span>

      <h1 className={styles.brandTitle}>
        Nitelikli eğitim, her çocuğun hakkıdır.
      </h1>

      <p className={styles.brandSubtitle}>
        Merak et. Keşfet. Güçlen.
      </p>
    </section>
  );
}
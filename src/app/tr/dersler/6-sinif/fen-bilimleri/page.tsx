
import type { Metadata } from "next";

import EducationalDestination from
  "@/components/education/EducationalDestination";

export const metadata: Metadata = {
  title: "Bilim Laboratuvarı | Animathica",
  description:
    "Animathica 6. sınıf Fen Bilimleri. " +
    "Bilimin büyüleyici dünyasını birlikte keşfedelim.",
};


export default function SciencePage() {
  return (
    <EducationalDestination
      islandId={1}
      title="Bilim Laboratuvarı"
      eyebrow="6. SINIF · FEN BİLİMLERİ"
      description="Bilimin büyüleyici dünyasını birlikte keşfedelim."
    />
  );
}
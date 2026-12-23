
import type { Metadata } from "next";

import EducationalDestination from
  "@/components/education/EducationalDestination";

export const metadata: Metadata = {
  title: "Matematik Akademisi | Animathica",
  description:
    "Animathica 6. sınıf Matematik Akademisi. " +
    "Matematiğin dünyasını birlikte keşfedelim.",
};

export default function MathematicsPage() {
  return (
    <EducationalDestination
      islandId={0}
      title="Matematik Akademisi"
      eyebrow="6. SINIF · MATEMATİK"
      description="Matematiğin dünyasını keşfetmeye hazır mısın?"
    />
  );
}
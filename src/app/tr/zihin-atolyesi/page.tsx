
import type { Metadata } from "next";

import EducationalDestination from
  "@/components/education/EducationalDestination";

import {
  educationalDemoContent,
} from "@/data/education/demoContent";

export const metadata: Metadata = {
  title: "Zihin Atölyesi | Animathica",
  description:
    "Animathica Zihin Atölyesi. " +
    "Bulmacalar ve zihinsel meydan okumalarla keşfet.",
};


export default function MindWorkshopPage() {
  return (
    <EducationalDestination
      islandId={3}
      title="Zihin Atölyesi"
      eyebrow="DÜŞÜN · KEŞFET · GÜÇLEN"
      description="Eğlenceli bulmacalar ve zihinsel meydan okumalarla düşünme becerilerini geliştir."
      sectionTitle="Etkinlikleri Keşfet"
      sectionDescription="Aşağıdaki kartlar tasarım amaçlı örnek etkinliklerdir. Henüz erişilebilir etkinlikler değildir."
      items={educationalDemoContent["mind-workshop"]}
    />
  );
}
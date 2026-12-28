
import type { Metadata } from "next";

import EducationalDestination from "@/components/education/EducationalDestination";

import type {
  EducationalCardItem,
} from "@/components/education/educationalCardTypes";

import {
  getDemoMindWorkshopCategories,
  getDemoMindWorkshopChallenges,
  resolveDemoMindWorkshopCategoryRoute,
} from "@/data/education/mindWorkshopDemo";


export const metadata: Metadata = {
  title: "Zihin Atölyesi | Animathica",
  description:
    "Animathica Zihin Atölyesi. Bulmacalar ve zihinsel meydan okumalarla keşfet.",
};


export default function MindWorkshopPage() {
  const categories =
    getDemoMindWorkshopCategories();

  const categoryCards: EducationalCardItem[] =
    categories.map((category) => {
      const challenges =
        getDemoMindWorkshopChallenges(
          category.id,
        );

      const categoryRoute =
        resolveDemoMindWorkshopCategoryRoute(
          category.slug,
        );

      const categoryNumber = String(
        category.order,
      ).padStart(2, "0");

      return {
        id: category.id,
        title: category.title,
        description: category.description,
        icon: category.icon,

        categoryLabel:
          `KATEGORİ ${categoryNumber}`,

        metadataLabel:
          `${challenges.length} etkinlik`,

        footerLabel:
          "Kategoriyi Keşfet",

        accent: "mind-workshop",

        ...(categoryRoute
          ? {
              href:
                `/tr/zihin-atolyesi/${category.slug}`,
            }
          : {}),
      };
    });

  return (
    <EducationalDestination
      islandId={3}
      title="Zihin Atölyesi"
      eyebrow="DÜŞÜN · KEŞFET · GÜÇLEN"
      description="Eğlenceli bulmacalar ve zihinsel meydan okumalarla düşünme becerilerini geliştir."
      sectionTitle="Etkinlikleri Keşfet"
      sectionDescription="İlgini çeken kategoriyi seç, farklı düşünme yollarını keşfet. Mevcut etkinlikler tasarım amaçlı örnek içeriklerdir."
      items={categoryCards}
    />
  );
}
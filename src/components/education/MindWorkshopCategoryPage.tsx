
import { notFound } from "next/navigation";

import EducationalDestination from "./EducationalDestination";

import type {
  EducationalCardItem,
} from "./educationalCardTypes";

import {
  getDemoMindWorkshopChallenges,
  resolveDemoMindWorkshopCategoryRoute,
  resolveDemoMindWorkshopChallengeRoute,
} from "@/data/education/mindWorkshopDemo";


interface MindWorkshopCategoryPageProps {
  readonly categorySlug: string;
}


export default function MindWorkshopCategoryPage({
  categorySlug,
}: MindWorkshopCategoryPageProps) {
  const categoryRoute =
    resolveDemoMindWorkshopCategoryRoute(
      categorySlug,
    );

  if (!categoryRoute) {
    notFound();
  }

  const { category } = categoryRoute;

  const challenges =
    getDemoMindWorkshopChallenges(
      category.id,
    );

  const categoryNumber = String(
    category.order,
  ).padStart(2, "0");

  const challengeCards: EducationalCardItem[] =
    challenges.map((challenge) => {
      const challengeRoute =
        resolveDemoMindWorkshopChallengeRoute(
          category.slug,
          challenge.slug,
        );

      const challengeNumber = String(
        challenge.order,
      ).padStart(2, "0");

      return {
        id: challenge.id,
        title: challenge.title,
        description: challenge.description,

        icon: category.icon,

        categoryLabel:
          `ETKİNLİK ${challengeNumber}`,

        metadataLabel:
          "Örnek etkinlik",

        footerLabel:
          "Etkinliği İncele",

        accent: "mind-workshop",

        ...(challengeRoute
          ? {
              href:
                `/tr/zihin-atolyesi/${category.slug}` +
                `/${challenge.slug}`,
            }
          : {}),
      };
    });

  return (
    <EducationalDestination
      islandId={3}
      environment="focused"
      accent="mind-workshop"
      title={category.title}
      eyebrow={
        `ZİHİN ATÖLYESİ · KATEGORİ ${categoryNumber}`
      }
      description={category.description}
      breadcrumbs={[
        {
          label: "Ana Sayfa",
          href: "/",
        },
        {
          label: "Zihin Atölyesi",
          href: "/tr/zihin-atolyesi",
        },
        {
          label: category.title,
        },
      ]}
      sectionTitle="Etkinlikleri Keşfet"
      sectionDescription={
        `Bu kategoride ${challenges.length} örnek etkinlik bulunmaktadır. ` +
        "Mevcut etkinlikler tasarım amaçlı örnek içeriklerdir."
      }
      items={challengeCards}
    />
  );
}
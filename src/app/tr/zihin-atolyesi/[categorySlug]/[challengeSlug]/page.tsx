
import type { Metadata } from "next";

import { Suspense } from "react";
import { notFound } from "next/navigation";

import CurriculumLoading from "@/components/education/CurriculumLoading";
import MindWorkshopChallengePage from "@/components/education/MindWorkshopChallengePage";

import {
  getDemoMindWorkshopChallengeRouteParams,
  resolveDemoMindWorkshopChallengeRoute,
} from "@/data/education/mindWorkshopDemo";


interface ChallengePageProps {
  readonly params: Promise<{
    categorySlug: string;
    challengeSlug: string;
  }>;
}


export function generateStaticParams() {
  return getDemoMindWorkshopChallengeRouteParams();
}


export async function generateMetadata({
  params,
}: ChallengePageProps): Promise<Metadata> {
  const { categorySlug, challengeSlug } =
    await params;

  const route =
    resolveDemoMindWorkshopChallengeRoute(
      categorySlug,
      challengeSlug,
    );

  if (!route) {
    notFound();
  }

  const { category, challenge } = route;

  return {
    title:
      `${challenge.title} | ${category.title} | Zihin Atölyesi | Animathica`,
    description: challenge.description,
  };
}


async function ChallengeContent({
  params,
}: ChallengePageProps) {
  const { categorySlug, challengeSlug } =
    await params;

  return (
    <MindWorkshopChallengePage
      categorySlug={categorySlug}
      challengeSlug={challengeSlug}
    />
  );
}


export default function ChallengePage({
  params,
}: ChallengePageProps) {
  return (
    <Suspense fallback={<CurriculumLoading />}>
      <ChallengeContent params={params} />
    </Suspense>
  );
}
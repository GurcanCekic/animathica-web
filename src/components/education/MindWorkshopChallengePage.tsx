
import { notFound } from "next/navigation";

import EducationalDestination from "./EducationalDestination";
import MindWorkshopChallengeExperience from "./MindWorkshopChallengeExperience";
import CurriculumNotice from "./CurriculumNotice";

import {
  resolveDemoMindWorkshopChallengeRoute,
} from "@/data/education/mindWorkshopDemo";


interface MindWorkshopChallengePageProps {
  readonly categorySlug: string;
  readonly challengeSlug: string;
}


export default function MindWorkshopChallengePage({
  categorySlug,
  challengeSlug,
}: MindWorkshopChallengePageProps) {
  const route =
    resolveDemoMindWorkshopChallengeRoute(
      categorySlug,
      challengeSlug,
    );

  if (!route) {
    notFound();
  }

  const { category, challenge } = route;

  const workshopHref =
    "/tr/zihin-atolyesi";

  const categoryHref =
    `${workshopHref}/${category.slug}`;

  const challengeNumber =
    String(challenge.order).padStart(2, "0");

  const eyebrow =
    `${category.title} · Etkinlik ${challengeNumber}`
      .toLocaleUpperCase("tr-TR");

  return (
    <EducationalDestination
      accent="mind-workshop"
      environment="neutral"
      title={challenge.title}
      eyebrow={eyebrow}
      description={challenge.description}
      breadcrumbs={[
        {
          label: "Ana Sayfa",
          href: "/",
        },
        {
          label: "Zihin Atölyesi",
          href: workshopHref,
        },
        {
          label: category.title,
          href: categoryHref,
        },
        {
          label: challenge.title,
        },
      ]}
    >
      <MindWorkshopChallengeExperience
        key={challenge.id}
        prompt={challenge.prompt}
        hint={challenge.hint}
        solution={challenge.solution}
      />

      <CurriculumNotice />
    </EducationalDestination>
  );
}
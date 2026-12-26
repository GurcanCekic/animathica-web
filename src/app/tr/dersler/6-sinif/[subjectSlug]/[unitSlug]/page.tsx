
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import CurriculumUnitPage from
  "@/components/education/CurriculumUnitPage";

import { Suspense } from "react";

import CurriculumLoading from
  "@/components/education/CurriculumLoading";

import {
  getDemoUnitRouteParams,
  resolveDemoUnitRoute,
} from "@/data/education/curriculumDemo";

import type {
  DemoUnitRouteParams,
} from "@/data/education/curriculumDemo";

interface UnitPageProps {
  readonly params: Promise<DemoUnitRouteParams>;
}

export function generateStaticParams() {
  return getDemoUnitRouteParams();
}

export async function generateMetadata({
  params,
}: UnitPageProps): Promise<Metadata> {
  const { subjectSlug, unitSlug } = await params;

  const route = resolveDemoUnitRoute(
    subjectSlug,
    unitSlug,
  );

  if (!route) {
    notFound();
  }

  const { grade, subject, unit } = route;

  return {
    title:
      `${unit.title} | ${grade.title} ` +
      `${subject.title} | Animathica`,
    description: unit.description,
  };
}


async function UnitContent({
  params,
}: UnitPageProps) {
  const {
    subjectSlug,
    unitSlug,
  } = await params;

  return (
    <CurriculumUnitPage
      subjectSlug={subjectSlug}
      unitSlug={unitSlug}
    />
  );
}

export default function UnitPage({
  params,
}: UnitPageProps) {
  return (
    <Suspense fallback={<CurriculumLoading />}>
      <UnitContent params={params} />
    </Suspense>
  );
}

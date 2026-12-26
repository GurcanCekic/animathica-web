
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import CurriculumLessonPage from
  "@/components/education/CurriculumLessonPage";

import CurriculumLoading from
  "@/components/education/CurriculumLoading";

import {
  getDemoLessonRouteParams,
  resolveDemoLessonRoute,
  type DemoLessonRouteParams,
} from "@/data/education/curriculumDemo";

interface LessonPageProps {
  readonly params: Promise<DemoLessonRouteParams>;
}

export function generateStaticParams():
  DemoLessonRouteParams[] {
  return getDemoLessonRouteParams();
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const {
    subjectSlug,
    unitSlug,
    topicSlug,
    lessonSlug,
  } = await params;

  const route = resolveDemoLessonRoute(
    subjectSlug,
    unitSlug,
    topicSlug,
    lessonSlug,
  );

  if (!route) {
    notFound();
  }

  const {
    grade,
    subject,
    lesson,
  } = route;

  return {
    title:
      `${lesson.title} | ${grade.title} ${subject.title} | Animathica`,
    description: lesson.description,
  };
}

async function LessonContent({
  params,
}: LessonPageProps) {
  const routeParams = await params;

  return (
    <CurriculumLessonPage
      {...routeParams}
    />
  );
}

export default function LessonPage({
  params,
}: LessonPageProps) {
  return (
    <Suspense fallback={<CurriculumLoading />}>
      <LessonContent params={params} />
    </Suspense>
  );
}
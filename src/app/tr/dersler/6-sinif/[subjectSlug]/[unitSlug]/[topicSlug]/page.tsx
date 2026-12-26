
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Suspense } from "react";

import CurriculumLoading from
  "@/components/education/CurriculumLoading";

import CurriculumTopicPage from
  "@/components/education/CurriculumTopicPage";

import {
  getDemoTopicRouteParams,
  resolveDemoTopicRoute,
} from "@/data/education/curriculumDemo";

import type {
  DemoTopicRouteParams,
} from "@/data/education/curriculumDemo";

interface TopicPageProps {
  readonly params: Promise<DemoTopicRouteParams>;
}

export function generateStaticParams() {
  return getDemoTopicRouteParams();
}

export async function generateMetadata({
  params,
}: TopicPageProps): Promise<Metadata> {
  const {
    subjectSlug,
    unitSlug,
    topicSlug,
  } = await params;

  const route = resolveDemoTopicRoute(
    subjectSlug,
    unitSlug,
    topicSlug,
  );

  if (!route) {
    notFound();
  }

  const {
    grade,
    subject,
    topic,
  } = route;

  return {
    title:
      `${topic.title} | ${grade.title} ` +
      `${subject.title} | Animathica`,
    description: topic.description,
  };
}


async function TopicContent({
  params,
}: TopicPageProps) {
  const {
    subjectSlug,
    unitSlug,
    topicSlug,
  } = await params;

  return (
    <CurriculumTopicPage
      subjectSlug={subjectSlug}
      unitSlug={unitSlug}
      topicSlug={topicSlug}
    />
  );
}

export default function TopicPage({
  params,
}: TopicPageProps) {
  return (
    <Suspense fallback={<CurriculumLoading />}>
      <TopicContent params={params} />
    </Suspense>
  );
}
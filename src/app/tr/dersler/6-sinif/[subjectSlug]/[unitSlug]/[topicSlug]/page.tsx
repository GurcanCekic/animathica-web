
import type { Metadata } from "next";
import { notFound } from "next/navigation";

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

export default async function TopicPage({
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
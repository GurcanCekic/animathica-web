
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import CurriculumLoading from "@/components/education/CurriculumLoading";

import MindWorkshopCategoryPage from "@/components/education/MindWorkshopCategoryPage";

import {
  getDemoMindWorkshopCategoryRouteParams,
  resolveDemoMindWorkshopCategoryRoute,
} from "@/data/education/mindWorkshopDemo";


interface CategoryPageProps {
  readonly params: Promise<{
    categorySlug: string;
  }>;
}


export function generateStaticParams() {
  return getDemoMindWorkshopCategoryRouteParams();
}


export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { categorySlug } = await params;

  const categoryRoute =
    resolveDemoMindWorkshopCategoryRoute(
      categorySlug,
    );

  if (!categoryRoute) {
    notFound();
  }

  const { category } = categoryRoute;

  return {
    title:
      `${category.title} | Zihin Atölyesi | Animathica`,

    description:
      category.description,
  };
}


async function CategoryContent({
  params,
}: CategoryPageProps) {
  const { categorySlug } = await params;

  return (
    <MindWorkshopCategoryPage
      categorySlug={categorySlug}
    />
  );
}


export default function CategoryPage({
  params,
}: CategoryPageProps) {
  return (
    <Suspense fallback={<CurriculumLoading />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}
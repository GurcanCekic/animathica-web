
import type { Metadata } from "next";

import CurriculumSubjectPage from
  "@/components/education/CurriculumSubjectPage";

export const metadata: Metadata = {
  title: "Matematik Akademisi | Animathica",
  description:
    "Animathica 6. sınıf Matematik Akademisi. " +
    "Matematiğin dünyasını birlikte keşfedelim.",
};

export default function MathematicsPage() {
  return (
    <CurriculumSubjectPage
      subjectSlug="matematik"
    />
  );
}
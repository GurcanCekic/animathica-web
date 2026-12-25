
import type { Metadata } from "next";

import CurriculumSubjectPage from
  "@/components/education/CurriculumSubjectPage";

export const metadata: Metadata = {
  title: "Bilim Laboratuvarı | Animathica",
  description:
    "Animathica 6. sınıf Fen Bilimleri. " +
    "Bilimin büyüleyici dünyasını birlikte keşfedelim.",
};

export default function SciencePage() {
  return (
    <CurriculumSubjectPage
      subjectSlug="fen-bilimleri"
    />
  );
}

import type { IslandId } from
  "@/components/home/worldIslandData";

import type {
  EducationalCardAccent,
} from "./educationalCardTypes";

import type {
  EducationalCardIcon,
} from "@/data/education/demoContent";

interface SubjectPresentation {
  readonly islandId: IslandId;
  readonly accent: EducationalCardAccent;
  readonly icon: EducationalCardIcon;
  readonly title: string;
  readonly description: string;
}

const subjectPresentation = {
  "subject-6-math": {
    islandId: 0,
    accent: "mathematics",
    icon: "calculator",
    title: "Matematik Akademisi",
    description:
      "Matematiğin dünyasını keşfetmeye hazır mısın?",
  },

  "subject-6-science": {
    islandId: 1,
    accent: "science",
    icon: "flask",
    title: "Bilim Laboratuvarı",
    description:
      "Bilimin büyüleyici dünyasını birlikte keşfedelim.",
  },
} as const satisfies Record<
  string,
  SubjectPresentation
>;

export function getSubjectPresentation(
  subjectId: string,
): SubjectPresentation | undefined {
  switch (subjectId) {
    case "subject-6-math":
      return subjectPresentation["subject-6-math"];

    case "subject-6-science":
      return subjectPresentation["subject-6-science"];

    default:
      return undefined;
  }
}

const unitIcons: Readonly<
  Partial<Record<string, EducationalCardIcon>>
> = {
  "demo-math-unit-01": "numbers",
  "demo-math-unit-02": "shapes",
  "demo-science-unit-01": "planet",
  "demo-science-unit-02": "motion",
};

export function getUnitIcon(
  unitId: string,
): EducationalCardIcon {
  return unitIcons[unitId] ?? "lightbulb";
}


const topicIcons: Readonly<
  Partial<Record<string, EducationalCardIcon>>
> = {
  "demo-math-topic-01": "numbers",
  "demo-math-topic-02": "pattern",
  "demo-math-topic-03": "shapes",
  "demo-math-topic-04": "ruler",

  "demo-science-topic-01": "planet",
  "demo-science-topic-02": "eye",
  "demo-science-topic-03": "energy",
  "demo-science-topic-04": "motion",
};

export function getTopicIcon(
  topicId: string,
): EducationalCardIcon {
  return topicIcons[topicId] ?? "lightbulb";
}
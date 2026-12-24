
/**
 * Synthetic educational content for Living Academy UI development.
 *
 * These records are design examples, not official MEB curriculum
 * records or published educational resources.
 */

export type EducationalCardIcon =
  | "calculator"
  | "shapes"
  | "chart"
  | "ruler"
  | "lightbulb"
  | "compass"
  | "planet"
  | "leaf"
  | "flask"
  | "motion"
  | "energy"
  | "microscope"
  | "puzzle"
  | "numbers"
  | "eye"
  | "pattern"
  | "strategy"
  | "brain";

export type EducationalCardCategory = "unit" | "activity";

export type EducationalDemoDestination =
  | "mathematics"
  | "science"
  | "mind-workshop";

export interface EducationalDemoItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly category: EducationalCardCategory;
  readonly icon: EducationalCardIcon;
  readonly status: "demo";
}

export const educationalDemoContent = {
  mathematics: [
    {
      id: "demo-math-numbers",
      title: "Sayılar Dünyası",
      description:
        "Sayıları ve matematiksel ilişkileri keşfet.",
      category: "unit",
      icon: "calculator",
      status: "demo",
    },
    {
      id: "demo-math-geometry",
      title: "Geometri Dünyası",
      description:
        "Şekillerin ve geometrik ilişkilerin dünyasına adım at.",
      category: "unit",
      icon: "shapes",
      status: "demo",
    },
    {
      id: "demo-math-data",
      title: "Veri Dünyası",
      description:
        "Verileri incele, grafikleri yorumla ve çıkarımlar yap.",
      category: "unit",
      icon: "chart",
      status: "demo",
    },
    {
      id: "demo-math-measurement",
      title: "Ölçme Dünyası",
      description:
        "Günlük yaşamda ölçmenin matematikle ilişkisini keşfet.",
      category: "unit",
      icon: "ruler",
      status: "demo",
    },
    {
      id: "demo-math-problems",
      title: "Problem Çözme",
      description:
        "Farklı çözüm yolları geliştirerek matematiksel düşün.",
      category: "unit",
      icon: "lightbulb",
      status: "demo",
    },
    {
      id: "demo-math-discovery",
      title: "Matematiksel Keşif",
      description:
        "Matematiğin şaşırtıcı bağlantılarını ve örüntülerini keşfet.",
      category: "unit",
      icon: "compass",
      status: "demo",
    },
  ],

  science: [
    {
      id: "demo-science-space",
      title: "Uzayı Keşfet",
      description:
        "Gezegenlerin, yıldızların ve evrenin dünyasına yolculuk yap.",
      category: "unit",
      icon: "planet",
      status: "demo",
    },
    {
      id: "demo-science-life",
      title: "Canlılar Dünyası",
      description:
        "Canlıların özelliklerini ve doğayla ilişkilerini keşfet.",
      category: "unit",
      icon: "leaf",
      status: "demo",
    },
    {
      id: "demo-science-matter",
      title: "Maddeyi Keşfet",
      description:
        "Maddelerin özelliklerini ve geçirdiği değişimleri incele.",
      category: "unit",
      icon: "flask",
      status: "demo",
    },
    {
      id: "demo-science-motion",
      title: "Kuvvet ve Hareket",
      description:
        "Kuvvetin ve hareketin günlük yaşamımızdaki etkilerini keşfet.",
      category: "unit",
      icon: "motion",
      status: "demo",
    },
    {
      id: "demo-science-energy",
      title: "Enerjinin Dünyası",
      description:
        "Enerjinin farklı biçimlerini ve dönüşümlerini incele.",
      category: "unit",
      icon: "energy",
      status: "demo",
    },
    {
      id: "demo-science-discovery",
      title: "Bilimsel Keşif",
      description:
        "Merak et, gözlem yap ve bilimsel düşünme becerilerini geliştir.",
      category: "unit",
      icon: "microscope",
      status: "demo",
    },
  ],

  "mind-workshop": [
    {
      id: "demo-mind-logic",
      title: "Mantık Bulmacaları",
      description:
        "İpuçlarını birleştir ve mantıklı çıkarımlar yap.",
      category: "activity",
      icon: "puzzle",
      status: "demo",
    },
    {
      id: "demo-mind-numbers",
      title: "Sayı Oyunları",
      description:
        "Sayılarla düşün, farklı yollar dene ve yeni çözümler keşfet.",
      category: "activity",
      icon: "numbers",
      status: "demo",
    },
    {
      id: "demo-mind-visual",
      title: "Görsel Düşünme",
      description:
        "Şekiller arasındaki ilişkileri ve görsel ipuçlarını keşfet.",
      category: "activity",
      icon: "eye",
      status: "demo",
    },
    {
      id: "demo-mind-patterns",
      title: "Örüntü Avı",
      description:
        "Gizli kuralları bul ve örüntüleri tamamlamanın yollarını düşün.",
      category: "activity",
      icon: "pattern",
      status: "demo",
    },
    {
      id: "demo-mind-strategy",
      title: "Strateji Oyunları",
      description:
        "Hamlelerini planla ve farklı stratejiler geliştir.",
      category: "activity",
      icon: "strategy",
      status: "demo",
    },
    {
      id: "demo-mind-challenge",
      title: "Zihinsel Meydan Okuma",
      description:
        "Yaratıcı düşünme becerilerini farklı zihinsel görevlerle geliştir.",
      category: "activity",
      icon: "brain",
      status: "demo",
    },
  ],
} as const satisfies Record<
  EducationalDemoDestination,
  readonly EducationalDemoItem[]
>;

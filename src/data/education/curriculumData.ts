
/**
 * Synthetic curriculum data for Animathica.
 *
 * These records are intended for development and
 * interface verification only.
 *
 * They do not represent an official MEB curriculum
 * or published educational content.
 */

import type {
  CurriculumData,
} from "./curriculumTypes";

export const curriculumData = {
  // --------------------------------------------------
  // Curriculum provenance
  // --------------------------------------------------

  curricula: [
    {
      id: "curriculum-demo-01",
      title: "Animathica Örnek Müfredatı",
      description:
        "Eğitim platformunun içerik yapısını doğrulamak için hazırlanmış örnek müfredat.",
      source: "synthetic",
      version: null,
      sourceUrl: null,
      isDemo: true,
    },
  ],

  // --------------------------------------------------
  // Grades
  // --------------------------------------------------

  grades: [
    {
      id: "grade-6",
      slug: "6-sinif",
      title: "6. Sınıf",
      description:
        "Altıncı sınıf öğrenme dünyasını keşfet.",
      level: 6,
      order: 1,
      status: "draft",
      isDemo: true,
    },
  ],

  // --------------------------------------------------
  // Subjects
  // --------------------------------------------------

  subjects: [
    {
      id: "subject-6-math",
      gradeId: "grade-6",
      curriculumId: "curriculum-demo-01",
      slug: "matematik",
      title: "Matematik",
      description:
        "Matematik Akademisi'nde sayıların, şekillerin ve matematiksel ilişkilerin dünyasını keşfet.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "subject-6-science",
      gradeId: "grade-6",
      curriculumId: "curriculum-demo-01",
      slug: "fen-bilimleri",
      title: "Fen Bilimleri",
      description:
        "Bilim Laboratuvarı'nda doğanın, yaşamın ve bilimin büyüleyici dünyasını keşfet.",
      order: 2,
      status: "draft",
      isDemo: true,
    },
  ],

  // --------------------------------------------------
  // Units
  // --------------------------------------------------


  units: [
    {
      id: "demo-math-unit-01",
      subjectId: "subject-6-math",
      slug: "sayilar-dunyasi",
      title: "Sayılar Dünyası",
      description:
        "Sayıları, sayı ilişkilerini ve matematiksel örüntüleri keşfet.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-math-unit-02",
      subjectId: "subject-6-math",
      slug: "geometri-dunyasi",
      title: "Geometri Dünyası",
      description:
        "Geometrik şekilleri ve ölçme ilişkilerini incele.",
      order: 2,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-unit-01",
      subjectId: "subject-6-science",
      slug: "uzayi-kesfet",
      title: "Uzayı Keşfet",
      description:
        "Güneş sistemini ve gökyüzündeki gök cisimlerini keşfet.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-unit-02",
      subjectId: "subject-6-science",
      slug: "kuvvet-ve-hareket",
      title: "Kuvvet ve Hareket",
      description:
        "Kuvvetin ve hareketin günlük yaşamımızdaki etkilerini incele.",
      order: 2,
      status: "draft",
      isDemo: true,
    },
  ],

  // --------------------------------------------------
  // Topics
  // --------------------------------------------------

  
  topics: [
    // Mathematics — Sayılar Dünyası

    {
      id: "demo-math-topic-01",
      unitId: "demo-math-unit-01",
      slug: "dogal-sayilari-kesfet",
      title: "Doğal Sayıları Keşfet",
      description:
        "Doğal sayıların özelliklerini ve kullanım alanlarını incele.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-math-topic-02",
      unitId: "demo-math-unit-01",
      slug: "sayi-oruntuleri",
      title: "Sayı Örüntüleri",
      description:
        "Sayılar arasındaki düzenleri ve örüntü kurallarını keşfet.",
      order: 2,
      status: "draft",
      isDemo: true,
    },

    // Mathematics — Geometri Dünyası

    {
      id: "demo-math-topic-03",
      unitId: "demo-math-unit-02",
      slug: "geometrik-sekiller",
      title: "Geometrik Şekiller",
      description:
        "Geometrik şekilleri özelliklerine göre incele.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-math-topic-04",
      unitId: "demo-math-unit-02",
      slug: "cevre-ve-alan",
      title: "Çevre ve Alan",
      description:
        "Şekillerin çevre uzunluklarını ve alanlarını keşfet.",
      order: 2,
      status: "draft",
      isDemo: true,
    },

    // Science — Uzayı Keşfet

    {
      id: "demo-science-topic-01",
      unitId: "demo-science-unit-01",
      slug: "gunes-sistemi",
      title: "Güneş Sistemi",
      description:
        "Güneş sistemindeki gezegenleri ve özelliklerini incele.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-topic-02",
      unitId: "demo-science-unit-01",
      slug: "gokyuzu-gozlemleri",
      title: "Gökyüzü Gözlemleri",
      description:
        "Gökyüzünde gözlemleyebileceğimiz gök cisimlerini keşfet.",
      order: 2,
      status: "draft",
      isDemo: true,
    },

    // Science — Kuvvet ve Hareket

    {
      id: "demo-science-topic-03",
      unitId: "demo-science-unit-02",
      slug: "kuvvetin-etkileri",
      title: "Kuvvetin Etkileri",
      description:
        "Kuvvetin cisimler üzerindeki etkilerini incele.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-topic-04",
      unitId: "demo-science-unit-02",
      slug: "hareket-ve-surat",
      title: "Hareket ve Sürat",
      description:
        "Hareket eden cisimleri ve sürat kavramını keşfet.",
      order: 2,
      status: "draft",
      isDemo: true,
    },
  ],

  // --------------------------------------------------
  // Lessons
  // --------------------------------------------------

  
  lessons: [
    // Mathematics lessons

    {
      id: "demo-math-lesson-01",
      topicId: "demo-math-topic-01",
      slug: "sayilarla-tanisalim",
      title: "Sayılarla Tanışalım",
      description:
        "Doğal sayıları günlük yaşamdan örneklerle inceleyelim.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-math-lesson-02",
      topicId: "demo-math-topic-02",
      slug: "oruntunun-kuralini-bulalim",
      title: "Örüntünün Kuralını Bulalım",
      description:
        "Sayı örüntülerindeki kuralları birlikte keşfedelim.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-math-lesson-03",
      topicId: "demo-math-topic-03",
      slug: "sekilleri-taniyalim",
      title: "Şekilleri Tanıyalım",
      description:
        "Geometrik şekilleri temel özellikleriyle tanıyalım.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-math-lesson-04",
      topicId: "demo-math-topic-04",
      slug: "sekilleri-olcelim",
      title: "Şekilleri Ölçelim",
      description:
        "Çevre ve alan kavramlarını örneklerle inceleyelim.",
      order: 1,
      status: "draft",
      isDemo: true,
    },

    // Science lessons

    {
      id: "demo-science-lesson-01",
      topicId: "demo-science-topic-01",
      slug: "gezegenleri-taniyalim",
      title: "Gezegenleri Tanıyalım",
      description:
        "Güneş sistemindeki gezegenleri birlikte keşfedelim.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-lesson-02",
      topicId: "demo-science-topic-02",
      slug: "gokyuzunu-kesfedelim",
      title: "Gökyüzünü Keşfedelim",
      description:
        "Gökyüzündeki gök cisimlerini gözlemlemeyi öğrenelim.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-lesson-03",
      topicId: "demo-science-topic-03",
      slug: "kuvveti-taniyalim",
      title: "Kuvveti Tanıyalım",
      description:
        "Kuvvetin cisimler üzerindeki etkilerini örneklerle inceleyelim.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-lesson-04",
      topicId: "demo-science-topic-04",
      slug: "hareketi-inceleyelim",
      title: "Hareketi İnceleyelim",
      description:
        "Hareket ve sürat kavramlarını günlük yaşamla ilişkilendirelim.",
      order: 1,
      status: "draft",
      isDemo: true,
    },
  ],

  // --------------------------------------------------
  // Resources
  // --------------------------------------------------

  
  resources: [
    // --------------------------------------------------
    // Mathematics — Sayılarla Tanışalım
    // --------------------------------------------------

    {
      id: "demo-math-resource-01",
      lessonId: "demo-math-lesson-01",
      slug: "konu-anlatimi",
      title: "Sayılarla Tanışalım — Konu Anlatımı",
      description:
        "Doğal sayıları keşfetmeye yönelik örnek video kaynağı.",
      type: "video",
      provider: null,
      url: null,
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-math-resource-02",
      lessonId: "demo-math-lesson-01",
      slug: "calisma-kagidi",
      title: "Sayılarla Tanışalım — Çalışma Kâğıdı",
      description:
        "Doğal sayılarla ilgili örnek çalışma kâğıdı kaynağı.",
      type: "pdf",
      provider: null,
      url: null,
      order: 2,
      status: "draft",
      isDemo: true,
    },

    // --------------------------------------------------
    // Mathematics — Örüntünün Kuralını Bulalım
    // --------------------------------------------------

    {
      id: "demo-math-resource-03",
      lessonId: "demo-math-lesson-02",
      slug: "konu-anlatimi",
      title: "Örüntünün Kuralını Bulalım — Konu Anlatımı",
      description:
        "Sayı örüntülerini incelemeye yönelik örnek video kaynağı.",
      type: "video",
      provider: null,
      url: null,
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-math-resource-04",
      lessonId: "demo-math-lesson-02",
      slug: "calisma-kagidi",
      title: "Örüntünün Kuralını Bulalım — Çalışma Kâğıdı",
      description:
        "Sayı örüntüleriyle ilgili örnek çalışma kâğıdı kaynağı.",
      type: "pdf",
      provider: null,
      url: null,
      order: 2,
      status: "draft",
      isDemo: true,
    },

    // --------------------------------------------------
    // Mathematics — Şekilleri Tanıyalım
    // --------------------------------------------------

    {
      id: "demo-math-resource-05",
      lessonId: "demo-math-lesson-03",
      slug: "konu-anlatimi",
      title: "Şekilleri Tanıyalım — Konu Anlatımı",
      description:
        "Geometrik şekilleri tanımaya yönelik örnek video kaynağı.",
      type: "video",
      provider: null,
      url: null,
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-math-resource-06",
      lessonId: "demo-math-lesson-03",
      slug: "calisma-kagidi",
      title: "Şekilleri Tanıyalım — Çalışma Kâğıdı",
      description:
        "Geometrik şekillerle ilgili örnek çalışma kâğıdı kaynağı.",
      type: "pdf",
      provider: null,
      url: null,
      order: 2,
      status: "draft",
      isDemo: true,
    },

    // --------------------------------------------------
    // Mathematics — Şekilleri Ölçelim
    // --------------------------------------------------

    {
      id: "demo-math-resource-07",
      lessonId: "demo-math-lesson-04",
      slug: "konu-anlatimi",
      title: "Şekilleri Ölçelim — Konu Anlatımı",
      description:
        "Çevre ve alan kavramlarına yönelik örnek video kaynağı.",
      type: "video",
      provider: null,
      url: null,
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-math-resource-08",
      lessonId: "demo-math-lesson-04",
      slug: "calisma-kagidi",
      title: "Şekilleri Ölçelim — Çalışma Kâğıdı",
      description:
        "Çevre ve alanla ilgili örnek çalışma kâğıdı kaynağı.",
      type: "pdf",
      provider: null,
      url: null,
      order: 2,
      status: "draft",
      isDemo: true,
    },

    // --------------------------------------------------
    // Science — Gezegenleri Tanıyalım
    // --------------------------------------------------

    {
      id: "demo-science-resource-01",
      lessonId: "demo-science-lesson-01",
      slug: "konu-anlatimi",
      title: "Gezegenleri Tanıyalım — Konu Anlatımı",
      description:
        "Güneş sistemindeki gezegenlere yönelik örnek video kaynağı.",
      type: "video",
      provider: null,
      url: null,
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-resource-02",
      lessonId: "demo-science-lesson-01",
      slug: "calisma-kagidi",
      title: "Gezegenleri Tanıyalım — Çalışma Kâğıdı",
      description:
        "Gezegenlerle ilgili örnek çalışma kâğıdı kaynağı.",
      type: "pdf",
      provider: null,
      url: null,
      order: 2,
      status: "draft",
      isDemo: true,
    },

    // --------------------------------------------------
    // Science — Gökyüzünü Keşfedelim
    // --------------------------------------------------

    {
      id: "demo-science-resource-03",
      lessonId: "demo-science-lesson-02",
      slug: "konu-anlatimi",
      title: "Gökyüzünü Keşfedelim — Konu Anlatımı",
      description:
        "Gökyüzü gözlemlerine yönelik örnek video kaynağı.",
      type: "video",
      provider: null,
      url: null,
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-resource-04",
      lessonId: "demo-science-lesson-02",
      slug: "calisma-kagidi",
      title: "Gökyüzünü Keşfedelim — Çalışma Kâğıdı",
      description:
        "Gökyüzü gözlemleriyle ilgili örnek çalışma kâğıdı kaynağı.",
      type: "pdf",
      provider: null,
      url: null,
      order: 2,
      status: "draft",
      isDemo: true,
    },

    // --------------------------------------------------
    // Science — Kuvveti Tanıyalım
    // --------------------------------------------------

    {
      id: "demo-science-resource-05",
      lessonId: "demo-science-lesson-03",
      slug: "konu-anlatimi",
      title: "Kuvveti Tanıyalım — Konu Anlatımı",
      description:
        "Kuvvetin cisimler üzerindeki etkilerine yönelik örnek video kaynağı.",
      type: "video",
      provider: null,
      url: null,
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-resource-06",
      lessonId: "demo-science-lesson-03",
      slug: "calisma-kagidi",
      title: "Kuvveti Tanıyalım — Çalışma Kâğıdı",
      description:
        "Kuvvetin etkileriyle ilgili örnek çalışma kâğıdı kaynağı.",
      type: "pdf",
      provider: null,
      url: null,
      order: 2,
      status: "draft",
      isDemo: true,
    },

    // --------------------------------------------------
    // Science — Hareketi İnceleyelim
    // --------------------------------------------------

    {
      id: "demo-science-resource-07",
      lessonId: "demo-science-lesson-04",
      slug: "konu-anlatimi",
      title: "Hareketi İnceleyelim — Konu Anlatımı",
      description:
        "Hareket ve sürat kavramlarına yönelik örnek video kaynağı.",
      type: "video",
      provider: null,
      url: null,
      order: 1,
      status: "draft",
      isDemo: true,
    },
    {
      id: "demo-science-resource-08",
      lessonId: "demo-science-lesson-04",
      slug: "calisma-kagidi",
      title: "Hareketi İnceleyelim — Çalışma Kâğıdı",
      description:
        "Hareket ve süratle ilgili örnek çalışma kâğıdı kaynağı.",
      type: "pdf",
      provider: null,
      url: null,
      order: 2,
      status: "draft",
      isDemo: true,
    },
  ],

} as const satisfies CurriculumData;

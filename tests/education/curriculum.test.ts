
import assert from "node:assert/strict";
import { test } from "node:test";

import { curriculumData } from "../../src/data/education/curriculumData";
import { validateCurriculumData } from "../../src/data/education/curriculumValidation";
import {
  validateResourceUrl,
} from "../../src/data/education/resourceUrlValidation";
import {
  getResourceEligibility,
} from "../../src/data/education/resourceEligibility";
import { getLessonNavigation } from "../../src/data/education/lessonNavigation";
import type { Lesson } from "../../src/data/education/curriculumTypes";
import {
  validateCurriculumPathname,
} from "../../src/data/education/curriculumRouteGuard";

import {
  getDemoGrade,
  getDemoSubjects,
  getDemoUnits,
  getDemoTopics,
  getDemoLessons,
  getDemoResources,
  resolveDemoSubjectRoute,
  resolveDemoUnitRoute,
  resolveDemoTopicRoute,
  getDemoUnitRouteParams,
  getDemoTopicRouteParams,
  resolveDemoLessonRoute,
  getDemoLessonRouteParams,
} from "../../src/data/education/curriculumDemo";

import {
  getCurriculumById,
  getGrades,
  getGradeBySlug,
  getSubjectsByGradeId,
  getSubjectBySlug,
  getUnitsBySubjectId,
  getUnitBySlug,
  getTopicsByUnitId,
  getTopicBySlug,
  getLessonsByTopicId,
  getLessonBySlug,
  getResourcesByLessonId,
} from "../../src/data/education/curriculumQueries";

import type {
  CurriculumData,
  ResourceType,
  ResourceProvider,
  Resource,
} from "../../src/data/education/curriculumTypes";

// --------------------------------------------------
// Dataset verification
// --------------------------------------------------

test("01 - Curriculum dataset contains all 40 records", () => {
  assert.equal(curriculumData.curricula.length, 1);
  assert.equal(curriculumData.grades.length, 1);
  assert.equal(curriculumData.subjects.length, 2);
  assert.equal(curriculumData.units.length, 4);
  assert.equal(curriculumData.topics.length, 8);
  assert.equal(curriculumData.lessons.length, 8);
  assert.equal(curriculumData.resources.length, 16);
});

test("02 - Complete curriculum dataset passes validation", () => {
  const result = validateCurriculumData(curriculumData);

  assert.equal(
    result.isValid,
    true,
    result.errors.join("\n"),
  );

  assert.equal(result.errors.length, 0);
});

test("03 - All educational entities are synthetic drafts", () => {
  const entities = [
    ...curriculumData.grades,
    ...curriculumData.subjects,
    ...curriculumData.units,
    ...curriculumData.topics,
    ...curriculumData.lessons,
    ...curriculumData.resources,
  ];

  for (const entity of entities) {
    assert.equal(entity.isDemo, true);
    assert.equal(entity.status, "draft");
  }
});

test("04 - Every lesson has one video and one PDF", () => {
  for (const lesson of curriculumData.lessons) {
    const resources = getResourcesByLessonId(lesson.id);

    assert.equal(resources.length, 2);
    assert.equal(resources[0]?.type, "video");
    assert.equal(resources[1]?.type, "pdf");
    assert.equal(resources[0]?.order, 1);
    assert.equal(resources[1]?.order, 2);
  }
});

test("05 - Synthetic resources contain no external URLs", () => {
  for (const resource of curriculumData.resources) {
    assert.equal(resource.provider, null);
    assert.equal(resource.url, null);
  }
});

// --------------------------------------------------
// Query verification
// --------------------------------------------------

test("06 - Curriculum provenance lookup works", () => {
  const curriculum = getCurriculumById(
    "curriculum-demo-01",
  );

  assert.ok(curriculum);
  assert.equal(curriculum.source, "synthetic");
  assert.equal(curriculum.version, null);
  assert.equal(curriculum.sourceUrl, null);
});

test("07 - Grade queries work", () => {
  const grades = getGrades();
  const grade = getGradeBySlug("6-sinif");

  assert.equal(grades.length, 1);
  assert.equal(grade?.id, "grade-6");
  assert.equal(grade?.level, 6);
});

test("08 - Subject queries return ordered records", () => {
  const subjects = getSubjectsByGradeId("grade-6");

  assert.equal(subjects.length, 2);

  assert.deepEqual(
    subjects.map((subject) => subject.slug),
    ["matematik", "fen-bilimleri"],
  );

  assert.equal(
    getSubjectBySlug("grade-6", "matematik")?.id,
    "subject-6-math",
  );
});

test("09 - Unit queries respect subject relationships", () => {
  const units = getUnitsBySubjectId("subject-6-math");

  assert.equal(units.length, 2);

  assert.deepEqual(
    units.map((unit) => unit.order),
    [1, 2],
  );

  assert.equal(
    getUnitBySlug(
      "subject-6-math",
      "sayilar-dunyasi",
    )?.id,
    "demo-math-unit-01",
  );

  assert.equal(
    getUnitBySlug(
      "subject-6-science",
      "sayilar-dunyasi",
    ),
    undefined,
  );
});

test("10 - Topic queries respect unit relationships", () => {
  const topics = getTopicsByUnitId(
    "demo-math-unit-01",
  );

  assert.equal(topics.length, 2);

  assert.equal(
    getTopicBySlug(
      "demo-math-unit-01",
      "dogal-sayilari-kesfet",
    )?.id,
    "demo-math-topic-01",
  );
});

test("11 - Lesson queries respect topic relationships", () => {
  const lessons = getLessonsByTopicId(
    "demo-math-topic-01",
  );

  assert.equal(lessons.length, 1);

  assert.equal(
    getLessonBySlug(
      "demo-math-topic-01",
      "sayilarla-tanisalim",
    )?.id,
    "demo-math-lesson-01",
  );
});

test("12 - Missing records return safe empty results", () => {
  assert.equal(
    getCurriculumById("missing-curriculum"),
    undefined,
  );

  assert.equal(
    getGradeBySlug("99-sinif"),
    undefined,
  );

  assert.equal(
    getSubjectBySlug("missing-grade", "matematik"),
    undefined,
  );

  assert.equal(
    getUnitBySlug("missing-subject", "sayilar-dunyasi"),
    undefined,
  );

  assert.equal(
    getTopicBySlug("missing-unit", "sayi-oruntuleri"),
    undefined,
  );

  assert.equal(
    getLessonBySlug("missing-topic", "sayilarla-tanisalim"),
    undefined,
  );

  assert.deepEqual(
    getSubjectsByGradeId("missing-grade"),
    [],
  );

  assert.deepEqual(
    getUnitsBySubjectId("missing-subject"),
    [],
  );

  assert.deepEqual(
    getTopicsByUnitId("missing-unit"),
    [],
  );

  assert.deepEqual(
    getLessonsByTopicId("missing-topic"),
    [],
  );

  assert.deepEqual(
    getResourcesByLessonId("missing-lesson"),
    [],
  );
});

test("13 - Query sorting does not mutate source arrays", () => {
  const originalOrder = curriculumData.subjects.map(
    (subject) => subject.id,
  );

  const result = getSubjectsByGradeId("grade-6");

  result.reverse();

  assert.deepEqual(
    curriculumData.subjects.map((subject) => subject.id),
    originalOrder,
  );

  assert.deepEqual(
    getSubjectsByGradeId("grade-6").map(
      (subject) => subject.order,
    ),
    [1, 2],
  );
});

// --------------------------------------------------
// Negative validation tests
// --------------------------------------------------

function assertInvalid(
  data: CurriculumData,
  expectedError: string,
): void {
  const result = validateCurriculumData(data);

  assert.equal(result.isValid, false);

  assert.ok(
    result.errors.some(
      (error) => error.includes(expectedError),
    ),
    result.errors.join("\n"),
  );
}

test("14 - Duplicate identifiers are rejected", () => {
  const invalidData: CurriculumData = {
    ...curriculumData,
    grades: [
      ...curriculumData.grades,
      curriculumData.grades[0],
    ],
  };

  assertInvalid(
    invalidData,
    "Duplicate identifier",
  );
});

test("15 - Missing parent relationships are rejected", () => {
  const invalidData: CurriculumData = {
    ...curriculumData,
    units: [
      {
        ...curriculumData.units[0],
        subjectId: "missing-subject",
      },
      ...curriculumData.units.slice(1),
    ],
  };

  assertInvalid(
    invalidData,
    "Invalid unit-subject relationship",
  );
});

test("16 - Duplicate scoped slugs are rejected", () => {
  const invalidData: CurriculumData = {
    ...curriculumData,
    resources: [
      ...curriculumData.resources,
      {
        ...curriculumData.resources[0],
        id: "duplicate-slug-test",
        order: 3,
      },
    ],
  };

  assertInvalid(
    invalidData,
    "Duplicate scoped slug",
  );
});

test("17 - Duplicate scoped order values are rejected", () => {
  const invalidData: CurriculumData = {
    ...curriculumData,
    resources: [
      ...curriculumData.resources,
      {
        ...curriculumData.resources[0],
        id: "duplicate-order-test",
        slug: "duplicate-order-test",
      },
    ],
  };

  assertInvalid(
    invalidData,
    "Duplicate scoped order",
  );
});

test("18 - Published synthetic records are rejected", () => {
  const invalidData: CurriculumData = {
    ...curriculumData,
    lessons: [
      {
        ...curriculumData.lessons[0],
        status: "published",
      },
      ...curriculumData.lessons.slice(1),
    ],
  };

  assertInvalid(
    invalidData,
    "Synthetic content cannot be published",
  );
});

test("19 - Invalid synthetic provenance is rejected", () => {
  const invalidData: CurriculumData = {
    ...curriculumData,
    curricula: [
      {
        ...curriculumData.curricula[0],
        version: "invalid-test-version",
      },
    ],
  };

  assertInvalid(
    invalidData,
    "Invalid synthetic curriculum provenance",
  );
});

test("20 - Synthetic external resource values are rejected", () => {
  const invalidData: CurriculumData = {
    ...curriculumData,
    resources: [
      {
        ...curriculumData.resources[0],
        provider: "youtube",
      },
      ...curriculumData.resources.slice(1),
    ],
  };

  assertInvalid(
    invalidData,
    "Synthetic resource contains external information",
  );
});

test("21 - Incompatible resource providers are rejected", () => {
  const invalidData: CurriculumData = {
    ...curriculumData,
    resources: [
      {
        ...curriculumData.resources[0],
        provider: "google-drive",
      },
      ...curriculumData.resources.slice(1),
    ],
  };

  assertInvalid(
    invalidData,
    "Incompatible resource provider",
  );
});

test("22 - Incomplete published resources are rejected", () => {
  const invalidData: CurriculumData = {
    ...curriculumData,
    resources: [
      {
        ...curriculumData.resources[0],
        isDemo: false,
        status: "published",
      },
      ...curriculumData.resources.slice(1),
    ],
  };

  assertInvalid(
    invalidData,
    "Published resource is incomplete",
  );
});

test("23 - Original dataset remains valid after negative tests", () => {
  const result = validateCurriculumData(curriculumData);

  assert.equal(
    result.isValid,
    true,
    result.errors.join("\n"),
  );
});

test("24 - Approved demonstration grade is returned", () => {
  const grade = getDemoGrade();

  assert.ok(grade);
  assert.equal(grade.id, "grade-6");
  assert.equal(grade.slug, "6-sinif");
  assert.equal(grade.level, 6);
  assert.equal(grade.isDemo, true);
  assert.equal(grade.status, "draft");
});

test("25 - Only approved demonstration subjects are returned", () => {
  const subjects = getDemoSubjects();

  assert.deepEqual(
    subjects.map((subject) => subject.id),
    [
      "subject-6-math",
      "subject-6-science",
    ],
  );

  for (const subject of subjects) {
    assert.equal(subject.gradeId, "grade-6");
    assert.equal(subject.curriculumId, "curriculum-demo-01");
    assert.equal(subject.isDemo, true);
    assert.equal(subject.status, "draft");
  }
});

test("26 - Approved demonstration units respect subject relationships", () => {
  const subjects = getDemoSubjects();

  const units = subjects.flatMap((subject) => {
    const subjectUnits = getDemoUnits(subject.id);

    assert.equal(subjectUnits.length, 2);

    for (const unit of subjectUnits) {
      assert.equal(unit.subjectId, subject.id);
      assert.equal(unit.isDemo, true);
      assert.equal(unit.status, "draft");
    }

    return subjectUnits;
  });

  assert.deepEqual(
    units.map((unit) => unit.id),
    [
      "demo-math-unit-01",
      "demo-math-unit-02",
      "demo-science-unit-01",
      "demo-science-unit-02",
    ],
  );
});

test("27 - Approved demonstration topics respect unit relationships", () => {
  const units = getDemoSubjects().flatMap(
    (subject) => getDemoUnits(subject.id),
  );

  const topics = units.flatMap((unit) => {
    const unitTopics = getDemoTopics(unit.id);

    assert.equal(unitTopics.length, 2);

    for (const topic of unitTopics) {
      assert.equal(topic.unitId, unit.id);
      assert.equal(topic.isDemo, true);
      assert.equal(topic.status, "draft");
    }

    return unitTopics;
  });

  assert.deepEqual(
    topics.map((topic) => topic.id),
    [
      "demo-math-topic-01",
      "demo-math-topic-02",
      "demo-math-topic-03",
      "demo-math-topic-04",
      "demo-science-topic-01",
      "demo-science-topic-02",
      "demo-science-topic-03",
      "demo-science-topic-04",
    ],
  );
});

test("28 - Approved demonstration lessons respect topic relationships", () => {
  const topics = getDemoSubjects()
    .flatMap((subject) => getDemoUnits(subject.id))
    .flatMap((unit) => getDemoTopics(unit.id));

  const lessons = topics.flatMap((topic) => {
    const topicLessons = getDemoLessons(topic.id);

    assert.equal(topicLessons.length, 1);

    for (const lesson of topicLessons) {
      assert.equal(lesson.topicId, topic.id);
      assert.equal(lesson.isDemo, true);
      assert.equal(lesson.status, "draft");
    }

    return topicLessons;
  });

  assert.deepEqual(
    lessons.map((lesson) => lesson.id),
    [
      "demo-math-lesson-01",
      "demo-math-lesson-02",
      "demo-math-lesson-03",
      "demo-math-lesson-04",
      "demo-science-lesson-01",
      "demo-science-lesson-02",
      "demo-science-lesson-03",
      "demo-science-lesson-04",
    ],
  );
});

test("29 - Approved demonstration resources remain non-external", () => {
  const lessons = getDemoSubjects()
    .flatMap((subject) => getDemoUnits(subject.id))
    .flatMap((unit) => getDemoTopics(unit.id))
    .flatMap((topic) => getDemoLessons(topic.id));

  const resources = lessons.flatMap((lesson) => {
    const lessonResources = getDemoResources(lesson.id);

    assert.deepEqual(
      lessonResources.map((resource) => resource.type),
      ["video", "pdf"],
    );

    for (const resource of lessonResources) {
      assert.equal(resource.lessonId, lesson.id);
      assert.equal(resource.isDemo, true);
      assert.equal(resource.status, "draft");
      assert.equal(resource.provider, null);
      assert.equal(resource.url, null);
    }

    return lessonResources;
  });

  assert.equal(resources.length, 16);
  assert.equal(
    new Set(resources.map((resource) => resource.id)).size,
    16,
  );
});

test("30 - Unknown demonstration parents return safe empty results", () => {
  assert.deepEqual(
    getDemoUnits("unknown-subject"),
    [],
  );

  assert.deepEqual(
    getDemoTopics("unknown-unit"),
    [],
  );

  assert.deepEqual(
    getDemoLessons("unknown-topic"),
    [],
  );

  assert.deepEqual(
    getDemoResources("unknown-lesson"),
    [],
  );
});

test("31 - Demonstration subject routes resolve correctly", () => {
  const mathematics = resolveDemoSubjectRoute("matematik");
  const science = resolveDemoSubjectRoute("fen-bilimleri");

  assert.ok(mathematics);
  assert.ok(science);

  assert.equal(mathematics.grade.id, "grade-6");
  assert.equal(mathematics.subject.id, "subject-6-math");

  assert.equal(science.grade.id, "grade-6");
  assert.equal(science.subject.id, "subject-6-science");
});

test("32 - Demonstration unit routes resolve correctly", () => {
  const mathematics = resolveDemoUnitRoute(
    "matematik",
    "sayilar-dunyasi",
  );

  const science = resolveDemoUnitRoute(
    "fen-bilimleri",
    "uzayi-kesfet",
  );

  assert.ok(mathematics);
  assert.ok(science);

  assert.equal(
    mathematics.unit.id,
    "demo-math-unit-01",
  );

  assert.equal(
    mathematics.unit.subjectId,
    mathematics.subject.id,
  );

  assert.equal(
    science.unit.id,
    "demo-science-unit-01",
  );

  assert.equal(
    science.unit.subjectId,
    science.subject.id,
  );
});

test("33 - Demonstration topic routes resolve correctly", () => {
  const mathematics = resolveDemoTopicRoute(
    "matematik",
    "sayilar-dunyasi",
    "dogal-sayilari-kesfet",
  );

  const science = resolveDemoTopicRoute(
    "fen-bilimleri",
    "uzayi-kesfet",
    "gunes-sistemi",
  );

  assert.ok(mathematics);
  assert.ok(science);

  assert.equal(
    mathematics.topic.id,
    "demo-math-topic-01",
  );

  assert.equal(
    mathematics.topic.unitId,
    mathematics.unit.id,
  );

  assert.equal(
    science.topic.id,
    "demo-science-topic-01",
  );

  assert.equal(
    science.topic.unitId,
    science.unit.id,
  );
});

test("34 - Unknown demonstration route slugs are rejected", () => {
  assert.equal(
    resolveDemoSubjectRoute("unknown-subject"),
    undefined,
  );

  assert.equal(
    resolveDemoUnitRoute(
      "unknown-subject",
      "sayilar-dunyasi",
    ),
    undefined,
  );

  assert.equal(
    resolveDemoUnitRoute(
      "matematik",
      "unknown-unit",
    ),
    undefined,
  );

  assert.equal(
    resolveDemoTopicRoute(
      "matematik",
      "sayilar-dunyasi",
      "unknown-topic",
    ),
    undefined,
  );
});

test("35 - Cross-subject unit routes are rejected", () => {
  assert.equal(
    resolveDemoUnitRoute(
      "matematik",
      "uzayi-kesfet",
    ),
    undefined,
  );

  assert.equal(
    resolveDemoUnitRoute(
      "fen-bilimleri",
      "sayilar-dunyasi",
    ),
    undefined,
  );
});

test("36 - Cross-unit and cross-subject topic routes are rejected", () => {
  assert.equal(
    resolveDemoTopicRoute(
      "matematik",
      "sayilar-dunyasi",
      "geometrik-sekiller",
    ),
    undefined,
  );

  assert.equal(
    resolveDemoTopicRoute(
      "matematik",
      "sayilar-dunyasi",
      "gunes-sistemi",
    ),
    undefined,
  );

  assert.equal(
    resolveDemoTopicRoute(
      "fen-bilimleri",
      "uzayi-kesfet",
      "kuvvetin-etkileri",
    ),
    undefined,
  );

  assert.equal(
    resolveDemoTopicRoute(
      "fen-bilimleri",
      "uzayi-kesfet",
      "dogal-sayilari-kesfet",
    ),
    undefined,
  );
});

test("37 - Four ordered demonstration unit routes are generated", () => {
  assert.deepEqual(
    getDemoUnitRouteParams(),
    [
      {
        subjectSlug: "matematik",
        unitSlug: "sayilar-dunyasi",
      },
      {
        subjectSlug: "matematik",
        unitSlug: "geometri-dunyasi",
      },
      {
        subjectSlug: "fen-bilimleri",
        unitSlug: "uzayi-kesfet",
      },
      {
        subjectSlug: "fen-bilimleri",
        unitSlug: "kuvvet-ve-hareket",
      },
    ],
  );
});

test("38 - Eight ordered demonstration topic routes are generated", () => {
  assert.deepEqual(
    getDemoTopicRouteParams(),
    [
      {
        subjectSlug: "matematik",
        unitSlug: "sayilar-dunyasi",
        topicSlug: "dogal-sayilari-kesfet",
      },
      {
        subjectSlug: "matematik",
        unitSlug: "sayilar-dunyasi",
        topicSlug: "sayi-oruntuleri",
      },
      {
        subjectSlug: "matematik",
        unitSlug: "geometri-dunyasi",
        topicSlug: "geometrik-sekiller",
      },
      {
        subjectSlug: "matematik",
        unitSlug: "geometri-dunyasi",
        topicSlug: "cevre-ve-alan",
      },
      {
        subjectSlug: "fen-bilimleri",
        unitSlug: "uzayi-kesfet",
        topicSlug: "gunes-sistemi",
      },
      {
        subjectSlug: "fen-bilimleri",
        unitSlug: "uzayi-kesfet",
        topicSlug: "gokyuzu-gozlemleri",
      },
      {
        subjectSlug: "fen-bilimleri",
        unitSlug: "kuvvet-ve-hareket",
        topicSlug: "kuvvetin-etkileri",
      },
      {
        subjectSlug: "fen-bilimleri",
        unitSlug: "kuvvet-ve-hareket",
        topicSlug: "hareket-ve-surat",
      },
    ],
  );
});

test("39 - Every generated unit route is unique and resolvable", () => {
  const params = getDemoUnitRouteParams();

  assert.equal(params.length, 4);

  const paths = params.map(
    ({ subjectSlug, unitSlug }) =>
      `${subjectSlug}/${unitSlug}`,
  );

  assert.equal(
    new Set(paths).size,
    params.length,
  );

  for (const { subjectSlug, unitSlug } of params) {
    const route = resolveDemoUnitRoute(
      subjectSlug,
      unitSlug,
    );

    assert.ok(route);
    assert.equal(route.subject.slug, subjectSlug);
    assert.equal(route.unit.slug, unitSlug);
    assert.equal(route.unit.subjectId, route.subject.id);
  }
});

test("40 - Every generated topic route is unique and resolvable", () => {
  const params = getDemoTopicRouteParams();

  assert.equal(params.length, 8);

  const paths = params.map(
    ({ subjectSlug, unitSlug, topicSlug }) =>
      `${subjectSlug}/${unitSlug}/${topicSlug}`,
  );

  assert.equal(
    new Set(paths).size,
    params.length,
  );

  for (const {
    subjectSlug,
    unitSlug,
    topicSlug,
  } of params) {
    const route = resolveDemoTopicRoute(
      subjectSlug,
      unitSlug,
      topicSlug,
    );

    assert.ok(route);
    assert.equal(route.subject.slug, subjectSlug);
    assert.equal(route.unit.slug, unitSlug);
    assert.equal(route.topic.slug, topicSlug);
    assert.equal(route.unit.subjectId, route.subject.id);
    assert.equal(route.topic.unitId, route.unit.id);
  }
});


// --------------------------------------------------
// Lesson route resolution
// --------------------------------------------------

test("41 - Valid mathematics lesson route resolves", () => {
  const route = resolveDemoLessonRoute(
    "matematik",
    "sayilar-dunyasi",
    "dogal-sayilari-kesfet",
    "sayilarla-tanisalim",
  );

  assert.ok(route);

  assert.equal(route.grade.id, "grade-6");
  assert.equal(route.subject.id, "subject-6-math");
  assert.equal(route.unit.id, "demo-math-unit-01");
  assert.equal(route.topic.id, "demo-math-topic-01");
  assert.equal(route.lesson.id, "demo-math-lesson-01");

  assert.equal(
    route.lesson.topicId,
    route.topic.id,
  );
});

test("42 - Valid science lesson route resolves", () => {
  const route = resolveDemoLessonRoute(
    "fen-bilimleri",
    "uzayi-kesfet",
    "gunes-sistemi",
    "gezegenleri-taniyalim",
  );

  assert.ok(route);

  assert.equal(route.grade.id, "grade-6");
  assert.equal(route.subject.id, "subject-6-science");
  assert.equal(route.unit.id, "demo-science-unit-01");
  assert.equal(route.topic.id, "demo-science-topic-01");
  assert.equal(route.lesson.id, "demo-science-lesson-01");

  assert.equal(
    route.lesson.topicId,
    route.topic.id,
  );
});

test("43 - Unknown subject rejects lesson route", () => {
  const route = resolveDemoLessonRoute(
    "unknown-subject",
    "sayilar-dunyasi",
    "dogal-sayilari-kesfet",
    "sayilarla-tanisalim",
  );

  assert.equal(route, undefined);
});

test("44 - Unknown unit rejects lesson route", () => {
  const route = resolveDemoLessonRoute(
    "matematik",
    "unknown-unit",
    "dogal-sayilari-kesfet",
    "sayilarla-tanisalim",
  );

  assert.equal(route, undefined);
});

test("45 - Unknown topic rejects lesson route", () => {
  const route = resolveDemoLessonRoute(
    "matematik",
    "sayilar-dunyasi",
    "unknown-topic",
    "sayilarla-tanisalim",
  );

  assert.equal(route, undefined);
});

test("46 - Unknown lesson rejects lesson route", () => {
  const route = resolveDemoLessonRoute(
    "matematik",
    "sayilar-dunyasi",
    "dogal-sayilari-kesfet",
    "unknown-lesson",
  );

  assert.equal(route, undefined);
});

test("47 - Lesson from another topic is rejected", () => {
  const route = resolveDemoLessonRoute(
    "matematik",
    "sayilar-dunyasi",
    "dogal-sayilari-kesfet",
    "oruntunun-kuralini-bulalim",
  );

  assert.equal(route, undefined);
});

test("48 - Lesson from another subject is rejected", () => {
  const route = resolveDemoLessonRoute(
    "matematik",
    "sayilar-dunyasi",
    "dogal-sayilari-kesfet",
    "gezegenleri-taniyalim",
  );

  assert.equal(route, undefined);
});


// --------------------------------------------------
// Static lesson route generation
// --------------------------------------------------

test("49 - Static lesson route parameters are complete and ordered", () => {
  const params = getDemoLessonRouteParams();

  assert.deepEqual(params, [
    {
      subjectSlug: "matematik",
      unitSlug: "sayilar-dunyasi",
      topicSlug: "dogal-sayilari-kesfet",
      lessonSlug: "sayilarla-tanisalim",
    },
    {
      subjectSlug: "matematik",
      unitSlug: "sayilar-dunyasi",
      topicSlug: "sayi-oruntuleri",
      lessonSlug: "oruntunun-kuralini-bulalim",
    },
    {
      subjectSlug: "matematik",
      unitSlug: "geometri-dunyasi",
      topicSlug: "geometrik-sekiller",
      lessonSlug: "sekilleri-taniyalim",
    },
    {
      subjectSlug: "matematik",
      unitSlug: "geometri-dunyasi",
      topicSlug: "cevre-ve-alan",
      lessonSlug: "sekilleri-olcelim",
    },
    {
      subjectSlug: "fen-bilimleri",
      unitSlug: "uzayi-kesfet",
      topicSlug: "gunes-sistemi",
      lessonSlug: "gezegenleri-taniyalim",
    },
    {
      subjectSlug: "fen-bilimleri",
      unitSlug: "uzayi-kesfet",
      topicSlug: "gokyuzu-gozlemleri",
      lessonSlug: "gokyuzunu-kesfedelim",
    },
    {
      subjectSlug: "fen-bilimleri",
      unitSlug: "kuvvet-ve-hareket",
      topicSlug: "kuvvetin-etkileri",
      lessonSlug: "kuvveti-taniyalim",
    },
    {
      subjectSlug: "fen-bilimleri",
      unitSlug: "kuvvet-ve-hareket",
      topicSlug: "hareket-ve-surat",
      lessonSlug: "hareketi-inceleyelim",
    },
  ]);
});


test("50 - Every generated lesson route is unique, resolvable and synthetic", () => {
  const params = getDemoLessonRouteParams();

  assert.equal(params.length, 8);

  const paths = params.map(
    (item) =>
      `${item.subjectSlug}/${item.unitSlug}/${item.topicSlug}/${item.lessonSlug}`,
  );

  assert.equal(
    new Set(paths).size,
    params.length,
  );

  for (const item of params) {
    const route = resolveDemoLessonRoute(
      item.subjectSlug,
      item.unitSlug,
      item.topicSlug,
      item.lessonSlug,
    );

    assert.ok(route);

    assert.equal(
      route.subject.gradeId,
      route.grade.id,
    );

    assert.equal(
      route.unit.subjectId,
      route.subject.id,
    );

    assert.equal(
      route.topic.unitId,
      route.unit.id,
    );

    assert.equal(
      route.lesson.topicId,
      route.topic.id,
    );

    assert.equal(
      route.lesson.slug,
      item.lessonSlug,
    );

    for (const entity of [
      route.grade,
      route.subject,
      route.unit,
      route.topic,
      route.lesson,
    ]) {
      assert.equal(entity.isDemo, true);
      assert.equal(entity.status, "draft");
    }

    const resources = getDemoResources(
      route.lesson.id,
    );

    assert.equal(resources.length, 2);

    assert.deepEqual(
      resources.map((resource) => resource.type),
      ["video", "pdf"],
    );

    for (const resource of resources) {
      assert.equal(
        resource.lessonId,
        route.lesson.id,
      );

      assert.equal(resource.isDemo, true);
      assert.equal(resource.status, "draft");
      assert.equal(resource.provider, null);
      assert.equal(resource.url, null);
    }
  }
});


// --------------------------------------------------
// Lesson navigation fixtures
// --------------------------------------------------

const navigationFixture: readonly Lesson[] = [
  {
    id: "fixture-lesson-03",
    topicId: "fixture-topic-01",
    slug: "ucuncu-ders",
    title: "Üçüncü Ders",
    description: "Navigation test fixture.",
    order: 3,
    status: "draft",
    isDemo: true,
  },
  {
    id: "fixture-lesson-01",
    topicId: "fixture-topic-01",
    slug: "birinci-ders",
    title: "Birinci Ders",
    description: "Navigation test fixture.",
    order: 1,
    status: "draft",
    isDemo: true,
  },
  {
    id: "fixture-lesson-02",
    topicId: "fixture-topic-01",
    slug: "ikinci-ders",
    title: "İkinci Ders",
    description: "Navigation test fixture.",
    order: 2,
    status: "draft",
    isDemo: true,
  },
  {
    id: "fixture-other-lesson",
    topicId: "fixture-topic-02",
    slug: "farkli-konu-dersi",
    title: "Farklı Konu Dersi",
    description: "Navigation test fixture.",
    order: 1,
    status: "draft",
    isDemo: true,
  },
];


// --------------------------------------------------
// Contextual lesson navigation
// --------------------------------------------------

test("51 - Single lesson has no previous or next lesson", () => {
  const lessons = getDemoLessons(
    "demo-math-topic-01",
  );

  const navigation = getLessonNavigation(
    lessons,
    "demo-math-lesson-01",
  );

  assert.ok(navigation);

  assert.equal(navigation.currentPosition, 1);
  assert.equal(navigation.totalLessons, 1);
  assert.equal(navigation.previousLesson, undefined);
  assert.equal(navigation.nextLesson, undefined);

  assert.equal(
    navigation.currentLesson.id,
    "demo-math-lesson-01",
  );
});

test("52 - First lesson has only next navigation", () => {
  const navigation = getLessonNavigation(
    navigationFixture,
    "fixture-lesson-01",
  );

  assert.ok(navigation);

  assert.equal(navigation.currentPosition, 1);
  assert.equal(navigation.totalLessons, 3);
  assert.equal(navigation.previousLesson, undefined);

  assert.equal(
    navigation.nextLesson?.id,
    "fixture-lesson-02",
  );
});

test("53 - Middle lesson has previous and next navigation", () => {
  const navigation = getLessonNavigation(
    navigationFixture,
    "fixture-lesson-02",
  );

  assert.ok(navigation);

  assert.equal(navigation.currentPosition, 2);
  assert.equal(navigation.totalLessons, 3);

  assert.equal(
    navigation.previousLesson?.id,
    "fixture-lesson-01",
  );

  assert.equal(
    navigation.nextLesson?.id,
    "fixture-lesson-03",
  );
});

test("54 - Last lesson has only previous navigation", () => {
  const navigation = getLessonNavigation(
    navigationFixture,
    "fixture-lesson-03",
  );

  assert.ok(navigation);

  assert.equal(navigation.currentPosition, 3);
  assert.equal(navigation.totalLessons, 3);
  assert.equal(navigation.nextLesson, undefined);

  assert.equal(
    navigation.previousLesson?.id,
    "fixture-lesson-02",
  );
});

test("55 - Navigation excludes unrelated topics and preserves ordering", () => {
  const navigation = getLessonNavigation(
    navigationFixture,
    "fixture-lesson-02",
  );

  assert.ok(navigation);

  assert.deepEqual(
    navigation.lessons.map(
      (lesson) => lesson.id,
    ),
    [
      "fixture-lesson-01",
      "fixture-lesson-02",
      "fixture-lesson-03",
    ],
  );

  assert.ok(
    navigation.lessons.every(
      (lesson) =>
        lesson.topicId === "fixture-topic-01",
    ),
  );
});

test("56 - Unknown current lesson and empty collections return undefined", () => {
  assert.equal(
    getLessonNavigation(
      navigationFixture,
      "unknown-lesson",
    ),
    undefined,
  );

  assert.equal(
    getLessonNavigation(
      [],
      "fixture-lesson-01",
    ),
    undefined,
  );
});

test("57 - Navigation does not mutate the supplied collection", () => {
  const originalLessons = navigationFixture.map(
    (lesson) => ({ ...lesson }),
  );

  getLessonNavigation(
    navigationFixture,
    "fixture-lesson-02",
  );

  assert.deepEqual(
    navigationFixture,
    originalLessons,
  );
});


// --------------------------------------------------
// Curriculum pathname guard
// --------------------------------------------------

test("58 - Unrelated application routes remain outside guard scope", () => {
  const paths = [
    "/",
    "/tr",
    "/tr/zihin-atolyesi",
    "/tr/hakkimizda",
    "/tr/iletisim",
    "/assets/brand/animathica-logo.webp",
    "/_next/static/example.js",
  ];

  for (const pathname of paths) {
    assert.equal(
      validateCurriculumPathname(pathname),
      "outside-scope",
      pathname,
    );
  }
});

test("59 - Similar pathnames remain outside guard scope", () => {
  const paths = [
    "/tr/dersler-ek",
    "/tr/derslerim",
    "/tr/derslerim/6-sinif",
    "/tr/dersler-test",
  ];

  for (const pathname of paths) {
    assert.equal(
      validateCurriculumPathname(pathname),
      "outside-scope",
      pathname,
    );
  }
});

test("60 - Dersler overview is a valid curriculum route", () => {
  assert.equal(
    validateCurriculumPathname("/tr/dersler"),
    "valid",
  );
});

test("61 - Trailing slashes are normalized consistently", () => {
  const paths = [
    "/tr/dersler/",
    "/tr/dersler/6-sinif/matematik/",
    "/tr/dersler/6-sinif/fen-bilimleri/",
    "/tr/dersler/6-sinif/matematik/sayilar-dunyasi/",
  ];

  for (const pathname of paths) {
    assert.equal(
      validateCurriculumPathname(pathname),
      "valid",
      pathname,
    );
  }

  assert.equal(
    validateCurriculumPathname(
      "/tr/dersler/6-sinif/matematik/unknown-unit/",
    ),
    "invalid",
  );
});

test("62 - Approved subject routes are valid", () => {
  const paths = [
    "/tr/dersler/6-sinif/matematik",
    "/tr/dersler/6-sinif/fen-bilimleri",
  ];

  for (const pathname of paths) {
    assert.equal(
      validateCurriculumPathname(pathname),
      "valid",
      pathname,
    );
  }
});

test("63 - Every generated unit route is accepted by the guard", () => {
  const routes = getDemoUnitRouteParams();

  assert.equal(routes.length, 4);

  for (const route of routes) {
    const pathname =
      `/tr/dersler/6-sinif/${route.subjectSlug}` +
      `/${route.unitSlug}`;

    assert.equal(
      validateCurriculumPathname(pathname),
      "valid",
      pathname,
    );
  }
});

test("64 - Every generated topic route is accepted by the guard", () => {
  const routes = getDemoTopicRouteParams();

  assert.equal(routes.length, 8);

  for (const route of routes) {
    const pathname =
      `/tr/dersler/6-sinif/${route.subjectSlug}` +
      `/${route.unitSlug}/${route.topicSlug}`;

    assert.equal(
      validateCurriculumPathname(pathname),
      "valid",
      pathname,
    );
  }
});

test("65 - Every generated lesson route is accepted by the guard", () => {
  const routes = getDemoLessonRouteParams();

  assert.equal(routes.length, 8);

  for (const route of routes) {
    const pathname =
      `/tr/dersler/6-sinif/${route.subjectSlug}` +
      `/${route.unitSlug}/${route.topicSlug}` +
      `/${route.lessonSlug}`;

    assert.equal(
      validateCurriculumPathname(pathname),
      "valid",
      pathname,
    );
  }
});

test("66 - Unsupported grade routes are rejected", () => {
  const paths = [
    "/tr/dersler/5-sinif",
    "/tr/dersler/7-sinif",
    "/tr/dersler/5-sinif/matematik",
    "/tr/dersler/unknown-grade/matematik",
  ];

  for (const pathname of paths) {
    assert.equal(
      validateCurriculumPathname(pathname),
      "invalid",
      pathname,
    );
  }
});

test("67 - Grade-only route is rejected", () => {
  assert.equal(
    validateCurriculumPathname("/tr/dersler/6-sinif"),
    "invalid",
  );
});

test("68 - Unknown subject routes are rejected", () => {
  const paths = [
    "/tr/dersler/6-sinif/unknown-subject",
    "/tr/dersler/6-sinif/unknown-subject/sayilar-dunyasi",
    "/tr/dersler/6-sinif/unknown-subject/sayilar-dunyasi/dogal-sayilari-kesfet",
  ];

  for (const pathname of paths) {
    assert.equal(
      validateCurriculumPathname(pathname),
      "invalid",
      pathname,
    );
  }
});

test("69 - Unknown units and incorrect subject relationships are rejected", () => {
  const paths = [
    "/tr/dersler/6-sinif/matematik/unknown-unit",
    "/tr/dersler/6-sinif/fen-bilimleri/unknown-unit",
    "/tr/dersler/6-sinif/matematik/uzayi-kesfet",
    "/tr/dersler/6-sinif/fen-bilimleri/sayilar-dunyasi",
  ];

  for (const pathname of paths) {
    assert.equal(
      validateCurriculumPathname(pathname),
      "invalid",
      pathname,
    );
  }
});

test("70 - Unknown topics and incorrect unit relationships are rejected", () => {
  const paths = [
    "/tr/dersler/6-sinif/matematik/unknown-unit/dogal-sayilari-kesfet",
    "/tr/dersler/6-sinif/matematik/sayilar-dunyasi/unknown-topic",
    "/tr/dersler/6-sinif/matematik/sayilar-dunyasi/geometrik-sekiller",
    "/tr/dersler/6-sinif/matematik/sayilar-dunyasi/gunes-sistemi",
    "/tr/dersler/6-sinif/fen-bilimleri/uzayi-kesfet/kuvvetin-etkileri",
  ];

  for (const pathname of paths) {
    assert.equal(
      validateCurriculumPathname(pathname),
      "invalid",
      pathname,
    );
  }
});

test("71 - Unknown lessons and incorrect topic relationships are rejected", () => {
  const paths = [
    "/tr/dersler/6-sinif/unknown-subject/sayilar-dunyasi/dogal-sayilari-kesfet/sayilarla-tanisalim",
    "/tr/dersler/6-sinif/matematik/unknown-unit/dogal-sayilari-kesfet/sayilarla-tanisalim",
    "/tr/dersler/6-sinif/matematik/sayilar-dunyasi/unknown-topic/sayilarla-tanisalim",
    "/tr/dersler/6-sinif/matematik/sayilar-dunyasi/dogal-sayilari-kesfet/unknown-lesson",
    "/tr/dersler/6-sinif/matematik/sayilar-dunyasi/dogal-sayilari-kesfet/oruntunun-kuralini-bulalim",
    "/tr/dersler/6-sinif/matematik/sayilar-dunyasi/dogal-sayilari-kesfet/gezegenleri-taniyalim",
  ];

  for (const pathname of paths) {
    assert.equal(
      validateCurriculumPathname(pathname),
      "invalid",
      pathname,
    );
  }
});

test("72 - Malformed and excessively nested curriculum paths are rejected", () => {
  const paths = [
    "/tr/dersler//6-sinif/matematik",
    "/tr/dersler/6-sinif//matematik",
    "/tr/dersler/6-sinif/matematik//sayilar-dunyasi",
    "/tr/dersler/6-sinif/MATEMATIK",
    "/tr/dersler/6-sinif/matematik/sayilar-dunyasi/dogal-sayilari-kesfet/sayilarla-tanisalim/extra",
  ];

  for (const pathname of paths) {
    assert.equal(
      validateCurriculumPathname(pathname),
      "invalid",
      pathname,
    );
  }
});


// --------------------------------------------------
// Educational resource URL validation
// --------------------------------------------------

const TEST_YOUTUBE_ID = "AbCdEf12345";
const TEST_DRIVE_ID = "Example_File_123";

const EXPECTED_YOUTUBE_URL =
  `https://www.youtube.com/watch?v=${TEST_YOUTUBE_ID}`;

const EXPECTED_DRIVE_URL =
  `https://drive.google.com/file/d/${TEST_DRIVE_ID}/view`;

function assertValidResourceUrl(
  type: ResourceType,
  provider: ResourceProvider,
  url: string,
  expectedUrl: string,
): void {
  const result = validateResourceUrl(
    type,
    provider,
    url,
  );

  assert.deepEqual(
    result,
    {
      isValid: true,
      normalizedUrl: expectedUrl,
    },
    url,
  );
}

function assertInvalidResourceUrl(
  type: ResourceType,
  provider: ResourceProvider | null,
  url: string | null,
): void {
  const result = validateResourceUrl(
    type,
    provider,
    url,
  );

  assert.equal(
    result.isValid,
    false,
    `Expected invalid resource URL: ${url}`,
  );

  if (!result.isValid) {
    assert.ok(result.error.trim().length > 0);
    assert.equal("normalizedUrl" in result, false);
  }
}


test("73 - Standard YouTube watch URL is accepted", () => {
  assertValidResourceUrl(
    "video",
    "youtube",
    EXPECTED_YOUTUBE_URL,
    EXPECTED_YOUTUBE_URL,
  );
});

test("74 - YouTube hostname without www is normalized", () => {
  assertValidResourceUrl(
    "video",
    "youtube",
    `https://youtube.com/watch?v=${TEST_YOUTUBE_ID}`,
    EXPECTED_YOUTUBE_URL,
  );
});

test("75 - YouTube shortened URL is normalized", () => {
  assertValidResourceUrl(
    "video",
    "youtube",
    `https://youtu.be/${TEST_YOUTUBE_ID}`,
    EXPECTED_YOUTUBE_URL,
  );
});

test("76 - YouTube tracking parameters and fragments are removed", () => {
  const urls = [
    `${EXPECTED_YOUTUBE_URL}&si=example&t=30#section`,
    `https://youtu.be/${TEST_YOUTUBE_ID}?si=example`,
    `${EXPECTED_YOUTUBE_URL}&list=example`,
    `  ${EXPECTED_YOUTUBE_URL}  `,
  ];

  for (const url of urls) {
    assertValidResourceUrl(
      "video",
      "youtube",
      url,
      EXPECTED_YOUTUBE_URL,
    );
  }
});

test("77 - Google Drive file-view URL is accepted", () => {
  assertValidResourceUrl(
    "pdf",
    "google-drive",
    EXPECTED_DRIVE_URL,
    EXPECTED_DRIVE_URL,
  );
});

test("78 - Google Drive open URL is normalized", () => {
  assertValidResourceUrl(
    "pdf",
    "google-drive",
    `https://drive.google.com/open?id=${TEST_DRIVE_ID}`,
    EXPECTED_DRIVE_URL,
  );
});

test("79 - Google Drive tracking parameters and fragments are removed", () => {
  const urls = [
    `${EXPECTED_DRIVE_URL}?usp=sharing`,
    `${EXPECTED_DRIVE_URL}?usp=drive_link#section`,
    `https://drive.google.com/open?id=${TEST_DRIVE_ID}&usp=sharing`,
    `  ${EXPECTED_DRIVE_URL}  `,
  ];

  for (const url of urls) {
    assertValidResourceUrl(
      "pdf",
      "google-drive",
      url,
      EXPECTED_DRIVE_URL,
    );
  }
});


test("80 - Missing and empty resource URLs are rejected", () => {
  const urls = [
    null,
    "",
    " ",
    "\t\n",
  ];

  for (const url of urls) {
    assertInvalidResourceUrl(
      "video",
      "youtube",
      url,
    );

    assertInvalidResourceUrl(
      "pdf",
      "google-drive",
      url,
    );
  }
});

test("81 - Missing resource provider is rejected", () => {
  assertInvalidResourceUrl(
    "video",
    null,
    EXPECTED_YOUTUBE_URL,
  );

  assertInvalidResourceUrl(
    "pdf",
    null,
    EXPECTED_DRIVE_URL,
  );
});

test("82 - Incompatible resource providers are rejected", () => {
  assertInvalidResourceUrl(
    "video",
    "google-drive",
    EXPECTED_DRIVE_URL,
  );

  assertInvalidResourceUrl(
    "pdf",
    "youtube",
    EXPECTED_YOUTUBE_URL,
  );
});


test("83 - Unsupported URL protocols are rejected", () => {
  const urls = [
    `http://www.youtube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `ftp://www.youtube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `//www.youtube.com/watch?v=${TEST_YOUTUBE_ID}`,
    "javascript:void(0)",
    "data:text/plain,example",
  ];

  for (const url of urls) {
    assertInvalidResourceUrl(
      "video",
      "youtube",
      url,
    );
  }

  assertInvalidResourceUrl(
    "pdf",
    "google-drive",
    `http://drive.google.com/file/d/${TEST_DRIVE_ID}/view`,
  );
});

test("84 - Deceptive provider hostnames are rejected", () => {
  const youtubeUrls = [
    `https://youtube.com.example.org/watch?v=${TEST_YOUTUBE_ID}`,
    `https://www.youtube.com.example.org/watch?v=${TEST_YOUTUBE_ID}`,
    `https://fake-youtube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `https://youtu.be.example.org/${TEST_YOUTUBE_ID}`,
    `https://m.youtube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `https://youtube.com./watch?v=${TEST_YOUTUBE_ID}`,
  ];

  for (const url of youtubeUrls) {
    assertInvalidResourceUrl(
      "video",
      "youtube",
      url,
    );
  }

  const driveUrls = [
    `https://drive.google.com.example.org/file/d/${TEST_DRIVE_ID}/view`,
    `https://fake-drive.google.com/file/d/${TEST_DRIVE_ID}/view`,
    `https://example.org/file/d/${TEST_DRIVE_ID}/view`,
  ];

  for (const url of driveUrls) {
    assertInvalidResourceUrl(
      "pdf",
      "google-drive",
      url,
    );
  }
});

test("85 - URLs containing embedded credentials are rejected", () => {
  const youtubeUrls = [
    `https://user@www.youtube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `https://user:password@www.youtube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `https://www.youtube.com@example.org/watch?v=${TEST_YOUTUBE_ID}`,
  ];

  for (const url of youtubeUrls) {
    assertInvalidResourceUrl(
      "video",
      "youtube",
      url,
    );
  }

  assertInvalidResourceUrl(
    "pdf",
    "google-drive",
    `https://user:password@drive.google.com/file/d/${TEST_DRIVE_ID}/view`,
  );
});

test("86 - Nondefault network ports are rejected", () => {
  const youtubeUrls = [
    `https://www.youtube.com:80/watch?v=${TEST_YOUTUBE_ID}`,
    `https://www.youtube.com:8080/watch?v=${TEST_YOUTUBE_ID}`,
    `https://youtu.be:8443/${TEST_YOUTUBE_ID}`,
  ];

  for (const url of youtubeUrls) {
    assertInvalidResourceUrl(
      "video",
      "youtube",
      url,
    );
  }

  assertInvalidResourceUrl(
    "pdf",
    "google-drive",
    `https://drive.google.com:8443/file/d/${TEST_DRIVE_ID}/view`,
  );
});


test("87 - Unsupported YouTube paths are rejected", () => {
  const urls = [
    "https://www.youtube.com/",
    "https://www.youtube.com/playlist?list=Example",
    "https://www.youtube.com/results?search_query=matematik",
    "https://www.youtube.com/channel/Example",
    "https://www.youtube.com/@Example",
    `https://www.youtube.com/embed/${TEST_YOUTUBE_ID}`,
    `https://www.youtube.com/shorts/${TEST_YOUTUBE_ID}`,
    `https://youtu.be/${TEST_YOUTUBE_ID}/extra`,
  ];

  for (const url of urls) {
    assertInvalidResourceUrl(
      "video",
      "youtube",
      url,
    );
  }
});

test("88 - Invalid YouTube video identifiers are rejected", () => {
  const urls = [
    "https://www.youtube.com/watch",
    "https://www.youtube.com/watch?v=",
    "https://www.youtube.com/watch?v=AbCdEf1234",
    "https://www.youtube.com/watch?v=AbCdEf123456",
    "https://www.youtube.com/watch?v=AbCdEf1234!",
    "https://www.youtube.com/watch?v=AbCdEf1234%20",
    "https://youtu.be/",
    "https://youtu.be/short",
  ];

  for (const url of urls) {
    assertInvalidResourceUrl(
      "video",
      "youtube",
      url,
    );
  }
});

test("89 - Duplicate and ambiguous YouTube identifiers are rejected", () => {
  const urls = [
    `${EXPECTED_YOUTUBE_URL}&v=12345AbCdEf`,
    `${EXPECTED_YOUTUBE_URL}&v=${TEST_YOUTUBE_ID}`,
    `${EXPECTED_YOUTUBE_URL}&%76=12345AbCdEf`,
    `https://youtu.be/${TEST_YOUTUBE_ID}?v=12345AbCdEf`,
  ];

  for (const url of urls) {
    assertInvalidResourceUrl(
      "video",
      "youtube",
      url,
    );
  }
});


test("90 - Unsupported Google Drive paths are rejected", () => {
  const urls = [
    "https://drive.google.com/",
    `https://drive.google.com/drive/folders/${TEST_DRIVE_ID}`,
    `https://drive.google.com/uc?id=${TEST_DRIVE_ID}&export=download`,
    `https://drive.google.com/file/d/${TEST_DRIVE_ID}/edit`,
    `https://drive.google.com/file/d/${TEST_DRIVE_ID}/preview`,
    `https://drive.google.com/file/d/${TEST_DRIVE_ID}/view/extra`,
    `https://docs.google.com/document/d/${TEST_DRIVE_ID}/edit`,
  ];

  for (const url of urls) {
    assertInvalidResourceUrl(
      "pdf",
      "google-drive",
      url,
    );
  }
});

test("91 - Invalid and ambiguous Google Drive identifiers are rejected", () => {
  const urls = [
    "https://drive.google.com/open",
    "https://drive.google.com/open?id=",
    "https://drive.google.com/open?id=Invalid!ID",
    "https://drive.google.com/open?id=Invalid%20ID",
    "https://drive.google.com/open?id=Invalid%2FID",
    "https://drive.google.com/file/d//view",
    "https://drive.google.com/file/d/Invalid!ID/view",
    `https://drive.google.com/open?id=${TEST_DRIVE_ID}&id=Other_ID`,
    `https://drive.google.com/open?id=${TEST_DRIVE_ID}&id=${TEST_DRIVE_ID}`,
    `${EXPECTED_DRIVE_URL}?id=Other_ID`,
  ];

  for (const url of urls) {
    assertInvalidResourceUrl(
      "pdf",
      "google-drive",
      url,
    );
  }
});


test("92 - Malformed URLs and unsafe characters are rejected", () => {
  const urls = [
    "not-a-url",
    "https://",
    "https://[invalid",
    "https://www.youtube.com:invalid/watch",
    `https://www.you tube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `https://www.you\ttube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `https://www.you\ntube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `https://www.you\u0000tube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `https://www.you\u007Ftube.com/watch?v=${TEST_YOUTUBE_ID}`,
    `https://www.youtube.com\\watch?v=${TEST_YOUTUBE_ID}`,
    `https://www.youtube.com/watch?v=${TEST_YOUTUBE_ID} extra`,
  ];

  for (const url of urls) {
    assertInvalidResourceUrl(
      "video",
      "youtube",
      url,
    );
  }

  assertInvalidResourceUrl(
    "pdf",
    "google-drive",
    `https://drive.google.com\\file/d/${TEST_DRIVE_ID}/view`,
  );
});


// --------------------------------------------------
// Resource URL curriculum integration
// --------------------------------------------------

function createResourceValidationFixture(
  type: ResourceType,
  overrides: Partial<Resource> = {},
): CurriculumData {
  const originalResource =
    curriculumData.resources.find(
      (resource) => resource.type === type,
    );

  assert.ok(originalResource);

  const updatedResource: Resource = {
    ...originalResource,
    isDemo: false,
    status: "draft",
    ...overrides,
  };

  return {
    ...curriculumData,
    resources: curriculumData.resources.map(
      (resource) =>
        resource.id === originalResource.id
          ? updatedResource
          : resource,
    ),
  };
}


test("93 - Draft resources without URLs remain valid", () => {
  const data = createResourceValidationFixture(
    "video",
    {
      provider: null,
      url: null,
    },
  );

  const result = validateCurriculumData(data);

  assert.equal(
    result.isValid,
    true,
    result.errors.join("\n"),
  );

  assert.equal(result.errors.length, 0);
});

test("94 - Valid YouTube resource passes curriculum validation", () => {
  const data = createResourceValidationFixture(
    "video",
    {
      provider: "youtube",
      url: EXPECTED_YOUTUBE_URL,
      status: "reviewed",
    },
  );

  const result = validateCurriculumData(data);

  assert.equal(
    result.isValid,
    true,
    result.errors.join("\n"),
  );

  assert.equal(result.errors.length, 0);
});

test("95 - Valid Google Drive resource passes curriculum validation", () => {
  const data = createResourceValidationFixture(
    "pdf",
    {
      provider: "google-drive",
      url: EXPECTED_DRIVE_URL,
      status: "reviewed",
    },
  );

  const result = validateCurriculumData(data);

  assert.equal(
    result.isValid,
    true,
    result.errors.join("\n"),
  );

  assert.equal(result.errors.length, 0);
});


test("96 - Invalid resource URLs are rejected across editorial statuses", () => {
  const statuses = [
    "draft",
    "reviewed",
    "published",
    "archived",
  ] as const;

  for (const status of statuses) {
    const videoData =
      createResourceValidationFixture(
        "video",
        {
          status,
          provider: "youtube",
          url: `https://example.org/watch?v=${TEST_YOUTUBE_ID}`,
        },
      );

    assertInvalid(
      videoData,
      "Invalid resource URL",
    );

    const pdfData =
      createResourceValidationFixture(
        "pdf",
        {
          status,
          provider: "google-drive",
          url: `https://example.org/file/d/${TEST_DRIVE_ID}/view`,
        },
      );

    assertInvalid(
      pdfData,
      "Invalid resource URL",
    );
  }
});

test("97 - Supplied resource URL without provider is rejected", () => {
  const data = createResourceValidationFixture(
    "video",
    {
      provider: null,
      url: EXPECTED_YOUTUBE_URL,
    },
  );

  assertInvalid(
    data,
    "Invalid resource URL",
  );
});

test("98 - Empty supplied resource URLs are rejected", () => {
  const urls = [
    "",
    " ",
    "\t\n",
  ];

  for (const url of urls) {
    const data =
      createResourceValidationFixture(
        "video",
        {
          provider: "youtube",
          url,
        },
      );

    assertInvalid(
      data,
      "Invalid resource URL",
    );
  }
});

test("99 - Valid external URLs do not bypass synthetic resource restrictions", () => {
  const videoData =
    createResourceValidationFixture(
      "video",
      {
        isDemo: true,
        provider: "youtube",
        url: EXPECTED_YOUTUBE_URL,
      },
    );

  assertInvalid(
    videoData,
    "Synthetic resource contains external information",
  );

  const pdfData =
    createResourceValidationFixture(
      "pdf",
      {
        isDemo: true,
        provider: "google-drive",
        url: EXPECTED_DRIVE_URL,
      },
    );

  assertInvalid(
    pdfData,
    "Synthetic resource contains external information",
  );
});


test("100 - Resource URL validation does not mutate curriculum records", () => {
  const originalDatasetSnapshot =
    structuredClone(curriculumData);

  const data = createResourceValidationFixture(
    "video",
    {
      provider: "youtube",
      url: `https://youtu.be/${TEST_YOUTUBE_ID}?si=example`,
    },
  );

  const fixtureSnapshot =
    structuredClone(data);

  const result = validateCurriculumData(data);

  assert.equal(
    result.isValid,
    true,
    result.errors.join("\n"),
  );

  assert.deepEqual(
    data,
    fixtureSnapshot,
  );

  assert.deepEqual(
    curriculumData,
    originalDatasetSnapshot,
  );

  const originalResult =
    validateCurriculumData(curriculumData);

  assert.equal(
    originalResult.isValid,
    true,
    originalResult.errors.join("\n"),
  );
});


// --------------------------------------------------
// Resource activation eligibility
// --------------------------------------------------

function createResourceEligibilityFixture(
  type: ResourceType,
  overrides: Partial<Resource> = {},
): Resource {
  const originalResource =
    curriculumData.resources.find(
      (resource) => resource.type === type,
    );

  assert.ok(originalResource);

  return {
    ...originalResource,
    isDemo: false,
    status: "published",
    provider:
      type === "video"
        ? "youtube"
        : "google-drive",
    url:
      type === "video"
        ? EXPECTED_YOUTUBE_URL
        : EXPECTED_DRIVE_URL,
    ...overrides,
  };
}


test("101 - All demonstration resources are ineligible for activation", () => {
  assert.equal(
    curriculumData.resources.length,
    16,
  );

  for (const resource of curriculumData.resources) {
    assert.deepEqual(
      getResourceEligibility(resource),
      {
        isEligible: false,
        reason: "synthetic-resource",
      },
      resource.id,
    );
  }
});

test("102 - Published synthetic resources remain ineligible", () => {
  const types = ["video", "pdf"] as const;

  for (const type of types) {
    const resource =
      createResourceEligibilityFixture(
        type,
        {
          isDemo: true,
        },
      );

    assert.deepEqual(
      getResourceEligibility(resource),
      {
        isEligible: false,
        reason: "synthetic-resource",
      },
    );
  }
});


test("103 - Draft resources are ineligible", () => {
  const resource =
    createResourceEligibilityFixture(
      "video",
      {
        status: "draft",
      },
    );

  assert.deepEqual(
    getResourceEligibility(resource),
    {
      isEligible: false,
      reason: "unpublished-resource",
    },
  );
});

test("104 - Reviewed resources are ineligible", () => {
  const resource =
    createResourceEligibilityFixture(
      "pdf",
      {
        status: "reviewed",
      },
    );

  assert.deepEqual(
    getResourceEligibility(resource),
    {
      isEligible: false,
      reason: "unpublished-resource",
    },
  );
});

test("105 - Archived resources are ineligible", () => {
  const types = ["video", "pdf"] as const;

  for (const type of types) {
    const resource =
      createResourceEligibilityFixture(
        type,
        {
          status: "archived",
        },
      );

    assert.deepEqual(
      getResourceEligibility(resource),
      {
        isEligible: false,
        reason: "unpublished-resource",
      },
    );
  }
});


test("106 - Published resources without URLs are ineligible", () => {
  const types = ["video", "pdf"] as const;
  const urls = [null, "", " ", "\t\n"];

  for (const type of types) {
    for (const url of urls) {
      const resource =
        createResourceEligibilityFixture(
          type,
          {
            url,
          },
        );

      assert.deepEqual(
        getResourceEligibility(resource),
        {
          isEligible: false,
          reason: "invalid-resource-url",
        },
      );
    }
  }
});

test("107 - Published resources without providers are ineligible", () => {
  const types = ["video", "pdf"] as const;

  for (const type of types) {
    const resource =
      createResourceEligibilityFixture(
        type,
        {
          provider: null,
        },
      );

    assert.deepEqual(
      getResourceEligibility(resource),
      {
        isEligible: false,
        reason: "invalid-resource-url",
      },
    );
  }
});

test("108 - Published resources with incompatible providers are ineligible", () => {
  const resources = [
    createResourceEligibilityFixture(
      "video",
      {
        provider: "google-drive",
        url: EXPECTED_DRIVE_URL,
      },
    ),
    createResourceEligibilityFixture(
      "pdf",
      {
        provider: "youtube",
        url: EXPECTED_YOUTUBE_URL,
      },
    ),
  ];

  for (const resource of resources) {
    assert.deepEqual(
      getResourceEligibility(resource),
      {
        isEligible: false,
        reason: "invalid-resource-url",
      },
    );
  }
});

test("109 - Published resources with invalid URLs are ineligible", () => {
  const resources = [
    createResourceEligibilityFixture(
      "video",
      {
        url: `http://www.youtube.com/watch?v=${TEST_YOUTUBE_ID}`,
      },
    ),
    createResourceEligibilityFixture(
      "video",
      {
        url: `https://youtube.com.example.org/watch?v=${TEST_YOUTUBE_ID}`,
      },
    ),
    createResourceEligibilityFixture(
      "video",
      {
        url: "https://www.youtube.com/watch?v=short",
      },
    ),
    createResourceEligibilityFixture(
      "pdf",
      {
        url: `https://drive.google.com/drive/folders/${TEST_DRIVE_ID}`,
      },
    ),
    createResourceEligibilityFixture(
      "pdf",
      {
        url: `https://drive.google.com.example.org/file/d/${TEST_DRIVE_ID}/view`,
      },
    ),
    createResourceEligibilityFixture(
      "pdf",
      {
        url: "https://drive.google.com/open?id=",
      },
    ),
  ];

  for (const resource of resources) {
    assert.deepEqual(
      getResourceEligibility(resource),
      {
        isEligible: false,
        reason: "invalid-resource-url",
      },
      resource.url ?? "Missing URL",
    );
  }
});


test("110 - Published YouTube resources return normalized eligible URLs", () => {
  const urls = [
    EXPECTED_YOUTUBE_URL,
    `https://youtu.be/${TEST_YOUTUBE_ID}?si=example`,
    `https://youtube.com/watch?v=${TEST_YOUTUBE_ID}&t=30`,
  ];

  for (const url of urls) {
    const resource =
      createResourceEligibilityFixture(
        "video",
        {
          url,
        },
      );

    assert.deepEqual(
      getResourceEligibility(resource),
      {
        isEligible: true,
        normalizedUrl: EXPECTED_YOUTUBE_URL,
      },
    );
  }
});

test("111 - Published Google Drive resources return normalized eligible URLs", () => {
  const urls = [
    EXPECTED_DRIVE_URL,
    `${EXPECTED_DRIVE_URL}?usp=sharing`,
    `https://drive.google.com/open?id=${TEST_DRIVE_ID}`,
  ];

  for (const url of urls) {
    const resource =
      createResourceEligibilityFixture(
        "pdf",
        {
          url,
        },
      );

    assert.deepEqual(
      getResourceEligibility(resource),
      {
        isEligible: true,
        normalizedUrl: EXPECTED_DRIVE_URL,
      },
    );
  }
});


test("112 - Resource eligibility evaluation does not mutate resources", () => {
  const originalDatasetSnapshot =
    structuredClone(curriculumData);

  const resources = [
    createResourceEligibilityFixture(
      "video",
      {
        url: `https://youtu.be/${TEST_YOUTUBE_ID}?si=example`,
      },
    ),
    createResourceEligibilityFixture(
      "pdf",
      {
        url: `https://drive.google.com/open?id=${TEST_DRIVE_ID}`,
      },
    ),
    createResourceEligibilityFixture(
      "video",
      {
        status: "draft",
      },
    ),
    createResourceEligibilityFixture(
      "pdf",
      {
        url: null,
      },
    ),
  ];

  const snapshot = structuredClone(resources);

  for (const resource of resources) {
    getResourceEligibility(resource);
  }

  assert.deepEqual(
    resources,
    snapshot,
  );

  assert.deepEqual(
    curriculumData,
    originalDatasetSnapshot,
  );
});
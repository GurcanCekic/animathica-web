
import assert from "node:assert/strict";
import { test } from "node:test";

import { curriculumData } from "../../src/data/education/curriculumData";
import { validateCurriculumData } from "../../src/data/education/curriculumValidation";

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

import assert from "node:assert/strict";
import { test } from "node:test";

import { curriculumData } from "../../src/data/education/curriculumData";
import { validateCurriculumData } from "../../src/data/education/curriculumValidation";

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

test("23 - Every generated topic route is unique and resolvable", () => {
  const result = validateCurriculumData(curriculumData);

  assert.equal(
    result.isValid,
    true,
    result.errors.join("\n"),
  );
});
/**
 * Automated verification for Zihin Atölyesi.
 *
 * Tests 01–16:
 * Synthetic dataset and structural query functions.
 *
 * Tests 17–36:
 * Data integrity validation.
 *
 * Tests 37–60:
 * Demonstration visibility and route parameters.
 */

import assert from "node:assert/strict";
import { test } from "node:test";

import {
  mindWorkshopData,
} from "../../src/data/education/mindWorkshopData";

import {
  validateMindWorkshopData,
} from "../../src/data/education/mindWorkshopValidation";

import {
  validateMindWorkshopPathname,
} from "../../src/data/education/mindWorkshopRouteGuard";


import {
  isDemoCategoryVisible,
  isDemoChallengeVisible,
  getDemoMindWorkshopCategories,
  getDemoMindWorkshopChallenges,
  resolveDemoMindWorkshopCategoryRoute,
  resolveDemoMindWorkshopChallengeRoute,
  getDemoMindWorkshopCategoryRouteParams,
  getDemoMindWorkshopChallengeRouteParams,
} from "../../src/data/education/mindWorkshopDemo";

import {
  getMindWorkshopCategories,
  getMindWorkshopCategoryById,
  getMindWorkshopCategoryBySlug,
  getMindWorkshopChallenges,
  getMindWorkshopChallengeById,
  getMindWorkshopChallengeBySlug,
  resolveMindWorkshopCategoryRoute,
  resolveMindWorkshopChallengeRoute,
} from "../../src/data/education/mindWorkshopQueries";

import type {
  Challenge,
  ChallengeCategory,
  MindWorkshopData,
} from "../../src/data/education/mindWorkshopTypes";


/**
 * Creates an isolated dataset with reversed source ordering.
 *
 * The permanent demonstration dataset remains unchanged.
 */
function createUnorderedWorkshopData(): MindWorkshopData {
  return {
    categories: [
      ...mindWorkshopData.categories,
    ].reverse(),

    challenges: [
      ...mindWorkshopData.challenges,
    ].reverse(),
  };
}


/**
 * Creates an independent copy of the workshop dataset.
 *
 * Both arrays and their individual records are copied.
 */
function createWorkshopValidationData(): MindWorkshopData {
  return {
    categories: mindWorkshopData.categories.map(
      (category) => ({
        ...category,
      }),
    ),

    challenges: mindWorkshopData.challenges.map(
      (challenge) => ({
        ...challenge,
      }),
    ),
  };
}


/**
 * Creates a fixture with one modified category.
 */
function createCategoryValidationData(
  categoryId: string,
  changes: Partial<ChallengeCategory>,
): MindWorkshopData {
  const data = createWorkshopValidationData();

  return {
    ...data,

    categories: data.categories.map(
      (category) =>
        category.id === categoryId
          ? {
              ...category,
              ...changes,
            }
          : category,
    ),
  };
}


/**
 * Creates a fixture with one modified challenge.
 */
function createChallengeValidationData(
  challengeId: string,
  changes: Partial<Challenge>,
): MindWorkshopData {
  const data = createWorkshopValidationData();

  return {
    ...data,

    challenges: data.challenges.map(
      (challenge) =>
        challenge.id === challengeId
          ? {
              ...challenge,
              ...changes,
            }
          : challenge,
    ),
  };
}


/**
 * Confirms that validation fails for the expected reason.
 */
function assertWorkshopValidationError(
  data: MindWorkshopData,
  expectedError: string,
): void {
  const result = validateMindWorkshopData(data);

  assert.equal(result.isValid, false);

  assert.ok(
    result.errors.some(
      (error) => error.includes(expectedError),
    ),
    `Expected validation error: ${expectedError}\n` +
      `Actual errors: ${result.errors.join("; ")}`,
  );
}


// --------------------------------------------------
// Dataset verification
// --------------------------------------------------

test("01 - Workshop dataset contains exactly 18 records", () => {
  assert.equal(
    mindWorkshopData.categories.length,
    6,
  );

  assert.equal(
    mindWorkshopData.challenges.length,
    12,
  );

  assert.equal(
    mindWorkshopData.categories.length +
      mindWorkshopData.challenges.length,
    18,
  );
});


test("02 - Existing category identities and order are preserved", () => {
  const actualCategories =
    mindWorkshopData.categories.map(
      (category) => ({
        id: category.id,
        slug: category.slug,
        title: category.title,
        icon: category.icon,
        order: category.order,
      }),
    );

  assert.deepEqual(actualCategories, [
    {
      id: "demo-mind-category-01",
      slug: "mantik-bulmacalari",
      title: "Mantık Bulmacaları",
      icon: "puzzle",
      order: 1,
    },
    {
      id: "demo-mind-category-02",
      slug: "sayi-oyunlari",
      title: "Sayı Oyunları",
      icon: "numbers",
      order: 2,
    },
    {
      id: "demo-mind-category-03",
      slug: "gorsel-dusunme",
      title: "Görsel Düşünme",
      icon: "eye",
      order: 3,
    },
    {
      id: "demo-mind-category-04",
      slug: "oruntu-avi",
      title: "Örüntü Avı",
      icon: "pattern",
      order: 4,
    },
    {
      id: "demo-mind-category-05",
      slug: "strateji-oyunlari",
      title: "Strateji Oyunları",
      icon: "strategy",
      order: 5,
    },
    {
      id: "demo-mind-category-06",
      slug: "zihinsel-meydan-okuma",
      title: "Zihinsel Meydan Okuma",
      icon: "brain",
      order: 6,
    },
  ]);
});


test("03 - Every category contains exactly two challenges", () => {
  for (const category of mindWorkshopData.categories) {
    const challenges =
      mindWorkshopData.challenges.filter(
        (challenge) =>
          challenge.categoryId === category.id,
      );

    assert.equal(
      challenges.length,
      2,
      `Unexpected challenge count: ${category.id}`,
    );

    assert.deepEqual(
      challenges.map(
        (challenge) => challenge.order,
      ),
      [1, 2],
    );
  }
});


test("04 - All workshop records are synthetic drafts", () => {
  const entities = [
    ...mindWorkshopData.categories,
    ...mindWorkshopData.challenges,
  ];

  for (const entity of entities) {
    assert.equal(
      entity.isDemo,
      true,
      `Unexpected demonstration flag: ${entity.id}`,
    );

    assert.equal(
      entity.status,
      "draft",
      `Unexpected editorial status: ${entity.id}`,
    );
  }
});


test("05 - Challenge hint distribution is preserved", () => {
  const withHints =
    mindWorkshopData.challenges.filter(
      (challenge) => challenge.hint !== null,
    );

  const withoutHints =
    mindWorkshopData.challenges.filter(
      (challenge) => challenge.hint === null,
    );

  assert.equal(withHints.length, 7);
  assert.equal(withoutHints.length, 5);

  for (const challenge of withHints) {
    assert.ok(
      challenge.hint !== null &&
        challenge.hint.trim().length > 0,
      `Invalid hint: ${challenge.id}`,
    );
  }
});


test("06 - Every challenge contains a prompt and solution", () => {
  for (const challenge of mindWorkshopData.challenges) {
    assert.ok(
      challenge.prompt.trim().length > 0,
      `Missing prompt: ${challenge.id}`,
    );

    assert.ok(
      challenge.solution.trim().length > 0,
      `Missing solution: ${challenge.id}`,
    );
  }
});


// --------------------------------------------------
// Structural query verification
// --------------------------------------------------

test("07 - Category queries respect configured ordering", () => {
  const data = createUnorderedWorkshopData();

  const categories =
    getMindWorkshopCategories(data);

  assert.equal(categories.length, 6);

  assert.deepEqual(
    categories.map(
      (category) => category.order,
    ),
    [1, 2, 3, 4, 5, 6],
  );

  assert.deepEqual(
    categories.map(
      (category) => category.id,
    ),
    mindWorkshopData.categories.map(
      (category) => category.id,
    ),
  );
});


test("08 - Category lookup by ID returns the correct record", () => {
  const category = getMindWorkshopCategoryById(
    "demo-mind-category-02",
  );

  assert.ok(category);

  assert.equal(
    category.slug,
    "sayi-oyunlari",
  );

  assert.equal(
    category.title,
    "Sayı Oyunları",
  );
});


test("09 - Category lookup by slug returns the correct record", () => {
  const category = getMindWorkshopCategoryBySlug(
    "gorsel-dusunme",
  );

  assert.ok(category);

  assert.equal(
    category.id,
    "demo-mind-category-03",
  );

  assert.equal(
    category.title,
    "Görsel Düşünme",
  );
});


test("10 - Challenge queries respect parent relationships and ordering", () => {
  const data = createUnorderedWorkshopData();

  const challenges = getMindWorkshopChallenges(
    "demo-mind-category-02",
    data,
  );

  assert.equal(challenges.length, 2);

  assert.deepEqual(
    challenges.map(
      (challenge) => challenge.order,
    ),
    [1, 2],
  );

  assert.deepEqual(
    challenges.map(
      (challenge) => challenge.id,
    ),
    [
      "demo-mind-challenge-03",
      "demo-mind-challenge-04",
    ],
  );

  assert.ok(
    challenges.every(
      (challenge) =>
        challenge.categoryId ===
        "demo-mind-category-02",
    ),
  );
});


test("11 - Challenge lookup by ID returns the correct record", () => {
  const challenge = getMindWorkshopChallengeById(
    "demo-mind-challenge-03",
  );

  assert.ok(challenge);

  assert.equal(
    challenge.slug,
    "hedef-sayi",
  );

  assert.equal(
    challenge.categoryId,
    "demo-mind-category-02",
  );

  assert.equal(
    challenge.title,
    "4 Sayı, 4 İşlem, 1 Hedef",
  );
});


test("12 - Challenge lookup by slug is category-scoped", () => {
  const validChallenge =
    getMindWorkshopChallengeBySlug(
      "demo-mind-category-02",
      "hedef-sayi",
    );

  assert.ok(validChallenge);

  assert.equal(
    validChallenge.id,
    "demo-mind-challenge-03",
  );

  const unrelatedChallenge =
    getMindWorkshopChallengeBySlug(
      "demo-mind-category-01",
      "hedef-sayi",
    );

  assert.equal(
    unrelatedChallenge,
    undefined,
  );
});


test("13 - Missing records return safe empty results", () => {
  assert.equal(
    getMindWorkshopCategoryById(
      "unknown-category-id",
    ),
    undefined,
  );

  assert.equal(
    getMindWorkshopCategoryBySlug(
      "unknown-category",
    ),
    undefined,
  );

  assert.deepEqual(
    getMindWorkshopChallenges(
      "unknown-category-id",
    ),
    [],
  );

  assert.equal(
    getMindWorkshopChallengeById(
      "unknown-challenge-id",
    ),
    undefined,
  );

  assert.equal(
    getMindWorkshopChallengeBySlug(
      "demo-mind-category-01",
      "unknown-challenge",
    ),
    undefined,
  );

  assert.equal(
    getMindWorkshopChallengeBySlug(
      "unknown-category-id",
      "hedef-sayi",
    ),
    undefined,
  );

  const emptyData: MindWorkshopData = {
    categories: [],
    challenges: [],
  };

  assert.deepEqual(
    getMindWorkshopCategories(emptyData),
    [],
  );

  assert.deepEqual(
    getMindWorkshopChallenges(
      "demo-mind-category-01",
      emptyData,
    ),
    [],
  );
});


test("14 - Category route resolution works", () => {
  const route =
    resolveMindWorkshopCategoryRoute(
      "oruntu-avi",
    );

  assert.ok(route);

  assert.equal(
    route.category.id,
    "demo-mind-category-04",
  );

  assert.equal(
    route.category.title,
    "Örüntü Avı",
  );

  assert.equal(
    resolveMindWorkshopCategoryRoute(
      "unknown-category",
    ),
    undefined,
  );
});


test("15 - Challenge route resolution respects parent relationships", () => {
  const route =
    resolveMindWorkshopChallengeRoute(
      "sayi-oyunlari",
      "hedef-sayi",
    );

  assert.ok(route);

  assert.equal(
    route.category.id,
    "demo-mind-category-02",
  );

  assert.equal(
    route.challenge.id,
    "demo-mind-challenge-03",
  );

  assert.equal(
    route.challenge.categoryId,
    route.category.id,
  );

  assert.equal(
    resolveMindWorkshopChallengeRoute(
      "mantik-bulmacalari",
      "hedef-sayi",
    ),
    undefined,
  );

  assert.equal(
    resolveMindWorkshopChallengeRoute(
      "sayi-oyunlari",
      "unknown-challenge",
    ),
    undefined,
  );

  assert.equal(
    resolveMindWorkshopChallengeRoute(
      "unknown-category",
      "hedef-sayi",
    ),
    undefined,
  );
});


test("16 - Query sorting does not mutate source arrays", () => {
  const data = createUnorderedWorkshopData();

  const originalSnapshot =
    JSON.stringify(data);

  const permanentSnapshot =
    JSON.stringify(mindWorkshopData);

  const categories =
    getMindWorkshopCategories(data);

  assert.notStrictEqual(
    categories,
    data.categories,
  );

  assert.deepEqual(
    categories.map(
      (category) => category.order,
    ),
    [1, 2, 3, 4, 5, 6],
  );

  const challenges =
    getMindWorkshopChallenges(
      "demo-mind-category-02",
      data,
    );

  assert.deepEqual(
    challenges.map(
      (challenge) => challenge.order,
    ),
    [1, 2],
  );

  assert.equal(
    JSON.stringify(data),
    originalSnapshot,
  );

  getMindWorkshopCategories();

  getMindWorkshopChallenges(
    "demo-mind-category-02",
  );

  assert.equal(
    JSON.stringify(mindWorkshopData),
    permanentSnapshot,
  );
});


// --------------------------------------------------
// Data integrity validation
// --------------------------------------------------

test("17 - Complete workshop dataset passes validation", () => {
  const result = validateMindWorkshopData(
    mindWorkshopData,
  );

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, []);
});


test("18 - Empty datasets and empty categories are permitted", () => {
  const emptyData: MindWorkshopData = {
    categories: [],
    challenges: [],
  };

  const emptyResult =
    validateMindWorkshopData(emptyData);

  assert.equal(emptyResult.isValid, true);
  assert.deepEqual(emptyResult.errors, []);

  const categoriesOnlyData: MindWorkshopData = {
    categories: mindWorkshopData.categories,
    challenges: [],
  };

  const categoriesOnlyResult =
    validateMindWorkshopData(categoriesOnlyData);

  assert.equal(
    categoriesOnlyResult.isValid,
    true,
  );

  assert.deepEqual(
    categoriesOnlyResult.errors,
    [],
  );
});


test("19 - Empty and whitespace-only identifiers are rejected", () => {
  for (const id of ["", "   "]) {
    const categoryData =
      createCategoryValidationData(
        "demo-mind-category-01",
        { id },
      );

    assertWorkshopValidationError(
      categoryData,
      "Invalid ID (category:",
    );

    const challengeData =
      createChallengeValidationData(
        "demo-mind-challenge-01",
        { id },
      );

    assertWorkshopValidationError(
      challengeData,
      "Invalid ID (challenge:",
    );
  }
});


test("20 - Duplicate category identifiers are rejected", () => {
  const data = createCategoryValidationData(
    "demo-mind-category-02",
    {
      id: "demo-mind-category-01",
    },
  );

  assertWorkshopValidationError(
    data,
    "Duplicate ID (category:",
  );
});


test("21 - Duplicate challenge identifiers are rejected", () => {
  const data = createChallengeValidationData(
    "demo-mind-challenge-02",
    {
      id: "demo-mind-challenge-01",
    },
  );

  assertWorkshopValidationError(
    data,
    "Duplicate ID (challenge:",
  );
});


test("22 - Identifiers shared across entity types are rejected", () => {
  const data = createChallengeValidationData(
    "demo-mind-challenge-01",
    {
      id: "demo-mind-category-01",
    },
  );

  assertWorkshopValidationError(
    data,
    "Duplicate ID (challenge:",
  );
});


test("23 - Invalid category and challenge slugs are rejected", () => {
  const invalidSlugs = [
    "",
    "   ",
    "Sayi-Oyunlari",
    "sayı-oyunları",
    "sayi oyunlari",
    "sayi_oyunlari",
    "-sayi-oyunlari",
    "sayi-oyunlari-",
    "sayi--oyunlari",
    "sayi/oyunlari",
    "sayi?oyunlari",
  ];

  for (const slug of invalidSlugs) {
    const categoryData =
      createCategoryValidationData(
        "demo-mind-category-01",
        { slug },
      );

    assertWorkshopValidationError(
      categoryData,
      "Invalid slug (category:",
    );

    const challengeData =
      createChallengeValidationData(
        "demo-mind-challenge-01",
        { slug },
      );

    assertWorkshopValidationError(
      challengeData,
      "Invalid slug (challenge:",
    );
  }
});


test("24 - Duplicate category slugs are rejected", () => {
  const data = createCategoryValidationData(
    "demo-mind-category-02",
    {
      slug: "mantik-bulmacalari",
    },
  );

  assertWorkshopValidationError(
    data,
    "Duplicate category slug: mantik-bulmacalari",
  );
});


test("25 - Duplicate challenge slugs within a category are rejected", () => {
  const data = createChallengeValidationData(
    "demo-mind-challenge-02",
    {
      slug: "gizemli-kutular",
    },
  );

  assertWorkshopValidationError(
    data,
    "Duplicate challenge slug in category:",
  );
});


test("26 - Identical challenge slugs across different categories are permitted", () => {
  const data = createChallengeValidationData(
    "demo-mind-challenge-03",
    {
      slug: "gizemli-kutular",
    },
  );

  const result = validateMindWorkshopData(data);

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, []);
});


test("27 - Empty titles and descriptions are rejected", () => {
  for (const value of ["", "   "]) {
    const categoryTitleData =
      createCategoryValidationData(
        "demo-mind-category-01",
        { title: value },
      );

    assertWorkshopValidationError(
      categoryTitleData,
      "Missing title (category:",
    );

    const categoryDescriptionData =
      createCategoryValidationData(
        "demo-mind-category-01",
        { description: value },
      );

    assertWorkshopValidationError(
      categoryDescriptionData,
      "Missing description (category:",
    );

    const challengeTitleData =
      createChallengeValidationData(
        "demo-mind-challenge-01",
        { title: value },
      );

    assertWorkshopValidationError(
      challengeTitleData,
      "Missing title (challenge:",
    );

    const challengeDescriptionData =
      createChallengeValidationData(
        "demo-mind-challenge-01",
        { description: value },
      );

    assertWorkshopValidationError(
      challengeDescriptionData,
      "Missing description (challenge:",
    );
  }
});


test("28 - Invalid ordering values are rejected", () => {
  const invalidOrders = [
    0,
    -1,
    1.5,
    Number.NaN,
    Number.POSITIVE_INFINITY,
  ];

  for (const order of invalidOrders) {
    const categoryData =
      createCategoryValidationData(
        "demo-mind-category-01",
        { order },
      );

    assertWorkshopValidationError(
      categoryData,
      "Invalid order (category:",
    );

    const challengeData =
      createChallengeValidationData(
        "demo-mind-challenge-01",
        { order },
      );

    assertWorkshopValidationError(
      challengeData,
      "Invalid order (challenge:",
    );
  }
});


test("29 - Duplicate category ordering is rejected", () => {
  const data = createCategoryValidationData(
    "demo-mind-category-02",
    {
      order: 1,
    },
  );

  assertWorkshopValidationError(
    data,
    "Duplicate category order: 1",
  );
});


test("30 - Duplicate challenge ordering within a category is rejected", () => {
  const data = createChallengeValidationData(
    "demo-mind-challenge-02",
    {
      order: 1,
    },
  );

  assertWorkshopValidationError(
    data,
    "Duplicate challenge order in category:",
  );
});


test("31 - Missing parent categories are rejected", () => {
  const data = createChallengeValidationData(
    "demo-mind-challenge-01",
    {
      categoryId: "unknown-category-id",
    },
  );

  assertWorkshopValidationError(
    data,
    "Missing parent category:",
  );

  const emptyParentData =
    createChallengeValidationData(
      "demo-mind-challenge-01",
      {
        categoryId: "",
      },
    );

  assertWorkshopValidationError(
    emptyParentData,
    "Missing parent category:",
  );
});


test("32 - Unsupported icons, editorial statuses and demo flags are rejected", () => {
  const invalidIconData =
    createCategoryValidationData(
      "demo-mind-category-01",
      {
        icon:
          "unsupported-icon" as ChallengeCategory["icon"],
      },
    );

  assertWorkshopValidationError(
    invalidIconData,
    "Invalid category icon:",
  );

  const invalidCategoryStatusData =
    createCategoryValidationData(
      "demo-mind-category-01",
      {
        status:
          "unknown" as ChallengeCategory["status"],
      },
    );

  assertWorkshopValidationError(
    invalidCategoryStatusData,
    "Invalid editorial status (category:",
  );

  const invalidChallengeStatusData =
    createChallengeValidationData(
      "demo-mind-challenge-01",
      {
        status:
          "unknown" as Challenge["status"],
      },
    );

  assertWorkshopValidationError(
    invalidChallengeStatusData,
    "Invalid editorial status (challenge:",
  );

  const invalidCategoryFlagData =
    createCategoryValidationData(
      "demo-mind-category-01",
      {
        isDemo:
          "true" as unknown as boolean,
      },
    );

  assertWorkshopValidationError(
    invalidCategoryFlagData,
    "Invalid demonstration flag (category:",
  );

  const invalidChallengeFlagData =
    createChallengeValidationData(
      "demo-mind-challenge-01",
      {
        isDemo:
          1 as unknown as boolean,
      },
    );

  assertWorkshopValidationError(
    invalidChallengeFlagData,
    "Invalid demonstration flag (challenge:",
  );
});


test("33 - Missing challenge prompts and solutions are rejected", () => {
  for (const value of ["", "   "]) {
    const promptData =
      createChallengeValidationData(
        "demo-mind-challenge-01",
        {
          prompt: value,
        },
      );

    assertWorkshopValidationError(
      promptData,
      "Missing challenge prompt:",
    );

    const solutionData =
      createChallengeValidationData(
        "demo-mind-challenge-01",
        {
          solution: value,
        },
      );

    assertWorkshopValidationError(
      solutionData,
      "Missing challenge solution:",
    );
  }
});


test("34 - Optional hint validation works", () => {
  const nullHintData =
    createChallengeValidationData(
      "demo-mind-challenge-01",
      {
        hint: null,
      },
    );

  assert.equal(
    validateMindWorkshopData(
      nullHintData,
    ).isValid,
    true,
  );

  const validHintData =
    createChallengeValidationData(
      "demo-mind-challenge-02",
      {
        hint: "İpuçlarını dikkatlice incele.",
      },
    );

  assert.equal(
    validateMindWorkshopData(
      validHintData,
    ).isValid,
    true,
  );

  const invalidHints = [
    "",
    "   ",
    undefined as unknown as string,
    123 as unknown as string,
  ];

  for (const hint of invalidHints) {
    const invalidHintData =
      createChallengeValidationData(
        "demo-mind-challenge-01",
        { hint },
      );

    assertWorkshopValidationError(
      invalidHintData,
      "Invalid challenge hint:",
    );
  }
});


test("35 - Synthetic publication and demonstration mismatches are rejected", () => {
  const publishedCategoryData =
    createCategoryValidationData(
      "demo-mind-category-01",
      {
        status: "published",
      },
    );

  assertWorkshopValidationError(
    publishedCategoryData,
    "Synthetic entity cannot be published (category:",
  );

  const publishedChallengeData =
    createChallengeValidationData(
      "demo-mind-challenge-01",
      {
        status: "published",
      },
    );

  assertWorkshopValidationError(
    publishedChallengeData,
    "Synthetic entity cannot be published (challenge:",
  );

  const mismatchedCategoryData =
    createCategoryValidationData(
      "demo-mind-category-01",
      {
        isDemo: false,
      },
    );

  assertWorkshopValidationError(
    mismatchedCategoryData,
    "Demonstration flag mismatch:",
  );

  const mismatchedChallengeData =
    createChallengeValidationData(
      "demo-mind-challenge-01",
      {
        isDemo: false,
      },
    );

  assertWorkshopValidationError(
    mismatchedChallengeData,
    "Demonstration flag mismatch:",
  );

  for (const status of [
    "draft",
    "reviewed",
    "archived",
  ] as const) {
    const categoryData =
      createCategoryValidationData(
        "demo-mind-category-01",
        { status },
      );

    assert.equal(
      validateMindWorkshopData(
        categoryData,
      ).isValid,
      true,
    );

    const challengeData =
      createChallengeValidationData(
        "demo-mind-challenge-01",
        { status },
      );

    assert.equal(
      validateMindWorkshopData(
        challengeData,
      ).isValid,
      true,
    );
  }

  const nonDemoData: MindWorkshopData = {
    categories: mindWorkshopData.categories.map(
      (category) => ({
        ...category,
        isDemo: false,
        status: "published",
      }),
    ),

    challenges: mindWorkshopData.challenges.map(
      (challenge) => ({
        ...challenge,
        isDemo: false,
        status: "published",
      }),
    ),
  };

  assert.equal(
    validateMindWorkshopData(
      nonDemoData,
    ).isValid,
    true,
  );
});


test("36 - Validation collects multiple errors without modifying data", () => {
  const permanentSnapshot =
    JSON.stringify(mindWorkshopData);

  const data = createChallengeValidationData(
    "demo-mind-challenge-01",
    {
      title: "",
      prompt: "   ",
      solution: "",
      order: 0,
      hint: "",
    },
  );

  const fixtureSnapshot =
    JSON.stringify(data);

  const result = validateMindWorkshopData(data);

  assert.equal(result.isValid, false);

  const expectedErrors = [
    "Missing title (challenge:",
    "Missing challenge prompt:",
    "Missing challenge solution:",
    "Invalid order (challenge:",
    "Invalid challenge hint:",
  ];

  for (const expectedError of expectedErrors) {
    assert.ok(
      result.errors.some(
        (error) => error.includes(expectedError),
      ),
      `Expected validation error: ${expectedError}`,
    );
  }

  assert.ok(
    result.errors.length >= expectedErrors.length,
  );

  assert.equal(
    JSON.stringify(data),
    fixtureSnapshot,
  );

  const originalResult =
    validateMindWorkshopData(mindWorkshopData);

  assert.equal(originalResult.isValid, true);
  assert.deepEqual(originalResult.errors, []);

  assert.equal(
    JSON.stringify(mindWorkshopData),
    permanentSnapshot,
  );
});


// --------------------------------------------------
// Demonstration visibility
// --------------------------------------------------

test("37 - All six approved categories are visible", () => {
  const categories =
    getDemoMindWorkshopCategories();

  assert.equal(categories.length, 6);

  for (const category of mindWorkshopData.categories) {
    assert.equal(
      isDemoCategoryVisible(category),
      true,
      `Category is not visible: ${category.id}`,
    );
  }

  assert.deepEqual(
    categories.map((category) => category.id),
    mindWorkshopData.categories.map(
      (category) => category.id,
    ),
  );
});


test("38 - All twelve approved challenges are visible", () => {
  const challenges =
    getDemoMindWorkshopCategories().flatMap(
      (category) =>
        getDemoMindWorkshopChallenges(
          category.id,
        ),
    );

  assert.equal(challenges.length, 12);

  for (const challenge of mindWorkshopData.challenges) {
    assert.equal(
      isDemoChallengeVisible(challenge),
      true,
      `Challenge is not visible: ${challenge.id}`,
    );
  }

  assert.deepEqual(
    challenges.map((challenge) => challenge.id),
    mindWorkshopData.challenges.map(
      (challenge) => challenge.id,
    ),
  );
});


test("39 - Non-allowlisted categories are excluded", () => {
  const data = createWorkshopValidationData();

  const category: ChallengeCategory = {
    ...mindWorkshopData.categories[0],
    id: "demo-mind-category-99",
    slug: "unapproved-category",
    order: 7,
  };

  const fixture: MindWorkshopData = {
    ...data,
    categories: [
      ...data.categories,
      category,
    ],
  };

  assert.equal(
    validateMindWorkshopData(fixture).isValid,
    true,
  );

  assert.equal(
    isDemoCategoryVisible(category),
    false,
  );

  assert.equal(
    getDemoMindWorkshopCategories(fixture).length,
    6,
  );

  assert.equal(
    resolveDemoMindWorkshopCategoryRoute(
      category.slug,
      fixture,
    ),
    undefined,
  );
});


test("40 - Non-allowlisted challenges are excluded", () => {
  const data = createWorkshopValidationData();

  const challenge: Challenge = {
    ...mindWorkshopData.challenges[0],
    id: "demo-mind-challenge-99",
    slug: "unapproved-challenge",
    order: 3,
  };

  const fixture: MindWorkshopData = {
    ...data,
    challenges: [
      ...data.challenges,
      challenge,
    ],
  };

  assert.equal(
    validateMindWorkshopData(fixture).isValid,
    true,
  );

  assert.equal(
    isDemoChallengeVisible(
      challenge,
      fixture,
    ),
    false,
  );

  assert.equal(
    getDemoMindWorkshopChallenges(
      challenge.categoryId,
      fixture,
    ).length,
    2,
  );

  assert.equal(
    resolveDemoMindWorkshopChallengeRoute(
      "mantik-bulmacalari",
      challenge.slug,
      fixture,
    ),
    undefined,
  );
});


test("41 - Non-synthetic categories are excluded", () => {
  const data = createCategoryValidationData(
    "demo-mind-category-01",
    {
      isDemo: false,
    },
  );

  const category = getMindWorkshopCategoryById(
    "demo-mind-category-01",
    data,
  );

  assert.ok(category);

  assert.equal(
    isDemoCategoryVisible(category),
    false,
  );

  assert.equal(
    getDemoMindWorkshopCategories(data).length,
    5,
  );
});


test("42 - Non-synthetic challenges are excluded", () => {
  const data = createChallengeValidationData(
    "demo-mind-challenge-01",
    {
      isDemo: false,
    },
  );

  const challenge = getMindWorkshopChallengeById(
    "demo-mind-challenge-01",
    data,
  );

  assert.ok(challenge);

  assert.equal(
    isDemoChallengeVisible(challenge, data),
    false,
  );

  assert.deepEqual(
    getDemoMindWorkshopChallenges(
      "demo-mind-category-01",
      data,
    ).map((item) => item.id),
    ["demo-mind-challenge-02"],
  );
});


test("43 - Non-draft categories are excluded", () => {
  for (const status of [
    "reviewed",
    "published",
    "archived",
  ] as const) {
    const data = createCategoryValidationData(
      "demo-mind-category-01",
      { status },
    );

    const category = getMindWorkshopCategoryById(
      "demo-mind-category-01",
      data,
    );

    assert.ok(category);

    assert.equal(
      isDemoCategoryVisible(category),
      false,
      `Unexpected visibility for status: ${status}`,
    );

    assert.equal(
      getDemoMindWorkshopCategories(data).length,
      5,
    );
  }
});


test("44 - Non-draft challenges are excluded", () => {
  for (const status of [
    "reviewed",
    "published",
    "archived",
  ] as const) {
    const data = createChallengeValidationData(
      "demo-mind-challenge-01",
      { status },
    );

    const challenge = getMindWorkshopChallengeById(
      "demo-mind-challenge-01",
      data,
    );

    assert.ok(challenge);

    assert.equal(
      isDemoChallengeVisible(challenge, data),
      false,
      `Unexpected visibility for status: ${status}`,
    );

    assert.equal(
      getDemoMindWorkshopChallenges(
        "demo-mind-category-01",
        data,
      ).length,
      1,
    );
  }
});


test("45 - Challenges under non-allowlisted categories are excluded", () => {
  const data = createWorkshopValidationData();

  const category: ChallengeCategory = {
    ...mindWorkshopData.categories[0],
    id: "demo-mind-category-99",
    slug: "unapproved-category",
    order: 7,
  };

  const fixture: MindWorkshopData = {
    categories: [
      ...data.categories,
      category,
    ],

    challenges: data.challenges.map(
      (challenge) =>
        challenge.id === "demo-mind-challenge-01"
          ? {
              ...challenge,
              categoryId: category.id,
            }
          : challenge,
    ),
  };

  assert.equal(
    validateMindWorkshopData(fixture).isValid,
    true,
  );

  const challenge = getMindWorkshopChallengeById(
    "demo-mind-challenge-01",
    fixture,
  );

  assert.ok(challenge);

  assert.equal(
    isDemoChallengeVisible(
      challenge,
      fixture,
    ),
    false,
  );

  assert.deepEqual(
    getDemoMindWorkshopChallenges(
      category.id,
      fixture,
    ),
    [],
  );
});


test("46 - Challenges under non-synthetic categories are excluded", () => {
  const data = createCategoryValidationData(
    "demo-mind-category-01",
    {
      isDemo: false,
    },
  );

  const challenges = getMindWorkshopChallenges(
    "demo-mind-category-01",
    data,
  );

  assert.equal(challenges.length, 2);

  for (const challenge of challenges) {
    assert.equal(challenge.isDemo, true);

    assert.equal(
      isDemoChallengeVisible(challenge, data),
      false,
    );
  }

  assert.deepEqual(
    getDemoMindWorkshopChallenges(
      "demo-mind-category-01",
      data,
    ),
    [],
  );
});


test("47 - Challenges under non-draft categories are excluded", () => {
  for (const status of [
    "reviewed",
    "published",
    "archived",
  ] as const) {
    const data = createCategoryValidationData(
      "demo-mind-category-01",
      { status },
    );

    const challenges = getMindWorkshopChallenges(
      "demo-mind-category-01",
      data,
    );

    assert.equal(challenges.length, 2);

    for (const challenge of challenges) {
      assert.equal(challenge.status, "draft");

      assert.equal(
        isDemoChallengeVisible(challenge, data),
        false,
      );
    }

    assert.deepEqual(
      getDemoMindWorkshopChallenges(
        "demo-mind-category-01",
        data,
      ),
      [],
    );
  }
});


test("48 - Orphan challenges are excluded", () => {
  const data = createChallengeValidationData(
    "demo-mind-challenge-01",
    {
      categoryId: "unknown-category-id",
    },
  );

  const challenge = getMindWorkshopChallengeById(
    "demo-mind-challenge-01",
    data,
  );

  assert.ok(challenge);

  assert.equal(
    isDemoChallengeVisible(challenge, data),
    false,
  );

  assert.deepEqual(
    getDemoMindWorkshopChallenges(
      "unknown-category-id",
      data,
    ),
    [],
  );

  assert.equal(
    getDemoMindWorkshopChallengeRouteParams(
      data,
    ).length,
    11,
  );
});


test("49 - Visible category queries preserve ordering", () => {
  const data = createUnorderedWorkshopData();

  const categories =
    getDemoMindWorkshopCategories(data);

  assert.equal(categories.length, 6);

  assert.deepEqual(
    categories.map(
      (category) => category.order,
    ),
    [1, 2, 3, 4, 5, 6],
  );
});


test("50 - Visible challenge queries preserve ordering and scope", () => {
  const data = createUnorderedWorkshopData();

  for (const category of mindWorkshopData.categories) {
    const challenges =
      getDemoMindWorkshopChallenges(
        category.id,
        data,
      );

    assert.equal(challenges.length, 2);

    assert.deepEqual(
      challenges.map(
        (challenge) => challenge.order,
      ),
      [1, 2],
    );

    assert.ok(
      challenges.every(
        (challenge) =>
          challenge.categoryId === category.id,
      ),
    );
  }

  assert.deepEqual(
    getDemoMindWorkshopChallenges(
      "unknown-category-id",
      data,
    ),
    [],
  );
});


// --------------------------------------------------
// Demonstration route resolution
// --------------------------------------------------

test("51 - Category route resolution succeeds", () => {
  for (const category of mindWorkshopData.categories) {
    const route =
      resolveDemoMindWorkshopCategoryRoute(
        category.slug,
      );

    assert.ok(route);

    assert.equal(
      route.category.id,
      category.id,
    );

    assert.equal(
      route.category.slug,
      category.slug,
    );

    assert.equal(
      isDemoCategoryVisible(route.category),
      true,
    );
  }
});


test("52 - Unknown and ineligible category routes are rejected", () => {
  assert.equal(
    resolveDemoMindWorkshopCategoryRoute(
      "unknown-category",
    ),
    undefined,
  );

  assert.equal(
    resolveDemoMindWorkshopCategoryRoute(""),
    undefined,
  );

  const changes: Partial<ChallengeCategory>[] = [
    { isDemo: false },
    { status: "reviewed" },
    { status: "published" },
    { status: "archived" },
    { id: "unapproved-category-id" },
  ];

  for (const change of changes) {
    const data = createCategoryValidationData(
      "demo-mind-category-01",
      change,
    );

    assert.equal(
      resolveDemoMindWorkshopCategoryRoute(
        "mantik-bulmacalari",
        data,
      ),
      undefined,
    );
  }
});


test("53 - Challenge route resolution succeeds", () => {
  for (const challenge of mindWorkshopData.challenges) {
    const category = getMindWorkshopCategoryById(
      challenge.categoryId,
    );

    assert.ok(category);

    const route =
      resolveDemoMindWorkshopChallengeRoute(
        category.slug,
        challenge.slug,
      );

    assert.ok(route);

    assert.equal(
      route.category.id,
      category.id,
    );

    assert.equal(
      route.challenge.id,
      challenge.id,
    );

    assert.equal(
      route.challenge.categoryId,
      route.category.id,
    );

    assert.equal(
      isDemoChallengeVisible(route.challenge),
      true,
    );
  }
});


test("54 - Unknown challenge routes are rejected", () => {
  assert.equal(
    resolveDemoMindWorkshopChallengeRoute(
      "sayi-oyunlari",
      "unknown-challenge",
    ),
    undefined,
  );

  assert.equal(
    resolveDemoMindWorkshopChallengeRoute(
      "unknown-category",
      "hedef-sayi",
    ),
    undefined,
  );

  assert.equal(
    resolveDemoMindWorkshopChallengeRoute(
      "sayi-oyunlari",
      "",
    ),
    undefined,
  );

  assert.equal(
    resolveDemoMindWorkshopChallengeRoute(
      "",
      "",
    ),
    undefined,
  );
});


test("55 - Cross-category challenge routes are rejected", () => {
  for (const challenge of mindWorkshopData.challenges) {
    for (const category of mindWorkshopData.categories) {
      if (category.id === challenge.categoryId) {
        continue;
      }

      assert.equal(
        resolveDemoMindWorkshopChallengeRoute(
          category.slug,
          challenge.slug,
        ),
        undefined,
        `Unexpected cross-category route: ` +
          `${category.slug}/${challenge.slug}`,
      );
    }
  }
});


test("56 - Ineligible challenge routes are rejected", () => {
  const challengeChanges: Partial<Challenge>[] = [
    { isDemo: false },
    { status: "reviewed" },
    { status: "published" },
    { status: "archived" },
    { id: "unapproved-challenge-id" },
    { categoryId: "unknown-category-id" },
  ];

  for (const changes of challengeChanges) {
    const data = createChallengeValidationData(
      "demo-mind-challenge-01",
      changes,
    );

    assert.equal(
      resolveDemoMindWorkshopChallengeRoute(
        "mantik-bulmacalari",
        "gizemli-kutular",
        data,
      ),
      undefined,
    );
  }

  const categoryChanges: Partial<ChallengeCategory>[] = [
    { isDemo: false },
    { status: "reviewed" },
    { status: "published" },
    { status: "archived" },
    { id: "unapproved-category-id" },
  ];

  for (const changes of categoryChanges) {
    const data = createCategoryValidationData(
      "demo-mind-category-01",
      changes,
    );

    assert.equal(
      resolveDemoMindWorkshopChallengeRoute(
        "mantik-bulmacalari",
        "gizemli-kutular",
        data,
      ),
      undefined,
    );
  }
});


// --------------------------------------------------
// Static route parameter verification
// --------------------------------------------------

test("57 - Exactly six ordered category route parameters are generated", () => {
  const data = createUnorderedWorkshopData();

  const params =
    getDemoMindWorkshopCategoryRouteParams(data);

  assert.equal(params.length, 6);

  assert.deepEqual(params, [
    { categorySlug: "mantik-bulmacalari" },
    { categorySlug: "sayi-oyunlari" },
    { categorySlug: "gorsel-dusunme" },
    { categorySlug: "oruntu-avi" },
    { categorySlug: "strateji-oyunlari" },
    { categorySlug: "zihinsel-meydan-okuma" },
  ]);
});


test("58 - Exactly twelve ordered challenge route parameters are generated", () => {
  const data = createUnorderedWorkshopData();

  const params =
    getDemoMindWorkshopChallengeRouteParams(data);

  assert.equal(params.length, 12);

  assert.deepEqual(params, [
    {
      categorySlug: "mantik-bulmacalari",
      challengeSlug: "gizemli-kutular",
    },
    {
      categorySlug: "mantik-bulmacalari",
      challengeSlug: "kim-nerede-oturuyor",
    },
    {
      categorySlug: "sayi-oyunlari",
      challengeSlug: "hedef-sayi",
    },
    {
      categorySlug: "sayi-oyunlari",
      challengeSlug: "kayip-sayi",
    },
    {
      categorySlug: "gorsel-dusunme",
      challengeSlug: "kac-kare-var",
    },
    {
      categorySlug: "gorsel-dusunme",
      challengeSlug: "eksik-sekli-bul",
    },
    {
      categorySlug: "oruntu-avi",
      challengeSlug: "gizli-kural",
    },
    {
      categorySlug: "oruntu-avi",
      challengeSlug: "sekillerin-dansi",
    },
    {
      categorySlug: "strateji-oyunlari",
      challengeSlug: "son-tasi-alma",
    },
    {
      categorySlug: "strateji-oyunlari",
      challengeSlug: "en-kisa-yol",
    },
    {
      categorySlug: "zihinsel-meydan-okuma",
      challengeSlug: "kopruden-gecis",
    },
    {
      categorySlug: "zihinsel-meydan-okuma",
      challengeSlug: "dengeyi-bul",
    },
  ]);
});


test("59 - Generated routes are unique and resolvable", () => {
  const categoryParams =
    getDemoMindWorkshopCategoryRouteParams();

  const challengeParams =
    getDemoMindWorkshopChallengeRouteParams();

  const categoryPaths = categoryParams.map(
    (params) =>
      `/tr/zihin-atolyesi/${params.categorySlug}`,
  );

  const challengePaths = challengeParams.map(
    (params) =>
      `/tr/zihin-atolyesi/${params.categorySlug}` +
      `/${params.challengeSlug}`,
  );

  const allPaths = [
    "/tr/zihin-atolyesi",
    ...categoryPaths,
    ...challengePaths,
  ];

  assert.equal(allPaths.length, 19);
  assert.equal(new Set(allPaths).size, 19);

  for (const params of categoryParams) {
    const route =
      resolveDemoMindWorkshopCategoryRoute(
        params.categorySlug,
      );

    assert.ok(route);

    assert.equal(
      route.category.slug,
      params.categorySlug,
    );

    assert.equal(
      isDemoCategoryVisible(route.category),
      true,
    );
  }

  for (const params of challengeParams) {
    const route =
      resolveDemoMindWorkshopChallengeRoute(
        params.categorySlug,
        params.challengeSlug,
      );

    assert.ok(route);

    assert.equal(
      route.category.slug,
      params.categorySlug,
    );

    assert.equal(
      route.challenge.slug,
      params.challengeSlug,
    );

    assert.equal(
      route.challenge.categoryId,
      route.category.id,
    );

    assert.equal(
      isDemoCategoryVisible(route.category),
      true,
    );

    assert.equal(
      isDemoChallengeVisible(route.challenge),
      true,
    );
  }
});


test("60 - Visibility filtering excludes ineligible routes without modifying data", () => {
  const permanentSnapshot =
    JSON.stringify(mindWorkshopData);

  const data = createWorkshopValidationData();

  const unapprovedCategory: ChallengeCategory = {
    ...mindWorkshopData.categories[0],
    id: "demo-mind-category-99",
    slug: "unapproved-category",
    order: 7,
  };

  const unapprovedChallenge: Challenge = {
    ...mindWorkshopData.challenges[0],
    id: "demo-mind-challenge-99",
    slug: "unapproved-challenge",
    categoryId: "demo-mind-category-02",
    order: 3,
  };

  const fixture: MindWorkshopData = {
    categories: [
      ...data.categories.map(
        (category): ChallengeCategory =>
          category.id === "demo-mind-category-01"
            ? {
                ...category,
                status: "archived",
              }
            : category,
      ),
      unapprovedCategory,
    ],

    challenges: [
      ...data.challenges.map(
        (challenge): Challenge =>
          challenge.id === "demo-mind-challenge-03"
            ? {
                ...challenge,
                status: "reviewed",
              }
            : challenge,
      ),
      unapprovedChallenge,
    ],
  };

  const fixtureSnapshot =
    JSON.stringify(fixture);

  assert.equal(
    validateMindWorkshopData(fixture).isValid,
    true,
  );

  const categoryParams =
    getDemoMindWorkshopCategoryRouteParams(
      fixture,
    );

  const challengeParams =
    getDemoMindWorkshopChallengeRouteParams(
      fixture,
    );

  const expectedCategoryParams =
    getDemoMindWorkshopCategoryRouteParams().filter(
      (params) =>
        params.categorySlug !==
        "mantik-bulmacalari",
    );

  const expectedChallengeParams =
    getDemoMindWorkshopChallengeRouteParams().filter(
      (params) =>
        params.categorySlug !==
          "mantik-bulmacalari" &&
        params.challengeSlug !== "hedef-sayi",
    );

  assert.equal(categoryParams.length, 5);
  assert.equal(challengeParams.length, 9);

  assert.deepEqual(
    categoryParams,
    expectedCategoryParams,
  );

  assert.deepEqual(
    challengeParams,
    expectedChallengeParams,
  );

  for (const params of challengeParams) {
    assert.ok(
      resolveDemoMindWorkshopChallengeRoute(
        params.categorySlug,
        params.challengeSlug,
        fixture,
      ),
    );
  }

  assert.equal(
    resolveDemoMindWorkshopCategoryRoute(
      "unapproved-category",
      fixture,
    ),
    undefined,
  );

  assert.equal(
    resolveDemoMindWorkshopChallengeRoute(
      "sayi-oyunlari",
      "unapproved-challenge",
      fixture,
    ),
    undefined,
  );

  const nonDemoPublishedData: MindWorkshopData = {
    categories: data.categories.map(
      (category) => ({
        ...category,
        isDemo: false,
        status: "published",
      }),
    ),

    challenges: data.challenges.map(
      (challenge) => ({
        ...challenge,
        isDemo: false,
        status: "published",
      }),
    ),
  };

  assert.equal(
    validateMindWorkshopData(
      nonDemoPublishedData,
    ).isValid,
    true,
  );

  assert.deepEqual(
    getDemoMindWorkshopCategoryRouteParams(
      nonDemoPublishedData,
    ),
    [],
  );

  assert.deepEqual(
    getDemoMindWorkshopChallengeRouteParams(
      nonDemoPublishedData,
    ),
    [],
  );

  const emptyData: MindWorkshopData = {
    categories: [],
    challenges: [],
  };

  assert.deepEqual(
    getDemoMindWorkshopCategoryRouteParams(
      emptyData,
    ),
    [],
  );

  assert.deepEqual(
    getDemoMindWorkshopChallengeRouteParams(
      emptyData,
    ),
    [],
  );

  assert.equal(
    JSON.stringify(fixture),
    fixtureSnapshot,
  );

  assert.equal(
    JSON.stringify(mindWorkshopData),
    permanentSnapshot,
  );

  assert.equal(
    getDemoMindWorkshopCategoryRouteParams().length,
    6,
  );

  assert.equal(
    getDemoMindWorkshopChallengeRouteParams().length,
    12,
  );
});


const workshopRootPath = "/tr/zihin-atolyesi";


test("61 - Workshop overview pathname is valid", () => {
  assert.equal(
    validateMindWorkshopPathname(
      workshopRootPath,
    ),
    "valid",
  );
});


test("62 - All six category pathnames are valid", () => {
  const params =
    getDemoMindWorkshopCategoryRouteParams();

  assert.equal(params.length, 6);

  for (const { categorySlug } of params) {
    const pathname =
      `${workshopRootPath}/${categorySlug}`;

    assert.equal(
      validateMindWorkshopPathname(pathname),
      "valid",
      pathname,
    );
  }
});


test("63 - All twelve challenge pathnames are valid", () => {
  const params =
    getDemoMindWorkshopChallengeRouteParams();

  assert.equal(params.length, 12);

  for (const {
    categorySlug,
    challengeSlug,
  } of params) {
    const pathname =
      `${workshopRootPath}/${categorySlug}` +
      `/${challengeSlug}`;

    assert.equal(
      validateMindWorkshopPathname(pathname),
      "valid",
      pathname,
    );
  }
});


test("64 - Unknown category pathnames are invalid", () => {
  const unknownSlugs = [
    "gecersiz-kategori",
    "bilinmeyen",
    "SAYI-OYUNLARI",
    "sayi_oyunlari",
  ];

  for (const slug of unknownSlugs) {
    const pathname =
      `${workshopRootPath}/${slug}`;

    assert.equal(
      validateMindWorkshopPathname(pathname),
      "invalid",
      pathname,
    );
  }
});


test("65 - Unknown challenge pathnames are invalid", () => {
  const categories =
    getDemoMindWorkshopCategoryRouteParams();

  for (const { categorySlug } of categories) {
    const pathname =
      `${workshopRootPath}/${categorySlug}` +
      "/gecersiz-etkinlik";

    assert.equal(
      validateMindWorkshopPathname(pathname),
      "invalid",
      pathname,
    );
  }

  assert.equal(
    validateMindWorkshopPathname(
      `${workshopRootPath}/gecersiz-kategori/hedef-sayi`,
    ),
    "invalid",
  );
});


test("66 - All cross-category challenge pathnames are invalid", () => {
  const categories =
    getDemoMindWorkshopCategoryRouteParams();

  const challenges =
    getDemoMindWorkshopChallengeRouteParams();

  let checkedPathnames = 0;

  for (const category of categories) {
    for (const challenge of challenges) {
      if (
        category.categorySlug ===
        challenge.categorySlug
      ) {
        continue;
      }

      const pathname =
        `${workshopRootPath}/${category.categorySlug}` +
        `/${challenge.challengeSlug}`;

      assert.equal(
        validateMindWorkshopPathname(pathname),
        "invalid",
        pathname,
      );

      checkedPathnames++;
    }
  }

  assert.equal(checkedPathnames, 60);
});


test("67 - Excessive workshop route depth is invalid", () => {
  const invalidPathnames = [
    `${workshopRootPath}/sayi-oyunlari/hedef-sayi/extra`,
    `${workshopRootPath}/sayi-oyunlari/hedef-sayi/extra/more`,
    `${workshopRootPath}/a/b/c`,
  ];

  for (const pathname of invalidPathnames) {
    assert.equal(
      validateMindWorkshopPathname(pathname),
      "invalid",
      pathname,
    );
  }
});


test("68 - Empty internal workshop segments are invalid", () => {
  const invalidPathnames = [
    `${workshopRootPath}//sayi-oyunlari`,
    `${workshopRootPath}/sayi-oyunlari//hedef-sayi`,
    `${workshopRootPath}///sayi-oyunlari`,
  ];

  for (const pathname of invalidPathnames) {
    assert.equal(
      validateMindWorkshopPathname(pathname),
      "invalid",
      pathname,
    );
  }
});


test("69 - Workshop trailing slashes are normalized", () => {
  const validPathnames = [
    workshopRootPath,
    `${workshopRootPath}/sayi-oyunlari`,
    `${workshopRootPath}/sayi-oyunlari/hedef-sayi`,
  ];

  for (const pathname of validPathnames) {
    assert.equal(
      validateMindWorkshopPathname(
        `${pathname}/`,
      ),
      "valid",
    );

    assert.equal(
      validateMindWorkshopPathname(
        `${pathname}///`,
      ),
      "valid",
    );
  }

  assert.equal(
    validateMindWorkshopPathname(
      `${workshopRootPath}/gecersiz-kategori/`,
    ),
    "invalid",
  );
});


test("70 - Unrelated website pathnames are outside workshop scope", () => {
  const outsidePathnames = [
    "",
    "/",
    "/tr",
    "/tr/dersler",
    "/tr/dersler/6-sinif/matematik",
    "/tr/hakkimizda",
    "/tr/iletisim",
    "/404",
    "/api/example",
    "/_next/static/example.js",
    "/assets/brand/animathica-logo.webp",
  ];

  for (const pathname of outsidePathnames) {
    assert.equal(
      validateMindWorkshopPathname(pathname),
      "outside-scope",
      pathname,
    );
  }
});


test("71 - Similar route prefixes remain outside workshop scope", () => {
  const outsidePathnames = [
    `${workshopRootPath}-test`,
    `${workshopRootPath}-test/sayi-oyunlari`,
    `${workshopRootPath}2`,
    "/tr/Zihin-atolyesi",
    "/en/zihin-atolyesi",
  ];

  for (const pathname of outsidePathnames) {
    assert.equal(
      validateMindWorkshopPathname(pathname),
      "outside-scope",
      pathname,
    );
  }
});


test("72 - Complete generated workshop route inventory passes pathname validation", () => {
  const categoryParams =
    getDemoMindWorkshopCategoryRouteParams();

  const challengeParams =
    getDemoMindWorkshopChallengeRouteParams();

  const pathnames = [
    workshopRootPath,

    ...categoryParams.map(
      ({ categorySlug }) =>
        `${workshopRootPath}/${categorySlug}`,
    ),

    ...challengeParams.map(
      ({ categorySlug, challengeSlug }) =>
        `${workshopRootPath}/${categorySlug}` +
        `/${challengeSlug}`,
    ),
  ];

  assert.equal(pathnames.length, 19);

  assert.equal(
    new Set(pathnames).size,
    19,
  );

  for (const pathname of pathnames) {
    assert.equal(
      validateMindWorkshopPathname(pathname),
      "valid",
      pathname,
    );
  }
});

const INTRO_STORAGE_KEY =
  "animathica:intro-completed";

let completedInMemory = false;

export function hasCompletedIntro(): boolean {
  if (completedInMemory) {
    return true;
  }

  if (typeof window === "undefined") {
    return false;
  }

  try {
    return (
      window.sessionStorage.getItem(
        INTRO_STORAGE_KEY
      ) === "true"
    );
  } catch {
    return false;
  }
}

export function markIntroCompleted(): void {
  if (typeof window === "undefined") {
    return;
  }

  completedInMemory = true;

  try {
    window.sessionStorage.setItem(
      INTRO_STORAGE_KEY,
      "true"
    );
  } catch {
    // Continue without persistent session storage.
  }
}
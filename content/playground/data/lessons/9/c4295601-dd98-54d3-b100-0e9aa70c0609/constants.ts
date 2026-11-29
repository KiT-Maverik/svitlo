import type { SupportedLanguages } from '@svitlo/engine/build';

// TODO (BLOCKER): Restore reviewed Lesson languages after translation approval and verify locale coverage before removing this marker.
// export const languages = [
//   "en",
//   "uk",
// ] as const satisfies SupportedLanguages;

export const languages = ["en"] as const satisfies SupportedLanguages;
export type Languages = typeof languages;

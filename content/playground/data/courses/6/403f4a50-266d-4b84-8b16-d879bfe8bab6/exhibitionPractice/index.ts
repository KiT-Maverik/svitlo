import { defineModule } from '@svitlo/engine/build';
import type { Languages } from "#coursesData/6/403f4a50-266d-4b84-8b16-d879bfe8bab6/constants";
// TODO (BLOCKER): Keep this pending episode stub imported until the child Configurator, resources, Scenes, banks, translations and TypeScript/preview checks are verified for Course integration; then the Coding Agent replaces this import with the canonical real Configurator import and deletes only this child stub.ts. Materialization alone never activates the child.
import { practiceMission } from "./practiceMission/stub";
// TODO (BLOCKER): Keep this pending Lesson override stub imported until the Course-owned placement and all resources pass TypeScript/preview checks and editorial verification; then the Coding Agent replaces this import with the reviewed placement index.ts and deletes only this child stub.ts. The original Lesson remains unchanged.
import { shadowPractice } from "./shadowPractice/stub";
import { combinedObservations } from "./combinedObservations";
// TODO (BLOCKER): Keep this pending assessment stub imported until the child Configurator, resources, Scenes, banks, translations and TypeScript/preview checks are verified for Course integration; then the Coding Agent replaces this import with the canonical real Configurator import and deletes only this child stub.ts. Materialization alone never activates the child.
import { moduleReview } from "./moduleReview/stub";

const __placements = { practiceMission, shadowPractice, combinedObservations, moduleReview };

export const exhibitionPractice = defineModule<"exhibitionPractice", typeof __placements, Languages>({
  "type": "module",
  "slug": "exhibitionPractice",
  "locale": {
  "title": {
    "en": "Exhibition practice"
  }
},
  "id": "3398626f-aa6f-5f8a-a18d-e8259c979252",
  params: {},
  children: ["practiceMission","shadowPractice","combinedObservations","moduleReview"],
  ...__placements,
});

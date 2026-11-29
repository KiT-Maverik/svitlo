import { defineQuizSection } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

// TODO (BLOCKER): Define and validate reviewed Quiz selection, layout, feedback, interaction and results; remove after validation.
// TODO (BLOCKER): Select verified Question Bank IDs and check UUID ownership before removing this marker.
const __blocks = {};

export const quizCheck = defineQuizSection<"quizCheck", typeof __blocks, typeof languages>(
{
  "id": "e806c429-5601-4d33-a000-000000000020",
  "slug": "quizCheck",
  "type": "quiz",
  "params": {},
  "locale": {
    "title": {
      "en": "Demonstrate both skills",
    },
    "navigationLabel": {
      "en": "Demonstrate both skills",
    },
  },
  "children": [],
});

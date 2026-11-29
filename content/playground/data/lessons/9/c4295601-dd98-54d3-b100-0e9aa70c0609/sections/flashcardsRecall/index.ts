import { defineFlashcardsSection } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

// agent note: do we have any here?
const __blocks = {};

// TODO (BLOCKER): Implement reviewed Flashcards Section with real flashcard.id imports; remove this TODO after bank integration.
export const flashcardsRecall = defineFlashcardsSection<"flashcardsRecall", typeof __blocks, typeof languages>(
{
  "id": "e806c429-5601-4d33-a000-00000000001f",
  "slug": "flashcardsRecall",
  "type": "flashcards",
  "params": {},
  "locale": {
    "title": {
      "en": "Recall the key features",
    },
    "navigationLabel": {
      "en": "Recall the key features",
    },
  },
  "children": [],
});

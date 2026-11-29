import { defineLesson } from '@svitlo/engine/build';
import { languages, type Languages } from "./constants";
import { codeModel } from "./sections/codeModel";
import { concepts } from "./sections/concepts";
import { flashcardsRecall } from "./sections/flashcardsRecall";
import { mediaFlow } from "./sections/mediaFlow";
import { practice } from "./sections/practice";
import { quizCheck } from "./sections/quizCheck";

// TODO (BLOCKER): Import the actual Skill Configurator for 00000000-0000-4000-8000-000000000015 from this textbook taxonomy in the reviewed Lesson draft before publication.
// TODO (BLOCKER): Import the actual Skill Configurator for 00000000-0000-4000-8000-000000000008 from this textbook taxonomy in the reviewed Lesson draft before publication.
// TODO (BLOCKER): Implement and verify Quest runtime support or remove the Quest after methodological review before publishing this Lesson.
// TODO (BLOCKER): Stage 7: author, review and integrate the required Question Bank and Quiz selections; remove after verifying bank UUIDs.
// TODO (BLOCKER): Stage 8: author, review and integrate the required Flashcard Bank and Flashcards selections; remove after verifying bank UUIDs.
const __sections = {
  codeModel,
  concepts,
  flashcardsRecall,
  mediaFlow,
  practice,
  quizCheck,
};
export const combinedPractice = defineLesson<"combinedPractice", Languages, typeof __sections>(
{
  "id": "c4295601-dd98-54d3-b100-0e9aa70c0609",
  "type": "lesson",
  "slug": "combinedPractice",
  "locale": {
    "title": {
      "en": "Light and shape observations",
    },
  },
  "skills": ["00000000-0000-4000-8000-000000000015", "00000000-0000-4000-8000-000000000008"],
  "params": {
    "age": {
      "min": 12,
      "max": 16,
    },
    "quizRequiredForCompletion": true,
    languages,
    "sections": {
      "allowNavigation": true,
      "allowSkipping": false,
      "showIndexes": true,
    },
  },
  "children": ["concepts", "mediaFlow", "codeModel", "practice", "flashcardsRecall", "quizCheck"],
  codeModel,
  concepts,
  flashcardsRecall,
  mediaFlow,
  practice,
  quizCheck,
});

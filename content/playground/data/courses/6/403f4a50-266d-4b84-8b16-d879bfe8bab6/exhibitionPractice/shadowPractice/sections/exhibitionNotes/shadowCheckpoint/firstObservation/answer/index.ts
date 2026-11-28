import { defineCheckpointAnswer } from '@svitlo/engine/build';
import { languages } from "#coursesData/6/403f4a50-266d-4b84-8b16-d879bfe8bab6/constants";
import { explanation } from "./explanation";
import { answerDiagram } from "./answerDiagram";

const __placements = {
    explanation,
    answerDiagram,
};

export const answer = defineCheckpointAnswer<"answer", typeof __placements, typeof languages>({
  id: "e6073d92-4b8c-4c6f-8920-6ab25ca94721",
  slug: "answer",
  type: 'checkpointAnswer',
  children: ["explanation", "answerDiagram"],
  ...__placements,
});

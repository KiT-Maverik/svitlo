import { defineCheckpointAnswer } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { explanation } from "./explanation";

const __placements = {
    explanation,
};

export const predictionAnswer = defineCheckpointAnswer<"predictionAnswer", typeof __placements, typeof languages>({
  id: "e806c429-5601-4d33-a000-000000000012",
  slug: "predictionAnswer",
  type: 'checkpointAnswer',
  children: ["explanation"],
  ...__placements,
});

import { defineCheckpointItem } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { predictionQuestion } from "./question";
import { predictionAnswer } from "./answer";

export const shadowPrediction = defineCheckpointItem<"shadowPrediction", typeof predictionAnswer, typeof predictionQuestion, typeof languages>({
  id: "e806c429-5601-4d33-a000-000000000010",
  slug: "shadowPrediction",
  type: 'checkpointItem',
  check: true,
  "question": predictionQuestion,
  "answer": predictionAnswer,
});

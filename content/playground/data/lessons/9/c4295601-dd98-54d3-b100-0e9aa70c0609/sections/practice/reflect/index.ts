import { defineCheckpoint } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { shadowPrediction } from "./shadowPrediction";

const __placements = {
    shadowPrediction,
};

export const reflect = defineCheckpoint<"reflect", typeof __placements, typeof languages>({
  "id": "e806c429-5601-4d33-a000-00000000000f",
  "slug": "reflect",
  "type": "checkpoint",
  "params": {
    "headingLevel": 3,
    "showIndices": true,
    "showChevron": true,
    "enableChecks": true,
    "requireCompletion": false
  },
  "locale": {
    "title": {
      "en": "Predict and reveal"
    }
  },
  children: ["shadowPrediction"],
  ...__placements,
});

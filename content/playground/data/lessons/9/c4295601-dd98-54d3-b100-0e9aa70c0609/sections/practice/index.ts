import { definePracticeSection } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { rayExplorer } from "./rayExplorer";
import { reflect } from "./reflect";

const __blocks = {
  rayExplorer,
  reflect,
};

export const practice = definePracticeSection<"practice", typeof __blocks, typeof languages>(
{
  "id": "e806c429-5601-4d33-a000-000000000015",
  "slug": "practice",
  "type": "practice",
  "params": {},
  "locale": {
    "title": {
      "en": "Predict and reflect",
    },
    "navigationLabel": {
      "en": "Predict and reflect",
    },
  },
  "children": ["rayExplorer", "reflect"],
  rayExplorer,
  reflect,
});

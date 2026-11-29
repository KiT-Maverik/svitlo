import { defineCodingTaskSection } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { rayCode } from "./rayCode";

const __blocks = {
  rayCode,
};

export const codeModel = defineCodingTaskSection<"codeModel", typeof __blocks, typeof languages>(
{
  "id": "e806c429-5601-4d33-a000-00000000000e",
  "slug": "codeModel",
  "type": "codingTask",
  "params": {},
  "locale": {
    "title": {
      "en": "Read a ray obstruction model",
    },
    "navigationLabel": {
      "en": "Read a ray obstruction model",
    },
  },
  "children": ["rayCode"],
  rayCode,
});

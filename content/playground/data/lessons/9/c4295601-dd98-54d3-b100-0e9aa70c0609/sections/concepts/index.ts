import { defineContentSection } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { circleRule } from "./circleRule";
import { principle } from "./principle";
import { rayDiagram } from "./rayDiagram";

const __blocks = {
  circleRule,
  principle,
  rayDiagram,
};

export const concepts = defineContentSection<"concepts", typeof __blocks, typeof languages>(
{
  "id": "e806c429-5601-4d33-a000-000000000004",
  "slug": "concepts",
  "type": "content",
  "params": {},
  "locale": {
    "title": {
      "en": "Light paths and circular outlines",
    },
    "navigationLabel": {
      "en": "Light paths and circular outlines",
    },
  },
  "children": ["principle", "circleRule", "rayDiagram"],
  circleRule,
  principle,
  rayDiagram,
});

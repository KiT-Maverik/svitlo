import { defineLearningFlowSection } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { externalLink } from "./externalLink";
import { rayCaptions } from "./rayCaptions";
import { rayNarration } from "./rayNarration";
import { rayVideo } from "./rayVideo";
import { shapeGallery } from "./shapeGallery";

const __blocks = {
  externalLink,
  rayCaptions,
  rayNarration,
  rayVideo,
  shapeGallery,
};

export const mediaFlow = defineLearningFlowSection<"mediaFlow", typeof __blocks, typeof languages>(
{
  "id": "e806c429-5601-4d33-a000-00000000000c",
  "slug": "mediaFlow",
  "type": "learningFlow",
  "params": {},
  "locale": {
    "title": {
      "en": "Observe and compare",
    },
    "navigationLabel": {
      "en": "Observe and compare",
    },
  },
  "children": ["rayVideo", "rayCaptions", "externalLink", "rayNarration", "shapeGallery"],
  externalLink,
  rayCaptions,
  rayNarration,
  rayVideo,
  shapeGallery,
});

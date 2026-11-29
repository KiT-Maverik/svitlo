import { defineCarousel } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { circleComparison } from "./slides/circleComparison";
import { exploreSlide } from "./slides/exploreSlide";

const __placements = {
    circleComparison,
    exploreSlide,
};

export const shapeGallery = defineCarousel<"shapeGallery", typeof __placements, typeof languages>({
  "id": "e806c429-5601-4d33-a000-000000000005",
  "slug": "shapeGallery",
  "type": "carousel",
  "params": {
    "aspectRatio": 1.6,
    "loop": false,
    "autoplay": false,
    "showArrows": true,
    "showIndicators": true
  },
  "locale": {
    "title": {
      "en": "Diagram and interactive model"
    }
  },
  children: ["circleComparison", "exploreSlide"],
  ...__placements,
});

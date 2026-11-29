import { defineImage } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

export const circleComparison = defineImage<"circleComparison", typeof languages>({
  "id": "e806c429-5601-4d33-a000-000000000006",
  "slug": "circleComparison",
  "type": "image",
  "params": {
  "width": 960,
  "height": 600,
  "objectFit": "contain"
},
  "locale": {
  "fileName": // TODO (BLOCKER): Supply verified fileName asset (reserved Nil UUID is not an asset) for image e806c429-5601-4d33-a000-000000000006.
"00000000-0000-0000-0000-000000000000.webp",
  "alt": {
  "en": "Left: a circle with a centre point and two equal-length line segments from the centre to its boundary. Right: an elongated oval with a centre point and visibly unequal centre-to-boundary distances. Rotation and colour do not change which outline is a circle."
},
  "caption": {
  "en": "Side-by-side circular and elongated oval outlines showing equal and unequal centre-to-boundary distances."
},
  "fallback": {
  "offline": {
  "en": "Left: a circle with a centre point and two equal-length line segments from the centre to its boundary. Right: an elongated oval with a centre point and visibly unequal centre-to-boundary distances. Rotation and colour do not change which outline is a circle."
},
  "unavailable": {
  "en": "Left: a circle with a centre point and two equal-length line segments from the centre to its boundary. Right: an elongated oval with a centre point and visibly unequal centre-to-boundary distances. Rotation and colour do not change which outline is a circle."
}
}
}
});
/*
 * TODO (BLOCKER): Remove the temporary Image specification after this content item is implemented and verified.
 *
 * # purpose
 *
 * Distinguish equal-distance circle radii from varying-distance oval radii in a side-by-side diagram.
 *
 * # prompt
 *
 * Two large shapes side by side against a neutral background: on the left a precise circular outline with a centre dot and two equal-length radial guide segments; on the right an elongated oval with a centre dot and visibly different centre-to-boundary distances. Equal stroke weights, well-separated borders, no words, numbers or decorative characters, and a clear crop at mobile widths.
 *
 * # specification
 *
 * Produce a high-contrast local WebP at 960×600 without embedded words; retain adjacent description and offline alternative.
 */

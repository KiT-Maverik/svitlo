import { defineImage } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

export const questStill = defineImage<"questStill", typeof languages>({
  "id": "e806c429-5601-4d33-a000-00000000001a",
  "slug": "questStill",
  "type": "image",
  "params": {
  "width": 960,
  "height": 600,
  "objectFit": "contain"
},
  "locale": {
  "fileName": // TODO (BLOCKER): Supply verified fileName asset (reserved Nil UUID is not an asset) for image e806c429-5601-4d33-a000-00000000001a.
"00000000-0000-0000-0000-000000000000.webp",
  "alt": {
  "en": "From left to right, a point lamp shines toward a rectangular screen. A vertical opaque card between them intercepts some straight rays, which stop at the card. The blocked paths leave a shaded region on the screen while rays passing around the card continue to illuminate other regions."
},
  "caption": {
  "en": "Static ray diagram with the opaque card, screen and shaded region."
},
  "fallback": {
  "offline": {
  "en": "From left to right, a point lamp shines toward a rectangular screen. A vertical opaque card between them intercepts some straight rays, which stop at the card. The blocked paths leave a shaded region on the screen while rays passing around the card continue to illuminate other regions."
},
  "unavailable": {
  "en": "From left to right, a point lamp shines toward a rectangular screen. A vertical opaque card between them intercepts some straight rays, which stop at the card. The blocked paths leave a shaded region on the screen while rays passing around the card continue to illuminate other regions."
}
}
}
});
/*
 * TODO (BLOCKER): Remove the temporary Image specification after this content item is implemented and verified.
 *
 * # purpose
 *
 * Visual evidence with equivalent textual explanation.
 *
 * # prompt
 *
 * High-contrast flat educational diagram at 960 by 600 pixels: a small point lamp on the left, an opaque vertical card at the center and a rectangular screen to the right. Draw several straight rays; the ones intercepted by the card visibly stop there, and the unlit screen area is hatched while unblocked rays still reach the screen. No embedded writing, tiny symbols, clutter, 3D perspective or flashing.
 *
 * # specification
 *
 * Produce a high-contrast local WebP at 960×600 without embedded words; retain adjacent description and offline alternative.
 */

import { defineYoutube } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

/*
 * TODO (BLOCKER): Verify external video access, rights, captions and language/offline alternatives for youtube e806c429-5601-4d33-a000-00000000000a; remove this temporary brief after documented media QA.
 *
 * purpose: Offer an optional vetted second demonstration of opaque obstruction, never the sole evidence or offline path.
 * specification: Only after verification select an age-appropriate captioned, licensed video of direct straight rays and shadows. Do not fabricate a URL. Confirm accessibility/privacy and provide complete equivalent local explanation.
 */
export const externalLink = defineYoutube<"externalLink", typeof languages>({
  "id": "e806c429-5601-4d33-a000-00000000000a",
  "slug": "externalLink",
  "type": "youtube",
  "params": {
  "mode": "link"
},
  "locale": {
  "href": // TODO (BLOCKER): Supply and verify the YouTube URL, access and captions before publication.
"00000000-0000-0000-0000-000000000000",
  "title": {
  "en": "Optional external demonstration"
},
  "label": {
  "en": "Open a vetted ray demonstration"
},
  "fallback": {
  "offline": {
  "en": "Use the bundled ray diagram and text."
},
  "unavailable": {
  "en": "Explore the bundled straight-ray diagram and accompanying explanation instead."
}
}
}
});

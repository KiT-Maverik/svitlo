import { defineAudio } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

export const rayNarration = defineAudio<"rayNarration", typeof languages>({
  "id": "e806c429-5601-4d33-a000-00000000000b",
  "slug": "rayNarration",
  "type": "audio",
  "params": {},
  "locale": {
  "fileName": // TODO (BLOCKER): Supply verified fileName asset (reserved Nil UUID is not an asset) for audio e806c429-5601-4d33-a000-00000000000b.
"00000000-0000-0000-0000-000000000000.mp3",
  "title": {
  "en": "Spoken light and shape explanation"
},
  "description": {
  "en": "A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not."
},
  "fallback": {
  "offline": {
  "en": "A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not."
},
  "unavailable": {
  "en": "A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not."
},
  "playbackError": {
  "en": "A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not."
}
}
}
});
/*
 * TODO (BLOCKER): Remove the temporary Audio specification after this content item is implemented and verified.
 *
 * # purpose
 *
 * Spoken alternative for the model.
 *
 * # specification
 *
 * Record a locally bundled, clean English narration with no music; the complete text appears visibly in the Audio description.
 *
 * # script
 *
 * A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not.
 *
 * # hasSpeech
 *
 * true
 */

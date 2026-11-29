import { defineAudio } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

export const questSpeech = defineAudio<"questSpeech", typeof languages>({
  "id": "e806c429-5601-4d33-a000-000000000019",
  "slug": "questSpeech",
  "type": "audio",
  "params": {},
  "locale": {
  "fileName": // TODO (BLOCKER): Supply verified fileName asset (reserved Nil UUID is not an asset) for audio e806c429-5601-4d33-a000-000000000019.
"00000000-0000-0000-0000-000000000000.mp3",
  "title": {
  "en": "Spoken light-path explanation"
},
  "description": {
  "en": "First observe the lamp sending three illustrated straight rays toward a screen. Predict what will happen when an opaque card enters the light path. The card intercepts only the rays meeting it: those rays stop at the card, so their screen region becomes shaded, while other rays still reach the screen. If the card moves, trace the newly blocked path to predict where the shaded region changes. The illustrated three rays simplify real shadow geometry."
},
  "fallback": {
  "offline": {
  "en": "First observe the lamp sending three illustrated straight rays toward a screen. Predict what will happen when an opaque card enters the light path. The card intercepts only the rays meeting it: those rays stop at the card, so their screen region becomes shaded, while other rays still reach the screen. If the card moves, trace the newly blocked path to predict where the shaded region changes. The illustrated three rays simplify real shadow geometry."
},
  "unavailable": {
  "en": "First observe the lamp sending three illustrated straight rays toward a screen. Predict what will happen when an opaque card enters the light path. The card intercepts only the rays meeting it: those rays stop at the card, so their screen region becomes shaded, while other rays still reach the screen. If the card moves, trace the newly blocked path to predict where the shaded region changes. The illustrated three rays simplify real shadow geometry."
},
  "playbackError": {
  "en": "First observe the lamp sending three illustrated straight rays toward a screen. Predict what will happen when an opaque card enters the light path. The card intercepts only the rays meeting it: those rays stop at the card, so their screen region becomes shaded, while other rays still reach the screen. If the card moves, trace the newly blocked path to predict where the shaded region changes. The illustrated three rays simplify real shadow geometry."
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
 * First observe the lamp sending three illustrated straight rays toward a screen. Predict what will happen when an opaque card enters the light path. The card intercepts only the rays meeting it: those rays stop at the card, so their screen region becomes shaded, while other rays still reach the screen. If the card moves, trace the newly blocked path to predict where the shaded region changes. The illustrated three rays simplify real shadow geometry.
 *
 * # hasSpeech
 *
 * true
 */

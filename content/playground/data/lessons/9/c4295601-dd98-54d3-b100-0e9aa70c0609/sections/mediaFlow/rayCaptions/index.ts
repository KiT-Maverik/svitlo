import { defineSubtitles } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

export const rayCaptions = defineSubtitles<"rayCaptions", typeof languages>({
  "id": "e806c429-5601-4d33-a000-000000000009",
  "slug": "rayCaptions",
  "type": "subtitles",
  "params": {},
  "locale": {
  "fileName": // TODO (BLOCKER): Supply verified fileName asset (reserved Nil UUID is not an asset) for subtitles e806c429-5601-4d33-a000-000000000009.
"00000000-0000-0000-0000-000000000000.vtt"
}
});
/*
 * TODO (BLOCKER): Remove the temporary Subtitles specification after this content item is implemented and verified.
 *
 * # purpose
 *
 * Provide a time-coded English description of the silent demonstration as a standalone WebVTT learning resource; synchronized captions require separate runtime support.
 *
 * # specification
 *
 * Produce local UTF-8 English WebVTT with cues 00:00:00.000–00:00:03.000 'Light travels directly to the screen'; 00:00:03.000–00:00:06.000 'The opaque card enters'; 00:00:06.000–00:00:09.000 'Behind the card the screen receives no direct rays'. All cues must have adjacent text; UI Kit currently links VTT separately rather than syncing to a player.
 */

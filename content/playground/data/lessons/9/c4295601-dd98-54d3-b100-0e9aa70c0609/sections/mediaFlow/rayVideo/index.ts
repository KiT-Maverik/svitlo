import { defineVideo } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

export const rayVideo = defineVideo<"rayVideo", typeof languages>({
  "id": "e806c429-5601-4d33-a000-000000000008",
  "slug": "rayVideo",
  "type": "video",
  "params": {},
  "locale": {
  "fileName": // TODO (BLOCKER): Supply verified fileName asset (reserved Nil UUID is not an asset) for video e806c429-5601-4d33-a000-000000000008.
"00000000-0000-0000-0000-000000000000.mp4",
  "posterFileName": // TODO (BLOCKER): Supply verified posterFileName asset (reserved Nil UUID is not an asset) for video e806c429-5601-4d33-a000-000000000008.
"00000000-0000-0000-0000-000000000000.webp",
  "title": {
  "en": "Watch the first three seconds, pause to predict which screen band darkens, then resume to check"
},
  "label": {
  "en": "Watch the opening light paths, pause near 00:03 before the approaching card crosses the middle ray, predict the result, and resume"
},
  "fallback": {
  "offline": {
  "en": "First, the lamp shines straight rays onto the screen. Next, a vertical opaque card is placed between lamp and screen and intercepts some of those rays. Finally, the region that no longer receives the blocked direct rays becomes shaded, while unobstructed rays still light the remaining screen. The shadow's position depends on the lamp, card and screen positions."
},
  "unavailable": {
  "en": "First, the lamp shines straight rays onto the screen. Next, a vertical opaque card is placed between lamp and screen and intercepts some of those rays. Finally, the region that no longer receives the blocked direct rays becomes shaded, while unobstructed rays still light the remaining screen. The shadow's position depends on the lamp, card and screen positions."
},
  "playbackError": {
  "en": "First, the lamp shines straight rays onto the screen. Next, a vertical opaque card is placed between lamp and screen and intercepts some of those rays. Finally, the region that no longer receives the blocked direct rays becomes shaded, while unobstructed rays still light the remaining screen. The shadow's position depends on the lamp, card and screen positions."
}
}
}
});
/*
 * TODO (BLOCKER): Remove the temporary Video specification after this content item is implemented and verified.
 *
 * # purpose
 *
 * One paced visual worked observation: notice direct rays before and after the card is inserted, make a prediction, and check it against the resulting shadow.
 *
 * # specification
 *
 * Create the approved silent 720p local MP4 and WebP poster: three clearly separated learner-observable stages, lamp rays reaching a screen, insertion of an opaque vertical card, and a resulting shaded screen region with unchanged clear rays. Match the 0–3/3–6/6–9-second storyboard; no fast motion, baked-in text, false object-outline shadow equivalence or network asset. There is currently NO synchronized video-caption track in UI Kit: a separate standalone WebVTT link and the explicit English narrative in video fallback must communicate the same sequence for screen-reader, offline, low-device and playback-failure cases. The narrated Audio description is an additional visible text equivalent; do not claim the media exists before resource production. Show the card approaching the middle ray on a neutral WebP poster and during the opening segment without highlighting the eventual shadow. The visible title asks for a prediction: watch the first three seconds, use the player's pause control near 00:03 while the card has not yet blocked the ray, predict which screen band will lose direct light, then resume to check. Keep a clearly identifiable pre-obstruction frame around 00:03; there is no claimed automatic pause. A learner unable to pause precisely can still make the prediction from the poster and compare it with the result after viewing. This is a guided observation, not a Quiz, and must not force watching multiple equivalents.
 *
 * # storyboard
 *
 * 0–3 seconds: lamp rays reach the screen while the opaque card approaches, aligned with the middle ray but not yet blocking it; retain a clear pre-obstruction frame near 00:03 for a voluntary learner pause. 3–6 seconds: card crosses and intercepts the middle ray. 6–9 seconds: reveal the shaded middle screen band and still-clear upper/lower rays.
 *
 * # hasSpeech
 *
 * false
 */

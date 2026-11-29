import { defineVideo } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

export const questMedium = defineVideo<"questMedium", typeof languages>({
  "id": "e806c429-5601-4d33-a000-000000000017",
  "slug": "questMedium",
  "type": "video",
  "params": {},
  "locale": {
  "fileName": // TODO (BLOCKER): Supply verified fileName asset (reserved Nil UUID is not an asset) for video e806c429-5601-4d33-a000-000000000017.
"00000000-0000-0000-0000-000000000000.mp4",
  "posterFileName": // TODO (BLOCKER): Supply verified posterFileName asset (reserved Nil UUID is not an asset) for video e806c429-5601-4d33-a000-000000000017.
"00000000-0000-0000-0000-000000000000.webp",
  "title": {
  "en": "Straight-ray shadow illustration"
},
  "label": {
  "en": "Silent light-ray demonstration"
},
  "fallback": {
  "offline": {
  "en": "First, light from the lamp travels along straight paths to the screen. Next, an opaque card enters between lamp and screen and stops the direct rays that meet it. Finally, the screen region those rays would have illuminated becomes shaded while unobstructed rays still light the other regions. Changing the card's position changes which illustrated path is blocked; this three-ray model is qualitative, not a complete shadow-shape prediction."
},
  "unavailable": {
  "en": "First, light from the lamp travels along straight paths to the screen. Next, an opaque card enters between lamp and screen and stops the direct rays that meet it. Finally, the screen region those rays would have illuminated becomes shaded while unobstructed rays still light the other regions. Changing the card's position changes which illustrated path is blocked; this three-ray model is qualitative, not a complete shadow-shape prediction."
},
  "playbackError": {
  "en": "First, light from the lamp travels along straight paths to the screen. Next, an opaque card enters between lamp and screen and stops the direct rays that meet it. Finally, the screen region those rays would have illuminated becomes shaded while unobstructed rays still light the other regions. Changing the card's position changes which illustrated path is blocked; this three-ray model is qualitative, not a complete shadow-shape prediction."
}
}
}
});
/*
 * TODO (BLOCKER): Remove the temporary Video specification after this content item is implemented and verified.
 *
 * # purpose
 *
 * Observe unobstructed and obstructed direct light.
 *
 * # specification
 *
 * Create a silent 720p local MP4 plus WebP poster, with three stages: source to screen, insert opaque card, show where intercepted straight rays stop. Avoid text baked into video, fast movement and shadows that inaccurately copy the card outline. Retain a complete text equivalent for keyboard, screen reader, weak-device and offline access.
 *
 * # storyboard
 *
 * 0–3 seconds: straight direct rays; 3–6 seconds: opaque obstruction; 6–9 seconds: show screen shadow and unblocked rays.
 *
 * # hasSpeech
 *
 * false
 */

import { defineStage } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { questMedium } from "./video/medium";
import { questSmall } from "./video/small";
import { questSpeech } from "./audio/narration";
import { questStill } from "./image";
import { questVtt } from "./subtitles";

/*
 * TODO (BLOCKER): Integrate reviewed Quest child notes into the owning methodology or narrative, verify the transfer, then remove this temporary brief.
 *
 * Reviewed purpose: "Mandatory Stage start with both silent video qualities, narration, still image and subtitles."
 * Reviewed specification: "Initial Quest Stage offers two locally bundled silent video encodings showing source, opaque card and projected shadow, plus optional English narration, corresponding static diagram and descriptive caption transcript. Preserve identical meaning across modes, include keyboard/screen-reader accessible text, and avoid using the Stage's view/continue interaction as mastery evidence; runtime playback is unimplemented."
 */
const content = {
  "video": {
    "medium": questMedium,
    "small": questSmall,
  },
  "audio": {
    "dialogue": null,
    "narration": questSpeech,
    "background": null,
  },
  "image": questStill,
  "subtitles": questVtt,
};
export const start = defineStage<"start", typeof languages>(
{
  "id": "e806c429-5601-4d33-a000-000000000016",
  "slug": "start",
  "type": "questStage",
  content,
});

import { defineTask } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { questScene } from "./scene";

/*
 * TODO (BLOCKER): Integrate reviewed Quest child notes into the owning methodology or narrative, verify the transfer, then remove this temporary brief.
 *
 * Reviewed purpose: "Mandatory start Task, ungraded Scene."
 * Reviewed specification: "Build-only Task 'start': request qualitative shadow-band prediction in the single Scene; Move Card changes which ray is intercepted, Reveal gives causal feedback, and Reset permits retry. Keep a separate circle/oval discrimination with explanatory text. No scored success, Task-complete status, automatic branch, runtime controller or navigation exists: do not invent these until Quest runtime design and implementation. Native keyboard controls, screen-reader state, reduced-motion/static offline equivalents and descriptive feedback are required. No runtime assets/Scene registration are claimed."
 */
export const start = defineTask<"start", typeof languages>(
{
  "id": "e806c429-5601-4d33-a000-00000000001c",
  "slug": "start",
  "type": "questTask",
  "scene": questScene,
});

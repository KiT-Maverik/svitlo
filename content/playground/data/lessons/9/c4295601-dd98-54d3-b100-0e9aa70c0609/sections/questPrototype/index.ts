import { defineQuestSection } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";
import { stages } from "./stages";
import { tasks } from "./tasks";

// TODO (BLOCKER): Implement and test Quest Section runtime/playback in Lesson and Episode or remove it from publication after review; current support is Build-only.
export const questPrototype = defineQuestSection<"questPrototype", typeof stages, typeof tasks, typeof languages>(
{
  "id": "e806c429-5601-4d33-a000-00000000001e",
  "slug": "questPrototype",
  "type": "quest",
  "params": {},
  "locale": {
    "title": {
      "en": "Experimental light-path workspace",
    },
    "navigationLabel": {
      "en": "Quest prototype",
    },
  },
  stages,
  tasks,
});

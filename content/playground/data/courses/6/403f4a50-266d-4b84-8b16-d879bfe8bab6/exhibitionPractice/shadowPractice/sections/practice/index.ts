import type { howLightMoves } from "#lessonsData/c/d3048d21-8690-5255-b62c-984c69ac272c/index";
import { task } from "./task";
type SectionPatch = Parameters<typeof howLightMoves.practice.build.overrides<{}>>[0];

export const practice = {"params": {"skippable": false}, task} satisfies SectionPatch;

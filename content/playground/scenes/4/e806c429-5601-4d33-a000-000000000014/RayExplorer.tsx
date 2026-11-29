'use client';

import type { ContentBlock_Scene_Data } from '@svitlo/engine/runtime';
import styles from './RayExplorer.module.css';

export type RayExplorerProps = {
  locales: ContentBlock_Scene_Data['locale']['value'];
};

/*
 * TODO (BLOCKER): Implement and accessibly test the reviewed Scene e806c429-5601-4d33-a000-000000000014 before release; remove this temporary brief only after implementation is verified.
 *
 * Purpose: Independent, non-scored near-transfer: predict what happens when the card first intersects the lower ray, diagnose a bent-ray misconception and classify new unlabelled outlines from centre-to-boundary evidence rather than answer-bearing labels.
 *
 * Specification: Independent ungraded near-transfer after the guided Gallery, not a repeat of its middle/upper demonstration. Use a deterministic illustrative three-ray model: a point lamp facing a screen, with a card initially crossing the LOWER path (neither the Gallery's initial middle path nor its upper worked prediction). State is { cardPosition: 'lower' | 'middle', prediction: 'lower' | 'middle' | null, revealed: boolean, selectedOutline: 'A' | 'B' | null }. Initial state is cardPosition='lower', prediction=null, revealed=false, selectedOutline=null. Before prediction, show an intelligible lamp/card/screen configuration, but not traced shaded-band answer highlights. Offer 'Lower screen region' and 'Middle screen region'; on Reveal, identify the stopped path and still-clear paths, compare the choice using localized matches/reconsider/bentRay explanations, and allow retry without scoring. 'Change card position' toggles lower↔middle and clears old light-path prediction and explanation; Reset clears both challenges and any revealed feedback. The screen-band illustration is a deliberately simplified qualitative model, never a claim about real shadow size or outline. Then independently present two NEW, unlabelled outlines with marked centres: visual A is a slightly elongated rotated oval and visual B is a smaller rotated circle. Neither displays its category or answer before choice. Provide an equally usable text path with neutral centre-to-boundary measurements along four matching directions: A [3,4,3,4] units, B [2.5,2.5,2.5,2.5] units. Prompt A/B classification first, then separately reveal transfer.correct or transfer.reconsider with causal reasoning and the distinction between finite samples and a complete all-direction circle rule. Do not label A as an oval or B as a circle in learner-visible prompt/description/controls before a response; existing Circle/Oval controls, if retained for inspection, belong after the independent attempt. Keep localised, native keyboard/touch input, visible focus and screen-reader live updates, reduced-motion behaviour, screen-region descriptions, equivalent nonvisual attempt/reveal/retry order, offline operation and no drag-only path. Do not record mastery or Question Bank evidence. English is authored now; Ukrainian requires genuine later translation. This is an editorial Scene specification, not a claim that a runtime Scene exists.
 */
export function RayExplorer({ locales }: RayExplorerProps) {
  void locales;
  return <section className={styles.root} aria-hidden="true" />;
}

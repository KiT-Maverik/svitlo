'use client';

import type { ContentBlock_Scene_Data } from '@svitlo/engine/runtime';
import styles from './ExploreSlide.module.css';

export type ExploreSlideProps = {
  locales: ContentBlock_Scene_Data['locale']['value'];
};

/*
 * TODO (BLOCKER): Implement and accessibly test the reviewed Scene e806c429-5601-4d33-a000-000000000007 before release; remove this temporary brief only after implementation is verified.
 *
 * Purpose: Guided manipulation of a transparent three-ray example, with just-in-time explanation of blocked versus clear paths, followed by the fixed circle/oval radial-distance comparison; this is the supported example, not the independent practice challenge.
 *
 * Specification: Carousel concept demonstration. Use a deterministic illustrative three-ray model from a point lamp through the vicinity of an opaque card toward a screen, without claiming quantitative geometric optics. State is { cardPosition: 'middle' | 'upper', prediction: 'middle' | 'upper' | null, revealed: boolean, selectedOutline: 'circle' | 'oval' | null }. Initial state has cardPosition='middle', prediction=null, revealed=false, selectedOutline=null. The middle position intercepts the model's middle direct ray, shading the middle screen band; the upper position intercepts its upper direct ray, shading the upper band; the other illustrated rays remain clear. Provide two labelled prediction choices ('Middle region' and 'Upper region'). 'Move card' toggles middle/upper and clears stale prediction/reveal; announce the new card position and changed light path. 'Show explanation' first requests a choice if none is selected; after a choice it explains the physically causal relation, differentiating blocked and unblocked rays and comparing the learner's prediction, without scoring. 'Reset' restores all initial state, controls and announcements. Separately allow selection of Circle/Oval: a circle's boundary has equal centre-to-edge distances, whereas an elongated oval's vary, with explicit text feedback on both. Expose full localized controls, a neutral pre-reveal text-only prediction in staticEquivalent, separate after-choice explanatory feedback for both ray and outline responses, screen-region description, focus and live-region updates; native keyboard/touch controls, no drag-only operation, reduced motion, deterministic offline assets, no network. Exact screen-band mappings are *illustrative* simplified cases; no statement that real projected shadows always copy an object's shape. The learner may reveal the relation directly after selecting a predicted screen region; this slide models direct ray obstruction and then independently contrasts circle and oval outlines. No completion or score is recorded. Implement a local, unregistered Scene only after Stage 6.3 authorization; this editorial specification is not a playable runtime Scene. Instructional progression: first invite a low-stakes prediction while the rays and obstacle are visible; on Reveal trace the intercepted ray and the still-clear paths, explicitly correct a bent-ray or whole-screen-dark misconception using the localized bentRay feedback, and model how equal centre-to-boundary distances distinguish the labelled circle from the oval. The later Practice Scene must instead use a changed card configuration and previously unseen unlabelled outlines.
 */
export function ExploreSlide({ locales }: ExploreSlideProps) {
  void locales;
  return <section className={styles.root} aria-hidden="true" />;
}

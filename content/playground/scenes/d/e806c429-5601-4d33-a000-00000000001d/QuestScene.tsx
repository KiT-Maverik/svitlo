'use client';

import type { ContentBlock_Scene_Data } from '@svitlo/engine/runtime';
import styles from './QuestScene.module.css';

export type QuestSceneProps = {
  locales: ContentBlock_Scene_Data['locale']['value'];
};

/*
 * TODO (BLOCKER): Implement and accessibly test the reviewed Scene e806c429-5601-4d33-a000-00000000001d before release; remove this temporary brief only after implementation is verified.
 *
 * Purpose: A build-only Quest Task prototype of error diagnosis: compare two light arrangements and explain why a ray cannot bend around an opaque card; separately revisit the rotated-oval test. It does not duplicate the required Lesson practice or confer mastery.
 *
 * Specification: Build-only Quest Task start. Use a deterministic illustrative three-ray model from a point lamp through the vicinity of an opaque card toward a screen, without claiming quantitative geometric optics. State is { cardPosition: 'middle' | 'upper', prediction: 'middle' | 'upper' | null, revealed: boolean, selectedOutline: 'circle' | 'oval' | null }. Initial state has cardPosition='middle', prediction=null, revealed=false, selectedOutline=null. The middle position intercepts the model's middle direct ray, shading the middle screen band; the upper position intercepts its upper direct ray, shading the upper band; the other illustrated rays remain clear. Provide two labelled prediction choices ('Middle region' and 'Upper region'). 'Move card' toggles middle/upper and clears stale prediction/reveal; announce the new card position and changed light path. 'Show explanation' first requests a choice if none is selected; after a choice it explains the physically causal relation, differentiating blocked and unblocked rays and comparing the learner's prediction, without scoring. 'Reset' restores all initial state, controls and announcements. Separately allow selection of Circle/Oval: a circle's boundary has equal centre-to-edge distances, whereas an elongated oval's vary, with explicit text feedback on both. Expose full localized controls, static-equivalent explanation, screen-region description, focus and live-region updates; native keyboard/touch controls, no drag-only operation, reduced motion, deterministic offline assets, no network. Exact screen-band mappings are *illustrative* simplified cases; no statement that real projected shadows always copy an object's shape. The same ungraded model is proposed as the single Task Scene, with Reset and learner-controlled retry. No Task completion, branching or Lesson runtime navigation is claimed: Quest controller/renderer and Scene registration remain separately blocked. Implement a local, unregistered Scene only after Stage 6.3 authorization; this editorial specification is not a playable runtime Scene. Distinct future-learning intent: unlike the guided Gallery and unscored Practice, this nonpublishable experimental Quest task would ask a learner to diagnose an erroneous claim ('the blocked ray bends around the card') when comparing two model positions, using an explanatory correction and a chance to revise before any reveal. It would also invite an explanation of why rotating an oval cannot change unequal centre-to-boundary distances. The Stage/Task flow is only a design proposal; do not gate present Lesson progression on it. Present diagnosis.prompt verbatim as a distinct misconception check, with diagnosis.choiceReject and diagnosis.choiceAccept choices before feedback. Explain using diagnosis.correct or diagnosis.reconsider and permit diagnosis.retry without grading. The static text-only route must present the neutral task and diagnosis question before a learner attempt, with explanatory feedback separately activated on request; never show its answer in the always-visible prompt.
 */
export function QuestScene({ locales }: QuestSceneProps) {
  void locales;
  return <section className={styles.root} aria-hidden="true" />;
}

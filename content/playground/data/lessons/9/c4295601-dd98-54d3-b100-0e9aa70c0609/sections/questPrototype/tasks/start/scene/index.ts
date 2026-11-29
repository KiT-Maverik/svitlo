import { defineScene } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

// TODO (BLOCKER): Implement and register Scene e806c429-5601-4d33-a000-00000000001d before production; Draft Preview may use SceneStub.
export const questScene = defineScene<"questScene", typeof languages>(
  {
  "id": "e806c429-5601-4d33-a000-00000000001d",
  "slug": "questScene",
  "type": "scene",
  "params": {},
  "locale": {
    "value": {
      "heading": {
        "en": "Explore an opaque card and circular outlines"
      },
      "predict": {
        "en": "Predict the shaded area"
      },
      "move": {
        "en": "Move card"
      },
      "reveal": {
        "en": "Show explanation"
      },
      "reset": {
        "en": "Reset"
      },
      "circle": {
        "en": "Circle"
      },
      "oval": {
        "en": "Oval"
      },
      "feedback": {
        "blocked": {
          "en": "A direct ray stops at the card."
        },
        "clear": {
          "en": "An unblocked direct ray reaches the screen."
        },
        "predictFirst": {
          "en": "Choose a screen region before showing the explanation."
        },
        "matches": {
          "en": "The chosen region receives less direct light because the card blocks that straight path."
        },
        "reconsider": {
          "en": "Compare the chosen region with the interrupted straight ray; an unblocked ray still illuminates its screen region."
        },
        "circle": {
          "en": "Circle: every boundary point is the same distance from its centre."
        },
        "oval": {
          "en": "Oval: centre-to-boundary distances vary; a round-looking outline is not necessarily a circle."
        }
      },
      "choices": {
        "middle": {
          "en": "Middle screen region"
        },
        "upper": {
          "en": "Upper screen region"
        }
      },
      "cardPosition": {
        "middle": {
          "en": "The card intersects the middle ray."
        },
        "upper": {
          "en": "The card intersects the upper ray."
        }
      },
      "staticEquivalent": {
        "en": "Text-only Quest Task (before reveal): a small lamp is on the left of a screen, with an opaque card crossing one of three illustrated straight paths. Predict which screen region loses direct light when the card moves upward. Then consider a claim that the blocked ray bends around the card and reaches the screen anyway. Decide if that claim is correct before choosing Show explanation. Finally compare an elongated outline and a circle using centre-to-boundary distances. Reveal feedback only after a learner response, with retry/reset."
      },
      "diagnosis": {
        "prompt": {
          "en": "A learner claims: 'The ray blocked by the opaque card bends around the card and still reaches the screen.' Do you agree? Choose before showing the explanation."
        },
        "choiceReject": {
          "en": "Disagree"
        },
        "choiceAccept": {
          "en": "Agree"
        },
        "correct": {
          "en": "Correct. In this straight-ray model the interrupted ray ends at the opaque card; only rays that miss the card reach the screen. Trace one clear ray to explain why the whole screen does not become dark."
        },
        "reconsider": {
          "en": "The card does not bend the ray around itself. Trace its original straight path: it meets the card and stops. Compare it with a ray that misses the card, then try again."
        },
        "retry": {
          "en": "Try the claim again"
        }
      }
    }
  }
},
);
/*
 * TODO (BLOCKER): Remove the temporary Scene specification after this content item is implemented and verified.
 *
 * # purpose
 *
 * A build-only Quest Task prototype of error diagnosis: compare two light arrangements and explain why a ray cannot bend around an opaque card; separately revisit the rotated-oval test. It does not duplicate the required Lesson practice or confer mastery.
 *
 * # specification
 *
 * Build-only Quest Task start. Use a deterministic illustrative three-ray model from a point lamp through the vicinity of an opaque card toward a screen, without claiming quantitative geometric optics. State is { cardPosition: 'middle' | 'upper', prediction: 'middle' | 'upper' | null, revealed: boolean, selectedOutline: 'circle' | 'oval' | null }. Initial state has cardPosition='middle', prediction=null, revealed=false, selectedOutline=null. The middle position intercepts the model's middle direct ray, shading the middle screen band; the upper position intercepts its upper direct ray, shading the upper band; the other illustrated rays remain clear. Provide two labelled prediction choices ('Middle region' and 'Upper region'). 'Move card' toggles middle/upper and clears stale prediction/reveal; announce the new card position and changed light path. 'Show explanation' first requests a choice if none is selected; after a choice it explains the physically causal relation, differentiating blocked and unblocked rays and comparing the learner's prediction, without scoring. 'Reset' restores all initial state, controls and announcements. Separately allow selection of Circle/Oval: a circle's boundary has equal centre-to-edge distances, whereas an elongated oval's vary, with explicit text feedback on both. Expose full localized controls, static-equivalent explanation, screen-region description, focus and live-region updates; native keyboard/touch controls, no drag-only operation, reduced motion, deterministic offline assets, no network. Exact screen-band mappings are *illustrative* simplified cases; no statement that real projected shadows always copy an object's shape. The same ungraded model is proposed as the single Task Scene, with Reset and learner-controlled retry. No Task completion, branching or Lesson runtime navigation is claimed: Quest controller/renderer and Scene registration remain separately blocked. Implement a local, unregistered Scene only after Stage 6.3 authorization; this editorial specification is not a playable runtime Scene. Distinct future-learning intent: unlike the guided Gallery and unscored Practice, this nonpublishable experimental Quest task would ask a learner to diagnose an erroneous claim ('the blocked ray bends around the card') when comparing two model positions, using an explanatory correction and a chance to revise before any reveal. It would also invite an explanation of why rotating an oval cannot change unequal centre-to-boundary distances. The Stage/Task flow is only a design proposal; do not gate present Lesson progression on it. Present diagnosis.prompt verbatim as a distinct misconception check, with diagnosis.choiceReject and diagnosis.choiceAccept choices before feedback. Explain using diagnosis.correct or diagnosis.reconsider and permit diagnosis.retry without grading. The static text-only route must present the neutral task and diagnosis question before a learner attempt, with explanatory feedback separately activated on request; never show its answer in the always-visible prompt.
 */

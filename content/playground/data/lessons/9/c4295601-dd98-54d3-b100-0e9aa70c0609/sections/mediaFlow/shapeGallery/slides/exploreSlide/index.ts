import { defineScene } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

// TODO (BLOCKER): Implement and register Scene e806c429-5601-4d33-a000-000000000007 before production; Draft Preview may use SceneStub.
export const exploreSlide = defineScene<"exploreSlide", typeof languages>(
  {
  "id": "e806c429-5601-4d33-a000-000000000007",
  "slug": "exploreSlide",
  "type": "scene",
  "params": {},
  "locale": {
    "value": {
      "heading": {
        "en": "Guided model: follow the blocked ray"
      },
      "predict": {
        "en": "Guided prediction: where will light be blocked?"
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
        },
        "bentRay": {
          "en": "A blocked ray ends at the card; it does not curve around the obstacle to reach another screen region."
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
        "en": "Text-only guided prediction, before Show explanation: imagine a small lamp shining along three straight paths toward the upper, middle and lower bands of a screen. An opaque card is positioned across the middle path. Predict which screen band will lose direct light, and choose Middle or Upper. Next, move the card to the upper path and predict which band will become shaded and which will receive light again. Only after making a choice, activate Show explanation for the blocked-versus-clear-ray reasoning; Reset lets you try again. Separately compare the labelled circle and elongated oval by their centre-to-boundary distances, choosing an outline to receive explanatory feedback. This simplified three-ray illustration does not show the exact size or shape of a real shadow."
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
 * Guided manipulation of a transparent three-ray example, with just-in-time explanation of blocked versus clear paths, followed by the fixed circle/oval radial-distance comparison; this is the supported example, not the independent practice challenge.
 *
 * # specification
 *
 * Carousel concept demonstration. Use a deterministic illustrative three-ray model from a point lamp through the vicinity of an opaque card toward a screen, without claiming quantitative geometric optics. State is { cardPosition: 'middle' | 'upper', prediction: 'middle' | 'upper' | null, revealed: boolean, selectedOutline: 'circle' | 'oval' | null }. Initial state has cardPosition='middle', prediction=null, revealed=false, selectedOutline=null. The middle position intercepts the model's middle direct ray, shading the middle screen band; the upper position intercepts its upper direct ray, shading the upper band; the other illustrated rays remain clear. Provide two labelled prediction choices ('Middle region' and 'Upper region'). 'Move card' toggles middle/upper and clears stale prediction/reveal; announce the new card position and changed light path. 'Show explanation' first requests a choice if none is selected; after a choice it explains the physically causal relation, differentiating blocked and unblocked rays and comparing the learner's prediction, without scoring. 'Reset' restores all initial state, controls and announcements. Separately allow selection of Circle/Oval: a circle's boundary has equal centre-to-edge distances, whereas an elongated oval's vary, with explicit text feedback on both. Expose full localized controls, a neutral pre-reveal text-only prediction in staticEquivalent, separate after-choice explanatory feedback for both ray and outline responses, screen-region description, focus and live-region updates; native keyboard/touch controls, no drag-only operation, reduced motion, deterministic offline assets, no network. Exact screen-band mappings are *illustrative* simplified cases; no statement that real projected shadows always copy an object's shape. The learner may reveal the relation directly after selecting a predicted screen region; this slide models direct ray obstruction and then independently contrasts circle and oval outlines. No completion or score is recorded. Implement a local, unregistered Scene only after Stage 6.3 authorization; this editorial specification is not a playable runtime Scene. Instructional progression: first invite a low-stakes prediction while the rays and obstacle are visible; on Reveal trace the intercepted ray and the still-clear paths, explicitly correct a bent-ray or whole-screen-dark misconception using the localized bentRay feedback, and model how equal centre-to-boundary distances distinguish the labelled circle from the oval. The later Practice Scene must instead use a changed card configuration and previously unseen unlabelled outlines.
 */

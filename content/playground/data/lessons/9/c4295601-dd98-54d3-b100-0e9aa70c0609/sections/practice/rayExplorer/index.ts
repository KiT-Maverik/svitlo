import { defineScene } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

// TODO (BLOCKER): Implement and register Scene e806c429-5601-4d33-a000-000000000014 before production; Draft Preview may use SceneStub.
export const rayExplorer = defineScene<"rayExplorer", typeof languages>(
  {
  "id": "e806c429-5601-4d33-a000-000000000014",
  "slug": "rayExplorer",
  "type": "scene",
  "params": {},
  "locale": {
    "value": {
      "heading": {
        "en": "Independent challenge: a lower light path and unfamiliar outlines"
      },
      "predict": {
        "en": "Predict which region loses direct light"
      },
      "move": {
        "en": "Change the card position"
      },
      "reveal": {
        "en": "Check my reasoning"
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
          "en": "Correct: the card stops the ray aimed at that screen region, while the other paths stay clear. Which path changed when the card moved?"
        },
        "reconsider": {
          "en": "Find the card first, then trace the straight ray that meets it. The blocked ray stops; rays that miss the card still illuminate their screen regions. Try again before revealing."
        },
        "circle": {
          "en": "Circle: every boundary point is the same distance from its centre."
        },
        "oval": {
          "en": "Oval: centre-to-boundary distances vary; a round-looking outline is not necessarily a circle."
        },
        "bentRay": {
          "en": "The intercepted ray cannot bend around the card. Trace the direct path from lamp to screen and find where it stops."
        }
      },
      "choices": {
        "middle": {
          "en": "Middle screen region"
        },
        "lower": {
          "en": "Lower screen region"
        }
      },
      "cardPosition": {
        "middle": {
          "en": "The card intersects the middle direct ray."
        },
        "lower": {
          "en": "The card is low in the lamp-to-screen gap and intercepts the lowest illustrated direct ray."
        }
      },
      "staticEquivalent": {
        "en": "Text-only practice (choose before revealing explanations): a point lamp faces a screen, with three straight paths toward upper, middle and lower screen bands. A small opaque card is placed low, crossing the lowest illustrated path while the other two paths miss it. Choose which screen band loses direct light: lower or middle. Then compare two previously unseen, unlabelled closed outlines with marked centres. Outline A has four sampled centre-to-edge measurements of 3, 4, 3 and 4 units along equally spaced directions; outline B has 2.5, 2.5, 2.5 and 2.5 units along those directions. Which outline better matches a circle, and why? Choose before opening the separately activated explanation; you can revise and reset both responses. Four measurements alone do not prove the shape of an arbitrary curve."
      },
      "transfer": {
        "heading": {
          "en": "New case: recognize the circle without labels"
        },
        "prompt": {
          "en": "These two previously unseen outlines are marked A and B. Compare their centre-to-boundary measurements, then choose which outline best fits the circle rule. Explain your reasoning before revealing the full explanation."
        },
        "choiceA": {
          "en": "Outline A"
        },
        "choiceB": {
          "en": "Outline B"
        },
        "descriptionA": {
          "en": "Outline A is a smooth, closed outline with a marked centre, turned on the page. Four centre-to-boundary measurements along equally spaced indicated directions are 3, 4, 3 and 4 units."
        },
        "descriptionB": {
          "en": "Outline B is a smooth, closed outline with a marked centre, smaller and turned on the page. Four centre-to-boundary measurements along the same indicated directions are 2.5, 2.5, 2.5 and 2.5 units."
        },
        "correct": {
          "en": "B is a circle in this model: its complete boundary keeps the same distance from its centre in every direction, as these measurements suggest. A is an oval: its distances vary by direction. Several matching samples alone would not prove that an arbitrary unknown outline is exactly circular."
        },
        "reconsider": {
          "en": "Compare the numbers before naming a shape: A changes between 3 and 4 units, and rotation cannot remove that difference. B has matching distances in the sampled directions. Try B, and explain why the full centre-to-boundary rule, not visual roundness or a few samples alone, decides the classification."
        },
        "reset": {
          "en": "Try both challenges again"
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
 * Independent, non-scored near-transfer: predict what happens when the card first intersects the lower ray, diagnose a bent-ray misconception and classify new unlabelled outlines from centre-to-boundary evidence rather than answer-bearing labels.
 *
 * # specification
 *
 * Independent ungraded near-transfer after the guided Gallery, not a repeat of its middle/upper demonstration. Use a deterministic illustrative three-ray model: a point lamp facing a screen, with a card initially crossing the LOWER path (neither the Gallery's initial middle path nor its upper worked prediction). State is { cardPosition: 'lower' | 'middle', prediction: 'lower' | 'middle' | null, revealed: boolean, selectedOutline: 'A' | 'B' | null }. Initial state is cardPosition='lower', prediction=null, revealed=false, selectedOutline=null. Before prediction, show an intelligible lamp/card/screen configuration, but not traced shaded-band answer highlights. Offer 'Lower screen region' and 'Middle screen region'; on Reveal, identify the stopped path and still-clear paths, compare the choice using localized matches/reconsider/bentRay explanations, and allow retry without scoring. 'Change card position' toggles lower↔middle and clears old light-path prediction and explanation; Reset clears both challenges and any revealed feedback. The screen-band illustration is a deliberately simplified qualitative model, never a claim about real shadow size or outline. Then independently present two NEW, unlabelled outlines with marked centres: visual A is a slightly elongated rotated oval and visual B is a smaller rotated circle. Neither displays its category or answer before choice. Provide an equally usable text path with neutral centre-to-boundary measurements along four matching directions: A [3,4,3,4] units, B [2.5,2.5,2.5,2.5] units. Prompt A/B classification first, then separately reveal transfer.correct or transfer.reconsider with causal reasoning and the distinction between finite samples and a complete all-direction circle rule. Do not label A as an oval or B as a circle in learner-visible prompt/description/controls before a response; existing Circle/Oval controls, if retained for inspection, belong after the independent attempt. Keep localised, native keyboard/touch input, visible focus and screen-reader live updates, reduced-motion behaviour, screen-region descriptions, equivalent nonvisual attempt/reveal/retry order, offline operation and no drag-only path. Do not record mastery or Question Bank evidence. English is authored now; Ukrainian requires genuine later translation. This is an editorial Scene specification, not a claim that a runtime Scene exists.
 */

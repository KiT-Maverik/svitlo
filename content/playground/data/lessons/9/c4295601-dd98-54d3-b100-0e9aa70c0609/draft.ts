// Lesson Stage 2 — Educational Screenwriter E2E source, extended directly from the approved Stage 1 object.
// All planned media/Scenes, independent bank selections and the Build-only Quest remain unmaterialized and nonpublishable.
// The prior E2E candidate is preserved in Git at 151b60dfa9381a53c0c38bf4656373a0a6748467; this revision retains Stage 1 methodology exactly.
import type { LessonWorkflowStage2 } from '@svitlo/engine/build';

export default {
  "config": {
    "id": "c4295601-dd98-54d3-b100-0e9aa70c0609",
    "type": "lesson",
    "slug": "combinedPractice",
    "skills": [
      "00000000-0000-4000-8000-000000000015",
      "00000000-0000-4000-8000-000000000008"
    ],
    "locale": {
      "title": {
        "en": "Light and shape observations"
      }
    },
    "params": {
      "age": {
        "min": 12,
        "max": 16
      },
      "quizRequiredForCompletion": true,
      "sections": {
        "allowNavigation": true,
        "allowSkipping": false,
        "showIndexes": true
      }
    },
    "children": [
      "concepts",
      "mediaFlow",
      "codeModel",
      "practice",
      "questPrototype",
      "flashcardsRecall",
      "quizCheck"
    ],
    "concepts": {
      "config": {
        "id": "e806c429-5601-4d33-a000-000000000004",
        "slug": "concepts",
        "type": "content",
        "params": {},
        "locale": {
          "title": {
            "en": "Light paths and circular outlines"
          },
          "navigationLabel": {
            "en": "Light paths and circular outlines"
          }
        },
        "children": [
          "principle",
          "circleRule",
          "rayDiagram"
        ],
        "principle": {
          "config": {
            "id": "e806c429-5601-4d33-a000-000000000001",
            "slug": "principle",
            "type": "text",
            "params": {},
            "locale": {
              "value": {
                "en": "Before reading on, recall: how does light travel through uniform air, and what makes a circular outline different from an oval? Say or think of your answers, then compare them with the explanations below. Begin with a small lamp and a screen. Before adding an obstacle, imagine three straight paths from the lamp to the upper, middle and lower parts of the screen. Now place an opaque card across the middle path. Worked example: the middle ray ends at the card, so the corresponding screen region loses direct light. The upper and lower rays still reach their regions; the card does not turn off the lamp or shade the whole screen. A ray blocked by the card does not bend around it. Predict what changes if the card is moved upward across the upper path: in this deliberately simplified three-ray model the upper region becomes shaded and the middle path becomes clear. A real shadow involves many paths, so its position, size and outline depend on the source, obstacle and screen positions; the shadow need not copy the obstacle's outline."
              }
            }
          },
          "production": {
            "purpose": "Introduce direct straight rays in a uniform medium and why an opaque card causes a shadow on the screen."
          }
        },
        "circleRule": {
          "config": {
            "id": "e806c429-5601-4d33-a000-000000000002",
            "slug": "circleRule",
            "type": "markdown",
            "params": {},
            "locale": {
              "value": {
                "en": "**Circle test:** choose its centre and compare the distance to different points around the curved boundary. For a circle, those distances are equal in *every* direction. **Worked contrast:** resizing or rotating a circle leaves that rule intact. An elongated oval can look almost circular, but a centre-to-side distance and a centre-to-top distance differ; turning the oval does not fix that. A rounded square also fails the circle test even if its corners are smooth. **Try before the next model:** would a tiny rotated circle still be a circle? Would a slightly stretched oval become a circle when turned sideways? Explain each using distances, not colour, orientation or the word 'round'."
              }
            }
          },
          "production": {
            "purpose": "Define a circle by equal centre-to-boundary distances, with a contrasting oval and a no-formal-proof explanation."
          }
        },
        "rayDiagram": {
          "config": {
            "id": "e806c429-5601-4d33-a000-000000000003",
            "slug": "rayDiagram",
            "type": "image",
            "params": {
              "width": 960,
              "height": 600,
              "objectFit": "contain"
            },
            "locale": {
              "alt": {
                "en": "From left to right, a point lamp shines toward a rectangular screen. A vertical opaque card between them intercepts some straight rays, which stop at the card. The blocked paths leave a shaded region on the screen while rays passing around the card continue to illuminate other regions."
              },
              "caption": {
                "en": "A lamp sends straight rays toward a screen; an opaque card stops some rays and produces a shaded area."
              },
              "fallback": {
                "offline": {
                  "en": "From left to right, a point lamp shines toward a rectangular screen. A vertical opaque card between them intercepts some straight rays, which stop at the card. The blocked paths leave a shaded region on the screen while rays passing around the card continue to illuminate other regions."
                },
                "unavailable": {
                  "en": "From left to right, a point lamp shines toward a rectangular screen. A vertical opaque card between them intercepts some straight rays, which stop at the card. The blocked paths leave a shaded region on the screen while rays passing around the card continue to illuminate other regions."
                }
              }
            }
          },
          "production": {
            "purpose": "Help learners follow blocked and unblocked rays to predict which part of the screen is shadowed.",
            "prompt": "High-contrast flat educational diagram at 960 by 600 pixels: a small point lamp on the left, an opaque vertical card at the center and a rectangular screen to the right. Draw several straight rays; the ones intercepted by the card visibly stop there, and the unlit screen area is hatched while unblocked rays still reach the screen. No embedded writing, tiny symbols, clutter, 3D perspective or flashing.",
            "specification": "Produce a high-contrast local WebP at 960×600 without embedded words; retain adjacent description and offline alternative."
          }
        }
      },
      "production": {
        "purpose": "Teach the direct-ray blocked-versus-clear mechanism with a worked and shifted-card prediction, explicitly reject bent rays and full-screen darkness, then teach a robust equal-distance rule for recognizing circles despite orientation and misleading rounded shapes."
      }
    },
    "mediaFlow": {
      "config": {
        "id": "e806c429-5601-4d33-a000-00000000000c",
        "slug": "mediaFlow",
        "type": "learningFlow",
        "params": {},
        "locale": {
          "title": {
            "en": "Observe and compare"
          },
          "navigationLabel": {
            "en": "Observe and compare"
          }
        },
        "children": [
          "rayVideo",
          "rayCaptions",
          "externalLink",
          "rayNarration",
          "shapeGallery"
        ],
        "rayVideo": {
          "config": {
            "id": "e806c429-5601-4d33-a000-000000000008",
            "slug": "rayVideo",
            "type": "video",
            "params": {},
            "locale": {
              "title": {
                "en": "Watch the first three seconds, pause to predict which screen band darkens, then resume to check"
              },
              "label": {
                "en": "Watch the opening light paths, pause near 00:03 before the approaching card crosses the middle ray, predict the result, and resume"
              },
              "fallback": {
                "offline": {
                  "en": "First, the lamp shines straight rays onto the screen. Next, a vertical opaque card is placed between lamp and screen and intercepts some of those rays. Finally, the region that no longer receives the blocked direct rays becomes shaded, while unobstructed rays still light the remaining screen. The shadow's position depends on the lamp, card and screen positions."
                },
                "unavailable": {
                  "en": "First, the lamp shines straight rays onto the screen. Next, a vertical opaque card is placed between lamp and screen and intercepts some of those rays. Finally, the region that no longer receives the blocked direct rays becomes shaded, while unobstructed rays still light the remaining screen. The shadow's position depends on the lamp, card and screen positions."
                },
                "playbackError": {
                  "en": "First, the lamp shines straight rays onto the screen. Next, a vertical opaque card is placed between lamp and screen and intercepts some of those rays. Finally, the region that no longer receives the blocked direct rays becomes shaded, while unobstructed rays still light the remaining screen. The shadow's position depends on the lamp, card and screen positions."
                }
              }
            }
          },
          "production": {
            "purpose": "One paced visual worked observation: notice direct rays before and after the card is inserted, make a prediction, and check it against the resulting shadow.",
            "specification": "Create the approved silent 720p local MP4 and WebP poster: three clearly separated learner-observable stages, lamp rays reaching a screen, insertion of an opaque vertical card, and a resulting shaded screen region with unchanged clear rays. Match the 0–3/3–6/6–9-second storyboard; no fast motion, baked-in text, false object-outline shadow equivalence or network asset. There is currently NO synchronized video-caption track in UI Kit: a separate standalone WebVTT link and the explicit English narrative in video fallback must communicate the same sequence for screen-reader, offline, low-device and playback-failure cases. The narrated Audio description is an additional visible text equivalent; do not claim the media exists before resource production. Show the card approaching the middle ray on a neutral WebP poster and during the opening segment without highlighting the eventual shadow. The visible title asks for a prediction: watch the first three seconds, use the player's pause control near 00:03 while the card has not yet blocked the ray, predict which screen band will lose direct light, then resume to check. Keep a clearly identifiable pre-obstruction frame around 00:03; there is no claimed automatic pause. A learner unable to pause precisely can still make the prediction from the poster and compare it with the result after viewing. This is a guided observation, not a Quiz, and must not force watching multiple equivalents.",
            "storyboard": "0–3 seconds: lamp rays reach the screen while the opaque card approaches, aligned with the middle ray but not yet blocking it; retain a clear pre-obstruction frame near 00:03 for a voluntary learner pause. 3–6 seconds: card crosses and intercepts the middle ray. 6–9 seconds: reveal the shaded middle screen band and still-clear upper/lower rays.",
            "hasSpeech": false
          }
        },
        "rayCaptions": {
          "config": {
            "id": "e806c429-5601-4d33-a000-000000000009",
            "slug": "rayCaptions",
            "type": "subtitles",
            "params": {},
            "locale": {}
          },
          "production": {
            "purpose": "Provide a time-coded English description of the silent demonstration as a standalone WebVTT learning resource; synchronized captions require separate runtime support.",
            "specification": "Produce local UTF-8 English WebVTT with cues 00:00:00.000–00:00:03.000 'Light travels directly to the screen'; 00:00:03.000–00:00:06.000 'The opaque card enters'; 00:00:06.000–00:00:09.000 'Behind the card the screen receives no direct rays'. All cues must have adjacent text; UI Kit currently links VTT separately rather than syncing to a player."
          }
        },
        "externalLink": {
          "config": {
            "id": "e806c429-5601-4d33-a000-00000000000a",
            "slug": "externalLink",
            "type": "youtube",
            "params": {
              "mode": "link"
            },
            "locale": {
              "title": {
                "en": "Optional external demonstration"
              },
              "label": {
                "en": "Open a vetted ray demonstration"
              },
              "fallback": {
                "offline": {
                  "en": "Use the bundled ray diagram and text."
                },
                "unavailable": {
                  "en": "Explore the bundled straight-ray diagram and accompanying explanation instead."
                }
              }
            }
          },
          "production": {
            "purpose": "Offer an optional vetted second demonstration of opaque obstruction, never the sole evidence or offline path.",
            "specification": "Only after verification select an age-appropriate captioned, licensed video of direct straight rays and shadows. Do not fabricate a URL. Confirm accessibility/privacy and provide complete equivalent local explanation."
          }
        },
        "rayNarration": {
          "config": {
            "id": "e806c429-5601-4d33-a000-00000000000b",
            "slug": "rayNarration",
            "type": "audio",
            "params": {},
            "locale": {
              "title": {
                "en": "Spoken light and shape explanation"
              },
              "description": {
                "en": "A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not."
              },
              "fallback": {
                "offline": {
                  "en": "A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not."
                },
                "unavailable": {
                  "en": "A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not."
                },
                "playbackError": {
                  "en": "A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not."
                }
              }
            }
          },
          "production": {
            "purpose": "Spoken alternative for the model.",
            "specification": "Record a locally bundled, clean English narration with no music; the complete text appears visibly in the Audio description.",
            "script": "A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not.",
            "hasSpeech": true
          }
        },
        "shapeGallery": {
          "config": {
            "id": "e806c429-5601-4d33-a000-000000000005",
            "slug": "shapeGallery",
            "type": "carousel",
            "params": {
              "aspectRatio": 1.6,
              "loop": false,
              "autoplay": false,
              "showArrows": true,
              "showIndicators": true
            },
            "locale": {
              "title": {
                "en": "Diagram and interactive model"
              }
            },
            "children": [
              "circleComparison",
              "exploreSlide"
            ],
            "circleComparison": {
              "config": {
                "id": "e806c429-5601-4d33-a000-000000000006",
                "slug": "circleComparison",
                "type": "image",
                "params": {
                  "width": 960,
                  "height": 600,
                  "objectFit": "contain"
                },
                "locale": {
                  "alt": {
                    "en": "Left: a circle with a centre point and two equal-length line segments from the centre to its boundary. Right: an elongated oval with a centre point and visibly unequal centre-to-boundary distances. Rotation and colour do not change which outline is a circle."
                  },
                  "caption": {
                    "en": "Side-by-side circular and elongated oval outlines showing equal and unequal centre-to-boundary distances."
                  },
                  "fallback": {
                    "offline": {
                      "en": "Left: a circle with a centre point and two equal-length line segments from the centre to its boundary. Right: an elongated oval with a centre point and visibly unequal centre-to-boundary distances. Rotation and colour do not change which outline is a circle."
                    },
                    "unavailable": {
                      "en": "Left: a circle with a centre point and two equal-length line segments from the centre to its boundary. Right: an elongated oval with a centre point and visibly unequal centre-to-boundary distances. Rotation and colour do not change which outline is a circle."
                    }
                  }
                }
              },
              "production": {
                "purpose": "Distinguish equal-distance circle radii from varying-distance oval radii in a side-by-side diagram.",
                "prompt": "Two large shapes side by side against a neutral background: on the left a precise circular outline with a centre dot and two equal-length radial guide segments; on the right an elongated oval with a centre dot and visibly different centre-to-boundary distances. Equal stroke weights, well-separated borders, no words, numbers or decorative characters, and a clear crop at mobile widths.",
                "specification": "Produce a high-contrast local WebP at 960×600 without embedded words; retain adjacent description and offline alternative."
              }
            },
            "exploreSlide": {
              "config": {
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
              "production": {
                "purpose": "Guided manipulation of a transparent three-ray example, with just-in-time explanation of blocked versus clear paths, followed by the fixed circle/oval radial-distance comparison; this is the supported example, not the independent practice challenge.",
                "specification": "Carousel concept demonstration. Use a deterministic illustrative three-ray model from a point lamp through the vicinity of an opaque card toward a screen, without claiming quantitative geometric optics. State is { cardPosition: 'middle' | 'upper', prediction: 'middle' | 'upper' | null, revealed: boolean, selectedOutline: 'circle' | 'oval' | null }. Initial state has cardPosition='middle', prediction=null, revealed=false, selectedOutline=null. The middle position intercepts the model's middle direct ray, shading the middle screen band; the upper position intercepts its upper direct ray, shading the upper band; the other illustrated rays remain clear. Provide two labelled prediction choices ('Middle region' and 'Upper region'). 'Move card' toggles middle/upper and clears stale prediction/reveal; announce the new card position and changed light path. 'Show explanation' first requests a choice if none is selected; after a choice it explains the physically causal relation, differentiating blocked and unblocked rays and comparing the learner's prediction, without scoring. 'Reset' restores all initial state, controls and announcements. Separately allow selection of Circle/Oval: a circle's boundary has equal centre-to-edge distances, whereas an elongated oval's vary, with explicit text feedback on both. Expose full localized controls, a neutral pre-reveal text-only prediction in staticEquivalent, separate after-choice explanatory feedback for both ray and outline responses, screen-region description, focus and live-region updates; native keyboard/touch controls, no drag-only operation, reduced motion, deterministic offline assets, no network. Exact screen-band mappings are *illustrative* simplified cases; no statement that real projected shadows always copy an object's shape. The learner may reveal the relation directly after selecting a predicted screen region; this slide models direct ray obstruction and then independently contrasts circle and oval outlines. No completion or score is recorded. Implement a local, unregistered Scene only after Stage 6.3 authorization; this editorial specification is not a playable runtime Scene. Instructional progression: first invite a low-stakes prediction while the rays and obstacle are visible; on Reveal trace the intercepted ray and the still-clear paths, explicitly correct a bent-ray or whole-screen-dark misconception using the localized bentRay feedback, and model how equal centre-to-boundary distances distinguish the labelled circle from the oval. The later Practice Scene must instead use a changed card configuration and previously unseen unlabelled outlines."
              }
            }
          },
          "production": {
            "purpose": "Use the diagram and a guided, resettable Scene as complementary teaching modes: first show clearly how a ray is intercepted, then demonstrate the circle-versus-oval centre-distance comparison; leave independent unlabelled cases to Practice."
          }
        }
      },
      "production": {
        "purpose": "Pace one short direct-ray video and a guided shape gallery; narration, descriptive VTT and local text are equivalent representation routes, not additional compulsory repetitions. The external demonstration is optional and never required for an offline learner."
      }
    },
    "codeModel": {
      "config": {
        "id": "e806c429-5601-4d33-a000-00000000000e",
        "slug": "codeModel",
        "type": "codingTask",
        "params": {},
        "locale": {
          "title": {
            "en": "Read a ray obstruction model"
          },
          "navigationLabel": {
            "en": "Read a ray obstruction model"
          }
        },
        "children": [
          "rayCode"
        ],
        "rayCode": {
          "config": {
            "id": "e806c429-5601-4d33-a000-00000000000d",
            "slug": "rayCode",
            "type": "code",
            "params": {
              "language": "typescript",
              "codeAsText": "// Read this example; you do not need to write or run TypeScript.\n// Read meetsOpaqueCard as a yes/no question: does the card intercept this path?\n// Pause before the two results and decide which ray can still reach the screen.\n// In everyday language: a blocked ray stops at the card; a clear ray reaches the screen.\n// The symbol ! means 'not': !ray.meetsOpaqueCard means the ray does NOT hit the card.\n// This qualitative model follows ONE direct light path in uniform air.\ntype Ray = { meetsOpaqueCard: boolean };\n\nconst reachesScreen = (ray: Ray): boolean => !ray.meetsOpaqueCard;\n\nconst clearRay: Ray = { meetsOpaqueCard: false };\nconst blockedRay: Ray = { meetsOpaqueCard: true };\n\nconst clearResult = reachesScreen(clearRay);   // true: the ray reaches the screen\nconst blockedResult = reachesScreen(blockedRay); // false: the card intercepts it\n\n// This is not a complete simulation of the projected shadow.\n// The shaded screen area also depends on the lamp, card and screen positions."
            },
            "locale": {
              "title": {
                "en": "Simplified direct-light model"
              }
            }
          },
          "production": {
            "purpose": "Present a qualitative, read-only TypeScript comparison of an unobstructed ray and one intercepted by an opaque card; explicitly distinguish individual rays from the full projected shadow."
          }
        }
      },
      "production": {
        "purpose": "A short read-only way to represent the same blocked/clear rule as a yes/no decision. Learners need no TypeScript knowledge, editing or grading; include it as a supported representation, not as an optional section the current navigation can skip."
      }
    },
    "practice": {
      "config": {
        "id": "e806c429-5601-4d33-a000-000000000015",
        "slug": "practice",
        "type": "practice",
        "params": {},
        "locale": {
          "title": {
            "en": "Predict and reflect"
          },
          "navigationLabel": {
            "en": "Predict and reflect"
          }
        },
        "children": [
          "rayExplorer",
          "reflect"
        ],
        "rayExplorer": {
          "config": {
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
          "production": {
            "purpose": "Independent, non-scored near-transfer: predict what happens when the card first intersects the lower ray, diagnose a bent-ray misconception and classify new unlabelled outlines from centre-to-boundary evidence rather than answer-bearing labels.",
            "specification": "Independent ungraded near-transfer after the guided Gallery, not a repeat of its middle/upper demonstration. Use a deterministic illustrative three-ray model: a point lamp facing a screen, with a card initially crossing the LOWER path (neither the Gallery's initial middle path nor its upper worked prediction). State is { cardPosition: 'lower' | 'middle', prediction: 'lower' | 'middle' | null, revealed: boolean, selectedOutline: 'A' | 'B' | null }. Initial state is cardPosition='lower', prediction=null, revealed=false, selectedOutline=null. Before prediction, show an intelligible lamp/card/screen configuration, but not traced shaded-band answer highlights. Offer 'Lower screen region' and 'Middle screen region'; on Reveal, identify the stopped path and still-clear paths, compare the choice using localized matches/reconsider/bentRay explanations, and allow retry without scoring. 'Change card position' toggles lower↔middle and clears old light-path prediction and explanation; Reset clears both challenges and any revealed feedback. The screen-band illustration is a deliberately simplified qualitative model, never a claim about real shadow size or outline. Then independently present two NEW, unlabelled outlines with marked centres: visual A is a slightly elongated rotated oval and visual B is a smaller rotated circle. Neither displays its category or answer before choice. Provide an equally usable text path with neutral centre-to-boundary measurements along four matching directions: A [3,4,3,4] units, B [2.5,2.5,2.5,2.5] units. Prompt A/B classification first, then separately reveal transfer.correct or transfer.reconsider with causal reasoning and the distinction between finite samples and a complete all-direction circle rule. Do not label A as an oval or B as a circle in learner-visible prompt/description/controls before a response; existing Circle/Oval controls, if retained for inspection, belong after the independent attempt. Keep localised, native keyboard/touch input, visible focus and screen-reader live updates, reduced-motion behaviour, screen-region descriptions, equivalent nonvisual attempt/reveal/retry order, offline operation and no drag-only path. Do not record mastery or Question Bank evidence. English is authored now; Ukrainian requires genuine later translation. This is an editorial Scene specification, not a claim that a runtime Scene exists."
          }
        },
        "reflect": {
          "config": {
            "id": "e806c429-5601-4d33-a000-00000000000f",
            "slug": "reflect",
            "type": "checkpoint",
            "params": {
              "headingLevel": 3,
              "showIndices": true,
              "showChevron": true,
              "enableChecks": true,
              "requireCompletion": false
            },
            "locale": {
              "title": {
                "en": "Predict and reveal"
              }
            },
            "children": [
              "shadowPrediction"
            ],
            "shadowPrediction": {
              "config": {
                "id": "e806c429-5601-4d33-a000-000000000010",
                "slug": "shadowPrediction",
                "type": "checkpointItem",
                "check": true,
                "question": {
                  "config": {
                    "id": "e806c429-5601-4d33-a000-000000000011",
                    "slug": "predictionQuestion",
                    "type": "text",
                    "params": {},
                    "locale": {
                      "value": {
                        "en": "Without replaying the guided model, recall and explain this earlier case: if the card moves from blocking the middle ray to blocking the upper ray, which part of the screen becomes shaded, and which becomes lit again? Then judge whether rotating a slightly elongated oval could turn it into a circle. Give a reason based on centre-to-boundary distances. Make both predictions before opening the explanation; afterwards use Check to mark the reflection reviewed, not scored."
                      }
                    }
                  },
                  "production": {
                    "purpose": "Consolidate two earlier examples through unaided retrieval and explanation: the middle-to-upper blocked-ray change and the rotated oval versus circle distinction."
                  }
                },
                "answer": {
                  "config": {
                    "id": "e806c429-5601-4d33-a000-000000000012",
                    "slug": "predictionAnswer",
                    "type": "checkpointAnswer",
                    "children": [
                      "explanation"
                    ],
                    "explanation": {
                      "config": {
                        "id": "e806c429-5601-4d33-a000-000000000013",
                        "slug": "explanation",
                        "type": "markdown",
                        "params": {},
                        "locale": {
                          "value": {
                            "en": "Moving the card from the middle path to the upper one stops the upper ray, so the upper screen band loses direct light while the newly unblocked middle path can illuminate its band. The intercepted light does not curve around the card, and the entire screen does not go dark. Turning an elongated oval cannot make it a circle: the distances from the centre to its edge still vary by direction. A genuine circle has equal centre-to-boundary distances regardless of rotation or size. If you predicted that all rays stop, trace one ray that misses the card. If you judged the oval to be a circle, compare its shorter and longer centre distances. Revise your explanations before marking Check."
                          }
                        }
                      },
                      "production": {
                        "purpose": "Give causal, error-directed feedback for the two Skills, including blocked versus unblocked rays and rotation versus equal radius."
                      }
                    }
                  }
                }
              }
            }
          },
          "production": {
            "purpose": "Ungraded consolidation Checkpoint for both Skills after practice: explain the earlier middle-to-upper ray change and why a rotated oval remains noncircular. Reveal explanatory feedback after an attempt; optional manual Check records reflection only, not mastery."
          }
        }
      },
      "production": {
        "purpose": "After guided instruction, require a new lower-path shadow prediction not used in the middle/upper worked examples, plus a fresh unlabelled circle/oval comparison. Require an attempt before reveal, causal feedback, retrial and reflection on both concepts."
      }
    },
    "questPrototype": {
      "config": {
        "id": "e806c429-5601-4d33-a000-00000000001e",
        "slug": "questPrototype",
        "type": "quest",
        "params": {},
        "locale": {
          "title": {
            "en": "Experimental light-path workspace"
          },
          "navigationLabel": {
            "en": "Quest prototype"
          }
        },
        "stages": {
          "start": {
            "config": {
              "id": "e806c429-5601-4d33-a000-000000000016",
              "slug": "start",
              "type": "questStage",
              "content": {
                "video": {
                  "medium": {
                    "config": {
                      "id": "e806c429-5601-4d33-a000-000000000017",
                      "slug": "questMedium",
                      "type": "video",
                      "params": {},
                      "locale": {
                        "title": {
                          "en": "Straight-ray shadow illustration"
                        },
                        "label": {
                          "en": "Silent light-ray demonstration"
                        },
                        "fallback": {
                          "offline": {
                            "en": "First, light from the lamp travels along straight paths to the screen. Next, an opaque card enters between lamp and screen and stops the direct rays that meet it. Finally, the screen region those rays would have illuminated becomes shaded while unobstructed rays still light the other regions. Changing the card's position changes which illustrated path is blocked; this three-ray model is qualitative, not a complete shadow-shape prediction."
                          },
                          "unavailable": {
                            "en": "First, light from the lamp travels along straight paths to the screen. Next, an opaque card enters between lamp and screen and stops the direct rays that meet it. Finally, the screen region those rays would have illuminated becomes shaded while unobstructed rays still light the other regions. Changing the card's position changes which illustrated path is blocked; this three-ray model is qualitative, not a complete shadow-shape prediction."
                          },
                          "playbackError": {
                            "en": "First, light from the lamp travels along straight paths to the screen. Next, an opaque card enters between lamp and screen and stops the direct rays that meet it. Finally, the screen region those rays would have illuminated becomes shaded while unobstructed rays still light the other regions. Changing the card's position changes which illustrated path is blocked; this three-ray model is qualitative, not a complete shadow-shape prediction."
                          }
                        }
                      }
                    },
                    "production": {
                      "purpose": "Observe unobstructed and obstructed direct light.",
                      "specification": "Create a silent 720p local MP4 plus WebP poster, with three stages: source to screen, insert opaque card, show where intercepted straight rays stop. Avoid text baked into video, fast movement and shadows that inaccurately copy the card outline. Retain a complete text equivalent for keyboard, screen reader, weak-device and offline access.",
                      "storyboard": "0–3 seconds: straight direct rays; 3–6 seconds: opaque obstruction; 6–9 seconds: show screen shadow and unblocked rays.",
                      "hasSpeech": false
                    }
                  },
                  "small": {
                    "config": {
                      "id": "e806c429-5601-4d33-a000-000000000018",
                      "slug": "questSmall",
                      "type": "video",
                      "params": {},
                      "locale": {
                        "title": {
                          "en": "Straight-ray shadow illustration"
                        },
                        "label": {
                          "en": "Silent light-ray demonstration"
                        },
                        "fallback": {
                          "offline": {
                            "en": "First, light from the lamp travels along straight paths to the screen. Next, an opaque card enters between lamp and screen and stops the direct rays that meet it. Finally, the screen region those rays would have illuminated becomes shaded while unobstructed rays still light the other regions. Changing the card's position changes which illustrated path is blocked; this three-ray model is qualitative, not a complete shadow-shape prediction."
                          },
                          "unavailable": {
                            "en": "First, light from the lamp travels along straight paths to the screen. Next, an opaque card enters between lamp and screen and stops the direct rays that meet it. Finally, the screen region those rays would have illuminated becomes shaded while unobstructed rays still light the other regions. Changing the card's position changes which illustrated path is blocked; this three-ray model is qualitative, not a complete shadow-shape prediction."
                          },
                          "playbackError": {
                            "en": "First, light from the lamp travels along straight paths to the screen. Next, an opaque card enters between lamp and screen and stops the direct rays that meet it. Finally, the screen region those rays would have illuminated becomes shaded while unobstructed rays still light the other regions. Changing the card's position changes which illustrated path is blocked; this three-ray model is qualitative, not a complete shadow-shape prediction."
                          }
                        }
                      }
                    },
                    "production": {
                      "purpose": "Observe unobstructed and obstructed direct light.",
                      "specification": "Create a silent 480p local MP4 plus WebP poster, with three stages: source to screen, insert opaque card, show where intercepted straight rays stop. Avoid text baked into video, fast movement and shadows that inaccurately copy the card outline. Retain a complete text equivalent for keyboard, screen reader, weak-device and offline access.",
                      "storyboard": "0–3 seconds: straight direct rays; 3–6 seconds: opaque obstruction; 6–9 seconds: show screen shadow and unblocked rays.",
                      "hasSpeech": false
                    }
                  }
                },
                "audio": {
                  "dialogue": null,
                  "narration": {
                    "config": {
                      "id": "e806c429-5601-4d33-a000-000000000019",
                      "slug": "questSpeech",
                      "type": "audio",
                      "params": {},
                      "locale": {
                        "title": {
                          "en": "Spoken light-path explanation"
                        },
                        "description": {
                          "en": "First observe the lamp sending three illustrated straight rays toward a screen. Predict what will happen when an opaque card enters the light path. The card intercepts only the rays meeting it: those rays stop at the card, so their screen region becomes shaded, while other rays still reach the screen. If the card moves, trace the newly blocked path to predict where the shaded region changes. The illustrated three rays simplify real shadow geometry."
                        },
                        "fallback": {
                          "offline": {
                            "en": "First observe the lamp sending three illustrated straight rays toward a screen. Predict what will happen when an opaque card enters the light path. The card intercepts only the rays meeting it: those rays stop at the card, so their screen region becomes shaded, while other rays still reach the screen. If the card moves, trace the newly blocked path to predict where the shaded region changes. The illustrated three rays simplify real shadow geometry."
                          },
                          "unavailable": {
                            "en": "First observe the lamp sending three illustrated straight rays toward a screen. Predict what will happen when an opaque card enters the light path. The card intercepts only the rays meeting it: those rays stop at the card, so their screen region becomes shaded, while other rays still reach the screen. If the card moves, trace the newly blocked path to predict where the shaded region changes. The illustrated three rays simplify real shadow geometry."
                          },
                          "playbackError": {
                            "en": "First observe the lamp sending three illustrated straight rays toward a screen. Predict what will happen when an opaque card enters the light path. The card intercepts only the rays meeting it: those rays stop at the card, so their screen region becomes shaded, while other rays still reach the screen. If the card moves, trace the newly blocked path to predict where the shaded region changes. The illustrated three rays simplify real shadow geometry."
                          }
                        }
                      }
                    },
                    "production": {
                      "purpose": "Spoken alternative for the model.",
                      "specification": "Record a locally bundled, clean English narration with no music; the complete text appears visibly in the Audio description.",
                      "script": "First observe the lamp sending three illustrated straight rays toward a screen. Predict what will happen when an opaque card enters the light path. The card intercepts only the rays meeting it: those rays stop at the card, so their screen region becomes shaded, while other rays still reach the screen. If the card moves, trace the newly blocked path to predict where the shaded region changes. The illustrated three rays simplify real shadow geometry.",
                      "hasSpeech": true
                    }
                  },
                  "background": null
                },
                "image": {
                  "config": {
                    "id": "e806c429-5601-4d33-a000-00000000001a",
                    "slug": "questStill",
                    "type": "image",
                    "params": {
                      "width": 960,
                      "height": 600,
                      "objectFit": "contain"
                    },
                    "locale": {
                      "alt": {
                        "en": "From left to right, a point lamp shines toward a rectangular screen. A vertical opaque card between them intercepts some straight rays, which stop at the card. The blocked paths leave a shaded region on the screen while rays passing around the card continue to illuminate other regions."
                      },
                      "caption": {
                        "en": "Static ray diagram with the opaque card, screen and shaded region."
                      },
                      "fallback": {
                        "offline": {
                          "en": "From left to right, a point lamp shines toward a rectangular screen. A vertical opaque card between them intercepts some straight rays, which stop at the card. The blocked paths leave a shaded region on the screen while rays passing around the card continue to illuminate other regions."
                        },
                        "unavailable": {
                          "en": "From left to right, a point lamp shines toward a rectangular screen. A vertical opaque card between them intercepts some straight rays, which stop at the card. The blocked paths leave a shaded region on the screen while rays passing around the card continue to illuminate other regions."
                        }
                      }
                    }
                  },
                  "production": {
                    "purpose": "Visual evidence with equivalent textual explanation.",
                    "prompt": "High-contrast flat educational diagram at 960 by 600 pixels: a small point lamp on the left, an opaque vertical card at the center and a rectangular screen to the right. Draw several straight rays; the ones intercepted by the card visibly stop there, and the unlit screen area is hatched while unblocked rays still reach the screen. No embedded writing, tiny symbols, clutter, 3D perspective or flashing.",
                    "specification": "Produce a high-contrast local WebP at 960×600 without embedded words; retain adjacent description and offline alternative."
                  }
                },
                "subtitles": {
                  "config": {
                    "id": "e806c429-5601-4d33-a000-00000000001b",
                    "slug": "questVtt",
                    "type": "subtitles",
                    "params": {},
                    "locale": {}
                  },
                  "production": {
                    "purpose": "Test WebVTT materialization as a standalone resource link.",
                    "specification": "Produce local UTF-8 English WebVTT with cues 00:00:00.000–00:00:03.000 'Light travels directly to the screen'; 00:00:03.000–00:00:06.000 'The opaque card enters'; 00:00:06.000–00:00:09.000 'Behind the card the screen receives no direct rays'. All cues must have adjacent text; UI Kit currently links VTT separately rather than syncing to a player."
                  }
                }
              }
            },
            "production": {
              "purpose": "Mandatory Stage start with both silent video qualities, narration, still image and subtitles.",
              "specification": "Initial Quest Stage offers two locally bundled silent video encodings showing source, opaque card and projected shadow, plus optional English narration, corresponding static diagram and descriptive caption transcript. Preserve identical meaning across modes, include keyboard/screen-reader accessible text, and avoid using the Stage's view/continue interaction as mastery evidence; runtime playback is unimplemented."
            }
          }
        },
        "tasks": {
          "start": {
            "config": {
              "id": "e806c429-5601-4d33-a000-00000000001c",
              "slug": "start",
              "type": "questTask",
              "scene": {
                "config": {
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
                "production": {
                  "purpose": "A build-only Quest Task prototype of error diagnosis: compare two light arrangements and explain why a ray cannot bend around an opaque card; separately revisit the rotated-oval test. It does not duplicate the required Lesson practice or confer mastery.",
                  "specification": "Build-only Quest Task start. Use a deterministic illustrative three-ray model from a point lamp through the vicinity of an opaque card toward a screen, without claiming quantitative geometric optics. State is { cardPosition: 'middle' | 'upper', prediction: 'middle' | 'upper' | null, revealed: boolean, selectedOutline: 'circle' | 'oval' | null }. Initial state has cardPosition='middle', prediction=null, revealed=false, selectedOutline=null. The middle position intercepts the model's middle direct ray, shading the middle screen band; the upper position intercepts its upper direct ray, shading the upper band; the other illustrated rays remain clear. Provide two labelled prediction choices ('Middle region' and 'Upper region'). 'Move card' toggles middle/upper and clears stale prediction/reveal; announce the new card position and changed light path. 'Show explanation' first requests a choice if none is selected; after a choice it explains the physically causal relation, differentiating blocked and unblocked rays and comparing the learner's prediction, without scoring. 'Reset' restores all initial state, controls and announcements. Separately allow selection of Circle/Oval: a circle's boundary has equal centre-to-edge distances, whereas an elongated oval's vary, with explicit text feedback on both. Expose full localized controls, static-equivalent explanation, screen-region description, focus and live-region updates; native keyboard/touch controls, no drag-only operation, reduced motion, deterministic offline assets, no network. Exact screen-band mappings are *illustrative* simplified cases; no statement that real projected shadows always copy an object's shape. The same ungraded model is proposed as the single Task Scene, with Reset and learner-controlled retry. No Task completion, branching or Lesson runtime navigation is claimed: Quest controller/renderer and Scene registration remain separately blocked. Implement a local, unregistered Scene only after Stage 6.3 authorization; this editorial specification is not a playable runtime Scene. Distinct future-learning intent: unlike the guided Gallery and unscored Practice, this nonpublishable experimental Quest task would ask a learner to diagnose an erroneous claim ('the blocked ray bends around the card') when comparing two model positions, using an explanatory correction and a chance to revise before any reveal. It would also invite an explanation of why rotating an oval cannot change unequal centre-to-boundary distances. The Stage/Task flow is only a design proposal; do not gate present Lesson progression on it. Present diagnosis.prompt verbatim as a distinct misconception check, with diagnosis.choiceReject and diagnosis.choiceAccept choices before feedback. Explain using diagnosis.correct or diagnosis.reconsider and permit diagnosis.retry without grading. The static text-only route must present the neutral task and diagnosis question before a learner attempt, with explanatory feedback separately activated on request; never show its answer in the always-visible prompt."
                }
              }
            },
            "production": {
              "purpose": "Mandatory start Task, ungraded Scene.",
              "specification": "Build-only Task 'start': request qualitative shadow-band prediction in the single Scene; Move Card changes which ray is intercepted, Reveal gives causal feedback, and Reset permits retry. Keep a separate circle/oval discrimination with explanatory text. No scored success, Task-complete status, automatic branch, runtime controller or navigation exists: do not invent these until Quest runtime design and implementation. Native keyboard controls, screen-reader state, reduced-motion/static offline equivalents and descriptive feedback are required. No runtime assets/Scene registration are claimed."
            }
          }
        }
      },
      "production": {
        "runtimeStatus": "unimplemented",
        "purpose": "Owner-required Build-only Quest coverage: an unimplemented, nonmandatory error-diagnosis prototype after the main taught experience, not a seventh playable learning step or substitute for Practice/Quiz.",
        "specification": "Build-only E2E blueprint: Stage 'start' presents two equivalent silent light-obstruction video encodings, optional narration, one static diagram and descriptive WebVTT resource; Task 'start' has one keyboard-operable Scene for predict, move card, reveal and reset. Continue only as a planned authoring structure. The Lesson/Episode runtime has no Quest renderer or navigation integration; exclude the Quest from active Lesson Section order at Stage 6.1 and retain a release blocker until runtime implementation and independent verification. Provide offline textual equivalents for all instructional information."
      }
    },
    "flashcardsRecall": {
      "config": {
        "id": "e806c429-5601-4d33-a000-00000000001f",
        "slug": "flashcardsRecall",
        "type": "flashcards",
        "params": {},
        "locale": {
          "title": {
            "en": "Recall the key features"
          },
          "navigationLabel": {
            "en": "Recall the key features"
          }
        },
        "children": []
      },
      "production": {
        "purpose": "Rehearse retrieval of the straight-ray obstruction rule and the equal-centre-distance definition of a circle before the independent Quiz; bank selection is pending separate production.",
        "pedagogicalIntent": "Recall and verbally distinguish the two reviewed Skill concepts using a later independent Flashcard Bank, not assess mastery or infer readiness from flipping cards."
      }
    },
    "quizCheck": {
      "config": {
        "id": "e806c429-5601-4d33-a000-000000000020",
        "slug": "quizCheck",
        "type": "quiz",
        "params": {},
        "locale": {
          "title": {
            "en": "Demonstrate both skills"
          },
          "navigationLabel": {
            "en": "Demonstrate both skills"
          }
        },
        "children": []
      },
      "production": {
        "purpose": "Collect independent evidence of each Skill through a required enabled Quiz, using real Question Bank selections only after the independently reviewed bank is integrated.",
        "pedagogicalIntent": "Assess straight-ray shadow prediction plus justification (Skill 00000000-0000-4000-8000-000000000015; prediction/justification), separately from circle-versus-oval identification in an unfamiliar example (Skill 00000000-0000-4000-8000-000000000008; classification). Assessment Architect owns actual Question IDs, scoring and feedback."
      }
    }
  },
  "production": {
    "methodology": "Ages 12–16; prerequisite concepts are straight-line propagation in a uniform medium and recognition of circles. Provide a short recall prompt, a light source and opaque obstacle with a screen, and independent circle-versus-oval examples. Explain that opaque objects block direct light and can cast a shadow; distinguish the shape of an object from a shadow projection and do not claim shadows are always the same shape. Ask learners to predict which region is shadowed and justify the prediction, then separately identify a circle among contrasting outlines. Give error-directed feedback on bent-ray and round-looking-oval misconceptions. Use verbal geometric descriptions, keyboard navigation and equivalent nonvisual evidence without revealing answers; no external network. Keep the Lesson Course-neutral and suitable for standalone practice after the stated prerequisites. Independently own both banks and select real reviewed members later; use Flashcards for retrieval and Quiz for independent evidence of each Skill. English source and planned Ukrainian localization; verify the two Playground Skill definitions. No quantitative refraction or proof.\n\nFor this authorized technical E2E fixture, retain independent evidence for both Skills rather than treating successful media playback or a reflective checkpoint as mastery. The later Screenwriter may exercise additional Section and ContentBlock authoring paths without changing these learning outcomes or making optional external media/Quest runtime a prerequisite. The planned Question Bank shall assess `prediction` and `justification` of direct-ray obstruction and `classification` of a previously unseen circle/oval example. The Flashcard Bank shall practice `retrieval` of the two defining explanations; any Quiz/Flashcards selection and scoring follow independent bank production.",
    "objective": "Predict a shadow in a simple light path and recognize a circle in an independent unfamiliar example.",
    "depth": "Qualitative application of both target Skills, independently assessed; no numerical optics or proofs.",
    "sequenceReason": "Finish the sequence with transfer after the light and circle activities.",
    "assessmentEvidence": "Own a small independent Question Bank with separate prediction/explanation and circle-classification evidence; an enabled Quiz checks both independently. Own a Flashcard Bank for retrieval of light-path and circle-defining features; a short Flashcards Section precedes the Quiz. No borrowed or invented Question IDs.",
    "languages": {
      "document": "en",
      "planned": [
        "en",
        "uk"
      ]
    },
    "assessment": {
      "questionBankRequired": true,
      "flashcardBankRequired": true,
      "quizSectionRequired": true,
      "flashcardsSectionRequired": true
    },
    "sourceEvidence": "Course #806 materialized Lesson seed on parent SHA 5558e4a386be2e0383759d1cdf6923c68bf86ec2. Verified Playground Skill definitions: data/skills/testLight/testLightPropagation/testExplainLightTravel.ts and data/skills/testShapes/testRoundShapes/testRecognizeCircle.ts. Owner authorizes technical E2E scope; this Stage 1 source is not a curriculum certification."
  }
} satisfies LessonWorkflowStage2;

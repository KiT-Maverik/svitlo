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
                "en": "In uniform air, direct light paths are straight. An opaque card stops rays that strike it, so part of a screen behind the card can become shaded. Unblocked rays still reach other parts of the screen. The exact shadow depends on the source, card and screen positions."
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
                "en": "**Circle:** every point of its curved boundary is equally distant from a single centre. A circle stays a circle when rotated or resized. **Counterexamples:** an elongated oval is round-looking but its radius varies; a square has straight sides. Explain the boundary, not the color or orientation."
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
        "purpose": "Explain direct rays in a uniform medium, predict where an opaque card blocks them, and contrast a circle's equal-distance boundary with a stretched oval before transfer practice."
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
                "en": "Straight-ray shadow illustration"
              },
              "label": {
                "en": "Silent light-ray demonstration"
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
            "purpose": "Observe unobstructed and obstructed direct light.",
            "specification": "Create the approved silent 720p local MP4 and WebP poster: three clearly separated learner-observable stages, lamp rays reaching a screen, insertion of an opaque vertical card, and a resulting shaded screen region with unchanged clear rays. Match the 0–3/3–6/6–9-second storyboard; no fast motion, baked-in text, false object-outline shadow equivalence or network asset. There is currently NO synchronized video-caption track in UI Kit: a separate standalone WebVTT link and the explicit English narrative in video fallback must communicate the same sequence for screen-reader, offline, low-device and playback-failure cases. The narrated Audio description is an additional visible text equivalent; do not claim the media exists before resource production.",
            "storyboard": "0–3 seconds: straight direct rays; 3–6 seconds: opaque obstruction; 6–9 seconds: show screen shadow and unblocked rays."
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
            "script": "A lamp sends direct light through the air. The rays travel in straight lines. An opaque card blocks those that meet it, and part of the screen becomes shaded. A circular outline has a constant distance from its centre; an oval does not."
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
                      "en": "In this simplified illustration, a card intercepting the middle ray shades the middle screen region; moving it upward intercepts the upper ray and shifts the shadowed region upward. The other direct rays reach the screen. A circle has equal centre-to-boundary distances in every direction, unlike an elongated oval."
                    }
                  }
                }
              },
              "production": {
                "purpose": "Show how moving an obstacle changes direct-light obstruction, then compare independent circle/oval outlines through an accessible interactive model.",
                "specification": "Carousel concept demonstration. Use a deterministic illustrative three-ray model from a point lamp through the vicinity of an opaque card toward a screen, without claiming quantitative geometric optics. State is { cardPosition: 'middle' | 'upper', prediction: 'middle' | 'upper' | null, revealed: boolean, selectedOutline: 'circle' | 'oval' | null }. Initial state has cardPosition='middle', prediction=null, revealed=false, selectedOutline=null. The middle position intercepts the model's middle direct ray, shading the middle screen band; the upper position intercepts its upper direct ray, shading the upper band; the other illustrated rays remain clear. Provide two labelled prediction choices ('Middle region' and 'Upper region'). 'Move card' toggles middle/upper and clears stale prediction/reveal; announce the new card position and changed light path. 'Show explanation' first requests a choice if none is selected; after a choice it explains the physically causal relation, differentiating blocked and unblocked rays and comparing the learner's prediction, without scoring. 'Reset' restores all initial state, controls and announcements. Separately allow selection of Circle/Oval: a circle's boundary has equal centre-to-edge distances, whereas an elongated oval's vary, with explicit text feedback on both. Expose full localized controls, static-equivalent explanation, screen-region description, focus and live-region updates; native keyboard/touch controls, no drag-only operation, reduced motion, deterministic offline assets, no network. Exact screen-band mappings are *illustrative* simplified cases; no statement that real projected shadows always copy an object's shape. The learner may reveal the relation directly after selecting a predicted screen region; this slide models direct ray obstruction and then independently contrasts circle and oval outlines. No completion or score is recorded. Implement a local, unregistered Scene only after Stage 6.3 authorization; this editorial specification is not a playable runtime Scene."
              }
            }
          },
          "production": {
            "purpose": "Contrast a fixed diagram of circle/oval radial distances with a keyboard-operable exploratory model, using equivalent text for nonvisual access."
          }
        }
      },
      "production": {
        "purpose": "Explore the same observations through a silent demonstration, timed description, spoken explanation and a circle-versus-oval gallery, with accessible local alternatives and a strictly optional external reference."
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
              "codeAsText": "// Read this example; you do not need to write or run TypeScript.\n// First predict which ray reaches the screen, then compare both cases.\n// This qualitative model follows ONE direct light path in uniform air.\ntype Ray = { meetsOpaqueCard: boolean };\n\nconst reachesScreen = (ray: Ray): boolean => !ray.meetsOpaqueCard;\n\nconst clearRay: Ray = { meetsOpaqueCard: false };\nconst blockedRay: Ray = { meetsOpaqueCard: true };\n\nconst clearResult = reachesScreen(clearRay);   // true: the ray reaches the screen\nconst blockedResult = reachesScreen(blockedRay); // false: the card intercepts it\n\n// This is not a complete simulation of the projected shadow.\n// The shaded screen area also depends on the lamp, card and screen positions."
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
        "purpose": "Show an optional read-only TypeScript representation alongside the already explained non-code ray model; reading the comments and comparing clear/blocked outcomes never requires writing code, scoring or a programming Skill."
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
                  "en": "In this simplified illustration, a card intercepting the middle ray shades the middle screen region; moving it upward intercepts the upper ray and shifts the shadowed region upward. The other direct rays reach the screen. A circle has equal centre-to-boundary distances in every direction, unlike an elongated oval."
                }
              }
            }
          },
          "production": {
            "purpose": "Elicit a learner's shadow-location prediction before revealing the modeled result, with an ungraded reset/retry path.",
            "specification": "Ungraded prediction/retry practice. Use a deterministic illustrative three-ray model from a point lamp through the vicinity of an opaque card toward a screen, without claiming quantitative geometric optics. State is { cardPosition: 'middle' | 'upper', prediction: 'middle' | 'upper' | null, revealed: boolean, selectedOutline: 'circle' | 'oval' | null }. Initial state has cardPosition='middle', prediction=null, revealed=false, selectedOutline=null. The middle position intercepts the model's middle direct ray, shading the middle screen band; the upper position intercepts its upper direct ray, shading the upper band; the other illustrated rays remain clear. Provide two labelled prediction choices ('Middle region' and 'Upper region'). 'Move card' toggles middle/upper and clears stale prediction/reveal; announce the new card position and changed light path. 'Show explanation' first requests a choice if none is selected; after a choice it explains the physically causal relation, differentiating blocked and unblocked rays and comparing the learner's prediction, without scoring. 'Reset' restores all initial state, controls and announcements. Separately allow selection of Circle/Oval: a circle's boundary has equal centre-to-edge distances, whereas an elongated oval's vary, with explicit text feedback on both. Expose full localized controls, static-equivalent explanation, screen-region description, focus and live-region updates; native keyboard/touch controls, no drag-only operation, reduced motion, deterministic offline assets, no network. Exact screen-band mappings are *illustrative* simplified cases; no statement that real projected shadows always copy an object's shape. The learner makes a screen-region prediction before Reveal; on Reveal compare selection to the qualitative state, explain blocked versus clear rays, and allow revision. This is reflection only; it must never issue Question Bank evidence, mastery or Quiz completion. Implement a local, unregistered Scene only after Stage 6.3 authorization; this editorial specification is not a playable runtime Scene."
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
                        "en": "Which region of the screen loses direct light when an opaque card intercepts straight rays? Form your prediction before opening the explanation. After comparing it with your prediction, use Check to mark the reflection as reviewed; it does not score your answer."
                      }
                    }
                  },
                  "production": {
                    "purpose": "Ask for a pre-reveal shadow-region prediction that can be answered in words without a visual-only interaction."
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
                            "en": "Where the opaque card intercepts straight rays, those rays cannot reach the screen. The corresponding region receives less direct light and appears shaded, while unobstructed regions stay illuminated. Compare this explanation with your prediction: which rays were blocked, and which still reached the screen? Changing the lamp, card or screen positions can change the projected shadow."
                          }
                        }
                      },
                      "production": {
                        "purpose": "Explain how intercepted direct rays create a shadow without equating object outline with its projection."
                      }
                    }
                  }
                }
              }
            }
          },
          "production": {
            "purpose": "Invite a verbal prediction and explanation reveal in the actual accordion Checkpoint; its manual Check button marks reflection reviewed but does not score or gate the independent Quiz."
          }
        }
      },
      "production": {
        "purpose": "Invite learners to predict the shadow region, manipulate a concept model, compare circle/oval boundaries and explain the observation in an unscored reveal-and-reflect checkpoint."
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
                            "en": "A card blocks some straight rays from reaching the screen."
                          },
                          "unavailable": {
                            "en": "Read the accompanying explanation."
                          },
                          "playbackError": {
                            "en": "Read the accompanying explanation."
                          }
                        }
                      }
                    },
                    "production": {
                      "purpose": "Observe unobstructed and obstructed direct light.",
                      "specification": "Create a silent 720p local MP4 plus WebP poster, with three stages: source to screen, insert opaque card, show where intercepted straight rays stop. Avoid text baked into video, fast movement and shadows that inaccurately copy the card outline. Retain a complete text equivalent for keyboard, screen reader, weak-device and offline access.",
                      "storyboard": "0–3 seconds: straight direct rays; 3–6 seconds: opaque obstruction; 6–9 seconds: show screen shadow and unblocked rays."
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
                            "en": "A card blocks some straight rays from reaching the screen."
                          },
                          "unavailable": {
                            "en": "Read the accompanying explanation."
                          },
                          "playbackError": {
                            "en": "Read the accompanying explanation."
                          }
                        }
                      }
                    },
                    "production": {
                      "purpose": "Observe unobstructed and obstructed direct light.",
                      "specification": "Create a silent 480p local MP4 plus WebP poster, with three stages: source to screen, insert opaque card, show where intercepted straight rays stop. Avoid text baked into video, fast movement and shadows that inaccurately copy the card outline. Retain a complete text equivalent for keyboard, screen reader, weak-device and offline access.",
                      "storyboard": "0–3 seconds: straight direct rays; 3–6 seconds: opaque obstruction; 6–9 seconds: show screen shadow and unblocked rays."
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
                          "en": "Spoken light and shape explanation"
                        },
                        "description": {
                          "en": "First observe straight rays reaching a screen. Then predict which region becomes shaded when the card is moved into the light path."
                        },
                        "fallback": {
                          "offline": {
                            "en": "First observe straight rays reaching a screen. Then predict which region becomes shaded when the card is moved into the light path."
                          },
                          "unavailable": {
                            "en": "First observe straight rays reaching a screen. Then predict which region becomes shaded when the card is moved into the light path."
                          },
                          "playbackError": {
                            "en": "First observe straight rays reaching a screen. Then predict which region becomes shaded when the card is moved into the light path."
                          }
                        }
                      }
                    },
                    "production": {
                      "purpose": "Spoken alternative for the model.",
                      "specification": "Record a locally bundled, clean English narration with no music; the complete text appears visibly in the Audio description.",
                      "script": "First observe straight rays reaching a screen. Then predict which region becomes shaded when the card is moved into the light path."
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
                        "en": "In this simplified illustration, a card intercepting the middle ray shades the middle screen region; moving it upward intercepts the upper ray and shifts the shadowed region upward. The other direct rays reach the screen. A circle has equal centre-to-boundary distances in every direction, unlike an elongated oval."
                      }
                    }
                  }
                },
                "production": {
                  "purpose": "Test accessible interactive Scene source and localization.",
                  "specification": "Build-only Quest Task start. Use a deterministic illustrative three-ray model from a point lamp through the vicinity of an opaque card toward a screen, without claiming quantitative geometric optics. State is { cardPosition: 'middle' | 'upper', prediction: 'middle' | 'upper' | null, revealed: boolean, selectedOutline: 'circle' | 'oval' | null }. Initial state has cardPosition='middle', prediction=null, revealed=false, selectedOutline=null. The middle position intercepts the model's middle direct ray, shading the middle screen band; the upper position intercepts its upper direct ray, shading the upper band; the other illustrated rays remain clear. Provide two labelled prediction choices ('Middle region' and 'Upper region'). 'Move card' toggles middle/upper and clears stale prediction/reveal; announce the new card position and changed light path. 'Show explanation' first requests a choice if none is selected; after a choice it explains the physically causal relation, differentiating blocked and unblocked rays and comparing the learner's prediction, without scoring. 'Reset' restores all initial state, controls and announcements. Separately allow selection of Circle/Oval: a circle's boundary has equal centre-to-edge distances, whereas an elongated oval's vary, with explicit text feedback on both. Expose full localized controls, static-equivalent explanation, screen-region description, focus and live-region updates; native keyboard/touch controls, no drag-only operation, reduced motion, deterministic offline assets, no network. Exact screen-band mappings are *illustrative* simplified cases; no statement that real projected shadows always copy an object's shape. The same ungraded model is proposed as the single Task Scene, with Reset and learner-controlled retry. No Task completion, branching or Lesson runtime navigation is claimed: Quest controller/renderer and Scene registration remain separately blocked. Implement a local, unregistered Scene only after Stage 6.3 authorization; this editorial specification is not a playable runtime Scene."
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
        "purpose": "Build-only Quest contract and generator exercise; deliberately excluded from active runtime Section map.",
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

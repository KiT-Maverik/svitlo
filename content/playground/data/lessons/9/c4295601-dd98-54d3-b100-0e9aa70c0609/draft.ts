// Owner-authorized Lesson Stage 2 E2E editorial fixture. Not a completed or publishable Lesson.
// Assessment bank IDs, local media, Scenes and Quest runtime remain downstream work.
import type { LessonWorkflowStage2 } from '@svitlo/engine/build';

export default {
  "config": {
    "id": "c4295601-dd98-54d3-b100-0e9aa70c0609",
    "slug": "combinedPractice",
    "type": "lesson",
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
            "purpose": "Accessible source-language explanation."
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
            "purpose": "Explain a concept with structured prose."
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
                "en": "A lamp sends straight rays toward a screen; an opaque card stops some rays and produces a shaded area."
              },
              "caption": {
                "en": "A lamp sends straight rays toward a screen; an opaque card stops some rays and produces a shaded area."
              },
              "fallback": {
                "offline": {
                  "en": "A lamp sends straight rays toward a screen; an opaque card stops some rays and produces a shaded area."
                },
                "unavailable": {
                  "en": "Read the nearby diagram description instead."
                }
              }
            }
          },
          "production": {
            "purpose": "Visual evidence with equivalent textual explanation.",
            "prompt": "High-contrast flat educational diagram at 960 by 600 pixels: a small point lamp on the left, an opaque vertical card at the center and a rectangular screen to the right. Draw several straight rays; the ones intercepted by the card visibly stop there, and the unlit screen area is hatched while unblocked rays still reach the screen. No embedded writing, tiny symbols, clutter, 3D perspective or flashing.",
            "specification": "Produce a high-contrast local WebP at 960×600 without embedded words; retain adjacent description and offline alternative."
          }
        }
      },
      "production": {
        "purpose": "Generate the content Section with authored source-language learning content."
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
        "rayCaptions": {
          "config": {
            "id": "e806c429-5601-4d33-a000-000000000009",
            "slug": "rayCaptions",
            "type": "subtitles",
            "params": {},
            "locale": {}
          },
          "production": {
            "purpose": "Test WebVTT materialization as a standalone resource link.",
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
                  "en": "No verified video link has been supplied yet."
                }
              }
            }
          },
          "production": {
            "purpose": "Exercise the optional YouTube source with an unresolved URL; it must not be a prerequisite.",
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
                    "en": "Side-by-side circular and elongated oval outlines showing equal and unequal centre-to-boundary distances."
                  },
                  "caption": {
                    "en": "Side-by-side circular and elongated oval outlines showing equal and unequal centre-to-boundary distances."
                  },
                  "fallback": {
                    "offline": {
                      "en": "Side-by-side circular and elongated oval outlines showing equal and unequal centre-to-boundary distances."
                    },
                    "unavailable": {
                      "en": "Read the nearby diagram description instead."
                    }
                  }
                }
              },
              "production": {
                "purpose": "Visual evidence with equivalent textual explanation.",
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
                      }
                    }
                  }
                }
              },
              "production": {
                "purpose": "Test accessible interactive Scene source and localization.",
                "specification": "Future locally registered React Scene: a source, an opaque obstacle and a screen, plus circle-versus-oval outlines. Include native-button equivalents of all pointer gestures, visible keyboard focus, screen-reader state announcements, feedback explaining blocked versus unblocked rays, Reset with deterministic initial state, reduced motion, no scoring/network, and full static text alternative. Do not claim that the Scene is already implemented."
              }
            }
          },
          "production": {
            "purpose": "Cover both allowed Carousel slides (Image and Scene) with a two-item ordered collection; do not nest Composites."
          }
        }
      },
      "production": {
        "purpose": "Generate the learningFlow Section with authored source-language learning content."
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
              "codeAsText": "type Ray = { blockedByCard: boolean; reachesScreen: boolean };\nconst inShadow = (ray: Ray) => ray.blockedByCard && !ray.reachesScreen;\nconst example = { blockedByCard: true, reachesScreen: false };\ninShadow(example);"
            },
            "locale": {
              "title": {
                "en": "Simplified direct-light model"
              }
            }
          },
          "production": {
            "purpose": "Exercise the Code ContentBlock as read-only, source-language worked material; no executable grading."
          }
        }
      },
      "production": {
        "purpose": "Generate the codingTask Section with authored source-language learning content."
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
                  }
                }
              }
            }
          },
          "production": {
            "purpose": "Test accessible interactive Scene source and localization.",
            "specification": "Future locally registered React Scene: a source, an opaque obstacle and a screen, plus circle-versus-oval outlines. Include native-button equivalents of all pointer gestures, visible keyboard focus, screen-reader state announcements, feedback explaining blocked versus unblocked rays, Reset with deterministic initial state, reduced motion, no scoring/network, and full static text alternative. Do not claim that the Scene is already implemented."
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
                        "en": "What changes on the screen after an opaque card interrupts the direct rays? Predict before revealing the explanation."
                      }
                    }
                  },
                  "production": {
                    "purpose": "Accessible source-language explanation."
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
                            "en": "Where the card intercepts direct light paths, the corresponding region of the screen receives no direct light and becomes shaded. Other regions can stay illuminated. This is a reflection, **not** graded Question Bank evidence."
                          }
                        }
                      },
                      "production": {
                        "purpose": "Explain a concept with structured prose."
                      }
                    }
                  }
                }
              }
            }
          },
          "production": {
            "purpose": "Check Checkpoint → Item → Text question → Answer → Primitive Markdown; no Composite inside Answer."
          }
        }
      },
      "production": {
        "purpose": "Generate the practice Section with authored source-language learning content."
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
                        "en": "Static ray diagram with the opaque card, screen and shaded region."
                      },
                      "caption": {
                        "en": "Static ray diagram with the opaque card, screen and shaded region."
                      },
                      "fallback": {
                        "offline": {
                          "en": "Static ray diagram with the opaque card, screen and shaded region."
                        },
                        "unavailable": {
                          "en": "Read the nearby diagram description instead."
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
              "specification": "Stage media remain inert until Quest runtime exists; all content must ship locally with equivalent text. Both videos express the same silent sequence and audio may be disabled."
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
                        }
                      }
                    }
                  }
                },
                "production": {
                  "purpose": "Test accessible interactive Scene source and localization.",
                  "specification": "Future locally registered React Scene: a source, an opaque obstacle and a screen, plus circle-versus-oval outlines. Include native-button equivalents of all pointer gestures, visible keyboard focus, screen-reader state announcements, feedback explaining blocked versus unblocked rays, Reset with deterministic initial state, reduced motion, no scoring/network, and full static text alternative. Do not claim that the Scene is already implemented."
                }
              }
            },
            "production": {
              "purpose": "Mandatory start Task, ungraded Scene.",
              "specification": "Provide Predict, Reveal, Move Card and Reset via native buttons with keyboard and screen-reader alternatives; the controller is not yet implemented."
            }
          }
        }
      },
      "production": {
        "runtimeStatus": "unimplemented",
        "purpose": "Build-only Quest contract and generator exercise; deliberately excluded from active runtime Section map.",
        "specification": "Quest Section runtime registration and controller do not exist. Keep this source visibly nonpublishable; do not infer a playable experience from generated modules."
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
        "purpose": "Required enabled Flashcards Section; real selection stays absent until independent Flashcards Bank completion. No fabricated IDs."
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
        "purpose": "Required enabled Quiz Section; real Questions, selection, scoring and grading remain with the separate Questions Bank workflow."
      }
    }
  },
  "production": {
    "objective": "Predict a shadow in a simple light path and recognize a circle in an independent unfamiliar example.",
    "depth": "Qualitative application of both target Skills, independently assessed; no numerical optics or proofs.",
    "sequenceReason": "Finish the sequence with transfer after the light and circle activities.",
    "assessmentEvidence": "Own a small independent Question Bank with separate prediction/explanation and circle-classification evidence; an enabled Quiz checks both independently. Own a Flashcard Bank for retrieval of light-path and circle-defining features; a short Flashcards Section precedes the Quiz. No borrowed or invented Question IDs.",
    "assessment": {
      "questionBankRequired": true,
      "flashcardBankRequired": true,
      "quizSectionRequired": true,
      "flashcardsSectionRequired": true
    },
    "languages": {
      "document": "en",
      "planned": [
        "en",
        "uk"
      ]
    },
    "methodology": "Ages 12–16; prerequisite concepts are straight-line propagation in a uniform medium and recognition of circles. Provide a short recall prompt, a light source and opaque obstacle with a screen, and independent circle-versus-oval examples. Explain that opaque objects block direct light and can cast a shadow; distinguish the shape of an object from a shadow projection and do not claim shadows are always the same shape. Ask learners to predict which region is shadowed and justify the prediction, then separately identify a circle among contrasting outlines. Give error-directed feedback on bent-ray and round-looking-oval misconceptions. Use verbal geometric descriptions, keyboard navigation and equivalent nonvisual evidence without revealing answers; no external network. Keep the Lesson Course-neutral and suitable for standalone practice after the stated prerequisites. Independently own both banks and select real reviewed members later; use Flashcards for retrieval and Quiz for independent evidence of each Skill. English source and planned Ukrainian localization; verify the two Playground Skill definitions. No quantitative refraction or proof.\n\nOwner-authorized technical E2E coverage: the four ordinary Section types expose exactly one direct instance of each of the 11 canonical ContentBlock types. Carousel has one Image and one Scene slide; Checkpoint has one Text question and one Primitive-only explanation. Quiz and Flashcards Sections are present/enabled but intentionally contain no bank identifiers. The additional optional media, Code and Build-only Quest fixtures do not create new pedagogical mastery requirements and cannot be treated as ready to publish; all mandatory media alternatives and runtime Scenes require separate production.",
    "sourceEvidence": "Course #806 seed at parent HEAD 5558e4a386be2e0383759d1cdf6923c68bf86ec2, same immutable UUID and original Skill references. Exhaustive content variants specifically authorized for technical E2E coverage; independent Lesson editorial review remains outstanding."
  }
} satisfies LessonWorkflowStage2;

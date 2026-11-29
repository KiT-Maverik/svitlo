// Lesson Stage 1 methodology authored from Course #806 seed; later Section/ContentBlock fixture is preserved in Git history at 151b60dfa9381a53c0c38bf4656373a0a6748467.
// This remains an editorial source, not a materialized Lesson Configurator.
import type { LessonWorkflowStage1 } from '@svitlo/engine/build';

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
} satisfies LessonWorkflowStage1;

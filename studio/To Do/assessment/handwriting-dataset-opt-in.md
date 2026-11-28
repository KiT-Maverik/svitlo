# Optional Handwriting Dataset Collection

**Status:** Proposed early-priority opt-in data collection — not implemented by this document. Local handwriting recognition is a separate, longer-term feature.
**Area:** assessment

## Goal

Gather legally permitted examples to train a local recognition model.

## Intended scope

- Prioritize evaluating voluntary training-data collection **as early as responsibly feasible**, so a useful, diverse dataset can grow before the eventual local recognition model is built.
- Offer voluntary stand-alone contribution flows for symbols/equations or optional non-scored practice opportunities; keep these separate from regular graded questions and from future LaTeX/WYSIWYG/handwriting input mode selection.
- If embedded in Quiz, such prompts do NOT contribute to grades, progression or adverse consequences for refusal.
- For children, require appropriate guardian/learner consent, clear purpose, minimal sensitive data, pseudonymization and deletion/withdrawal mechanisms.
- Avoid dark patterns, hidden uploads or identifying learner metadata; local/offline collection must not silently sync sensitive handwriting.

## Optional Contributor Studio task: 20 handwritten formulas

An optional standalone [Contributor Studio](../community/contribution-economy-and-scholarships.md) task could ask a consenting volunteer to draw **20 displayed formulas** with a mouse, pen or touch input. The user can redraw, skip or withdraw. The task is **not** a scored Quiz, Skill-mastery test or prerequisite for learning; participation and any eventual reward must remain voluntary, accessible and safe for minors.

- Prepare balanced labeled prompts from a source-of-truth mathematical expression (for example canonical LaTeX / structured formula tokens). Vary symbol families, complexity, size, devices and writers rather than farming easy expressions.
- Consider **stroke sequences** (ordered points, boundaries and normalized canvas geometry) instead of only raster images; collect timing, pressure, tilt or raw-device metadata only if scientifically needed and legally justified. Keep the correct expression label separate from untrusted user input.
- Define validation of stroke presence, reasonable quality, transcription/label correspondence, uniqueness and dataset coverage. An accepted bundle of 20 samples is a **possible** reward unit; submission alone does not earn credit.
- Protect against scripts, duplicates, incorrect drawings and self-validated “perfect” submissions; keep a curator review/appeal path, consent record and provenance.
- Define data minimization, licensing, access, retention, withdrawal/deletion, training-use limitations and age-appropriate informed consent **before any upload**. For minors, require appropriate guardian/learner consent and avoid rewards that pressure children to submit biometric-like handwriting data. A consenting-adult pilot is a safer starting point to evaluate.
- Preserve keyboard, screen-reader and alternate contribution routes for people unable or unwilling to handwrite; no accessibility penalty. Do not silently upload local/offline writing.

Dataset collection remains **separate from** implementing the future local recognizer; see [Local Handwriting Recognition](./handwriting-local-recognition.md). The credit/reward program is separately proposed and **not implemented**.

## Open decisions and constraints

Define lawful basis, sampling, validation, annotation, opt-in guardian consent and secure retention policy **before collecting any data**. Decide whether raw strokes, transcriptions and consent records can be retained separately.

**Implementation note:** This is a product-backlog specification, not approval to edit runtime contracts, add dependencies or claim the feature exists.

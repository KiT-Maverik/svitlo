# Evaluate and Improve Lesson Experience

**Lesson Stage 4. Persona:** [Learning Experience Expert](../../personas/learning-experience-expert.persona.md). **Coordinator:** [Create Lesson Flow](./create-lesson-flow.skill.md). Continue in the Stage 3 reviewer chat with an explicit role switch. This is a specialist editorial pass, **not** another mandatory independent review. Use the same Lesson `draft.ts` and PR; do not create Stage 4.1, a separate review document, new schema or extra Issue/PR.

## What Stage 4 must deliver

**A pedagogically complete, coherent, age-appropriate learning journey** that enables the approved learner to reach the approved outcomes—rather than an inventory of well-specified ContentBlocks. Stage 4 **must not PASS an educationally thin Lesson** simply because it is structurally complete or has detailed Scene specifications.

Read the Stage 1 methodology and Skills, the entire latest authored `draft.ts` in **learner consumption order**, its actual teaching copy and media/Scene/Quest instructional specifications, Stage 3 findings/source SHA, and the [Learning Experience Philosophy](../../docs/architecture/learning-experience-philosophy.md). Imagine planned images, video, audio, simulations and Scenes produced exactly as specified; assess **what they teach**, not whether their binaries exist.

**Do not inspect UI Kit/Engine implementation, TypeScript/Zod/UUID/nesting contracts, materializers/generators, CI or physical media/license readiness** as part of Stage 4. Those are other owners' gates, not a substitute for educational judgment. A missing video file is _not_ a Stage 4 defect; a video specification lacking the necessary learning explanation or learner action _is_. Evaluate equitable learning opportunities, but leave ARIA/DOM/device testing to technical QA. Use the Persona's abstract 2D/3D, sandbox, Scene, Quest, media and simulation design palette without promising unimplemented runtime features.

## Six equal pedagogical criteria (0–10)

| Criterion                     | Core question                                                                                                                                                  |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Learning completeness**     | Does each approved Skill have **enough actual teaching**—text, model, interaction or combination—to be learned?                                                |
| **Learning progression**      | Is the route from prerequisites through explanation and guided activity to increasing learner independence logical and complete?                               |
| **Conceptual clarity**        | Are concepts accurate and understandable, with effective examples, contrasts and correction of misconceptions?                                                 |
| **Practice & transfer**       | Can the learner apply, make and repair mistakes, receive explanatory feedback, and try unfamiliar cases where warranted?                                       |
| **Interaction effectiveness** | Does each Scene, simulation, video, image, Quest, text or sandbox **earn its place**? Are there pointless duplicates or activity replacing necessary teaching? |
| **Experience coherence**      | Is the whole Lesson purposeful, well-paced, cognitively manageable and inclusive, without contradictions or abrupt jumps?                                      |

For **every approved learning outcome**, identify where the learner actually encounters/explores the concept, practices or reflects, receives useful feedback and can apply it. A capable interactive Scene may provide all of these; **do not require a minimum word, Section, block, Scene or media count**. Conversely, a `production.purpose` or component title alone is not learning content.

**Calibration:** score each criterion as an integer. 0–3 = fundamentally absent/harmful; 4–6 = substantial gaps; 7 = usable but uneven; 8 = strong; 9 = exceptionally well-supported; 10 = unusually complete with no important improvement apparent. Cite specific Section/Scene/learner-path evidence; this is an expert diagnostic, **not** a measurement of real student achievement.

**Stage 4 PASS gate:** six scores sum to **at least 51/60 (85%)**, **each ≥7/10**, and **no unresolved major or blocker pedagogical defect** (for example, an unteachable outcome, essential absent feedback, contradiction or inaccessible essential learning route). A strong average cannot hide a critical weakness. **90% is an optional aspiration, never a reason for another pass**. Avoid cosmetic edits and score inflation.

## Autonomous Evaluate → Improve → Re-evaluate

An explicit request to execute Stage 4 **already authorizes bounded editorial repairs**. Do not stop at a scorecard and ask the owner to authorize the same stage again.

1. **Baseline.** Verify Lesson PR/branch, Stage 1 methodology, accepted Stage 3 history, current `draft.ts` and commit/**source blob SHA**. Read the _whole_ intended journey from the learner's perspective; score all six criteria. Identify **at most three highest-impact real defects** with specific source paths and learner consequences. Record baseline findings and the initial SHA **in the invoking chat before editing**, never in PR comments or the PR description.
2. **Improve.** Directly repair the consequential pedagogical problems in the same Lesson source: revise learning progression, explanation, practice, transitions and feedback; consolidate or differentiate repetitive Scenes/media; simplify needless interaction. For substantive learner copy, explicitly assume the [Educational Screenwriter](../../personas/educational-screenwriter.persona.md) role **in the same chat**, with attribution. Commit coherent in-scope changes. **No extra permission prompt**, new Review PR, or Stage 2/3 handback.
3. **Re-evaluate the entire updated Lesson**, not only touched nodes, against all six criteria and every target Skill. Record the actual correction commit/source blob SHA and changed findings. Check for new confusion or gaps introduced by edits.
4. **Stop or repeat intelligently.** If the PASS gate is met, **stop immediately**. Otherwise, if a substantive in-scope correction can help, repeat steps 2–3, **at most three correction cycles total per Stage 4 invocation**. Stop early if another cycle has no credible learning benefit, or a genuine authority decision prevents progress. Do not chase 90–100%, add filler or spawn a self-review loop.
5. **Handoff.** On PASS, update the Stage 4 checkbox and neutral review-completed notice in the same Lesson PR, and give the verdict plus `do lesson stage 5 for PR #N` **in chat only**; do not automatically start Stage 5 or Stage 6. If still under threshold, with a major defect, or blocked by ownership after the permitted passes, leave Stage 4 **unchecked**; report **BLOCKED** and a concrete next action/owner **only in chat**. In the PR, note only that the review was performed at the reviewed source SHA. Never fabricate completion to avoid another invocation.

**Editorial boundaries:** preserve approved Stage 1 outcomes, Skill identities, audience, Methodologist and Assessment Architect decisions, Course neutrality, immutable source identities and **explicit owner-required E2E type coverage**. A feature may be pedagogically redundant but technically mandatory in a given E2E test: differentiate its educational purpose or disclose the trade-off; do not silently delete it. A need to redefine the outcomes, scoring or approved scope is a real owner/role decision, not a reason to improvise or automatically restart an earlier stage. Stage 3's completed verdict remains tied to its original SHA; Stage 5 will perform final integrated methodology compliance.

## Reporting boundary — assessment details in chat only

**In the invoking chat only:** report **initial → final scores** for all six dimensions and the aggregate `%`, supporting evidence, material problems and repairs, correction cycles, original and corrected **commit/blob SHAs**, blockers/owners, and the **PASS/BLOCKED** verdict on the actual final source. Report technical checks only if they were really run; a Draft green check is **not** typed-source validation. Stage 4 PASS does **not** mean media readiness, Quiz/mastery approval, localization, Stage 5 methodological acceptance or permission to merge.

**In the Lesson PR:** you may mark Stage 4 complete only when its gate is met and leave a neutral statement that the review was performed, with the reviewed source commit/blob SHA for traceability. **Never publish any assessment specifics** in the PR description, conversation comments, review comments, or review summaries: no numeric scores, aggregate percentage, PASS/BLOCKED verdict, qualitative judgments, specific findings, identified defects, proposed or applied corrections, rationale, or detailed recommendations. Do not post a link to an externally accessible detailed review as a workaround. Keep full assessment and any blocked next action in the invoking chat. This rule also covers the optional independent Experience Reassessment, whether or not historical PR comments already contain assessments. Do not retroactively alter historical comments without separate authorization.

Present **one next action**: Stage 5 on PASS, or an explicitly described owner decision / authorized continuation when blocked. Do not ask for additional work merely to make a passing 85–89% look like 90%.

## Optional independent Experience Reassessment — not Stage 4.1

**Owner-only invocation in a new chat:** `do lesson experience reassessment for PR #N`, ideally **after initial Stage 4 and before Stage 5**. This is an optional second perspective, **not** mandatory for a passing score and **never** an automatic third reviewer.

1. New agent reads the Stage 1 methodology and **entire latest Lesson source**, forms an initial six-dimensional score and grounded findings **before looking at the earlier Stage 4 numbers**. Only after fixing the initial judgment in chat may it consult earlier review material if available; do not require detailed review notes in the PR.
2. The invocation authorizes direct, bounded corrections in that **same** Lesson PR; use the same rubric, threshold, full-source re-evaluation and up to three substantive correction cycles for this separately requested reassessment. Preserve author and SHA evidence.
3. Report the independent final verdict and comparison with earlier evaluations **only in chat**, while preserving the earlier evaluation and Stage 3's historical SHA. If a major defect remains, leave Stage 4 unchecked; if corrected, update its completion checkbox. Record only the reassessment-performed fact and reviewed source SHA in the PR. **Do not automatically trigger further reviews.**
4. If Stage 5 is **already complete**, do not silently edit its accepted source or reopen Stage 3–5: offer read-only findings or request explicit authorization for the downstream editorial/revalidation change.

All technical structure, resource production and CI gates remain separately mandatory; this Skill deliberately evaluates **learning**, not code.

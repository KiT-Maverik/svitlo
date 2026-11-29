# Evaluate and Improve Lesson Experience

**Stage:** Lesson Stage 4 — Learning Experience Review and Improvement. **Persona:** [Learning Experience Expert](../../personas/learning-experience-expert.persona.md). **Coordinator:** [Create Lesson Flow](./create-lesson-flow.skill.md). The existing Lesson `draft.ts` and its PR remain the only source and stage tracker. No new Stage 4.1, YAML, report file, scoring schema or workflow entity.

## Goal — a complete experience, not a technical review

Take the **entire authored Lesson** after completed Stage 3, evaluate it **as a learner would experience it**, correct substantial pedagogical defects, and re-evaluate the result. **Stage 4 must not PASS a technically impressive but educationally thin Lesson.** It should be possible for a learner from the approved audience to reach the approved outcomes through a coherent, age-appropriate, inclusive instructional journey when the described future media and interactions have been produced.

**Stage 4 is not:** UI Kit/component auditing; TypeScript, Zod, UUID, child structure or allowed-ContentBlock checking; materializer/generator analysis; checking physical media binaries, licenses, resource links or production readiness; CI/job execution as the expert's evidence of pedagogy. These belong to CI, Coding Agent, media production, technical reviewers or QA. This editorial Skill does not substitute for those separate gates.

Read the [Learning Experience Philosophy](../../docs/architecture/learning-experience-philosophy.md), approved methodology and real Skill definitions, complete latest authored Lesson `draft.ts` with its learner-facing source-language copy, authored Scene/media/Quest teaching plans and Stage 3 content findings. Do **not** read UI Kit/Engine renderer internals merely to inspect implementation availability; use the abstract learning-design palette in the Persona. The Stage 4 specialist continues in the **same Stage 3 review chat** with an explicit role switch. Its review is not an additional independent-chat sign-off. An optional independent reassessment is defined below.

**Designed experience vs delivered implementation:** treat a well-specified, planned illustration, video, audio, animation, interactive Scene, sandbox, 2D/3D simulation or Quest as a definite *instructional* experience, even if its binary/runtime does not yet exist. Judge what the learner will see, do, learn and receive as feedback. Request a complete pedagogical scenario if this is unclear; leave actual resource generation, runtime availability and technical accessibility verification to later stages. Do not add `production.readiness`/`accessibility`/`offline` keys, author-level `TODO (BLOCKER)` markers or imaginary filenames to work around unfinished technical production.

## Six-dimensional evaluation

Score each dimension as an **integer 0–10**, using evidence from the **full learning path**. All six are equally weighted.

| Dimension | Editorial question |
| --- | --- |
| **Learning completeness** | Is there sufficient teaching, explanation or *equivalent active experience* for **each** approved outcome? Is any key concept missing, even if a Section or asset exists? |
| **Learning progression** | Does the sequence connect prerequisites to new ideas and move from supported examples to increasingly independent understanding, without gaps or unjustified jumps? |
| **Conceptual clarity** | Are explanations/models/contrasts scientifically or academically correct, comprehensible for the audience and capable of correcting common misunderstandings? |
| **Practice & transfer** | Does the learner have meaningful opportunities to predict/try, make and repair mistakes, receive explanatory feedback, retrieve or apply knowledge in a new context when appropriate? |
| **Interaction effectiveness** | Does each Scene, video, 2D/3D model, sandbox, image, text or Quest earn its place pedagogically? Are interactions redundant, decorative, compulsory without value, or displacing necessary teaching? |
| **Experience coherence** | Does the Lesson feel like one purposeful, comprehensible, appropriately paced and cognitively manageable journey, with equivalent opportunities to learn across relevant access needs? |

**Score anchors (apply to each dimension):** 0–3 = fundamental absence or harmful design; 4–6 = meaningful shortcomings; 7 = sufficient but uneven; 8 = strong, with minor opportunities; 9 = exceptionally well-supported for the actual scope; 10 = unusually complete with no identifiable material improvement. Do not inflate a score to justify an earlier edit or invent evidence; a shorter, clearer Lesson may score better than a longer one.

**Quality threshold:** `score = round(100 * sum(six scores) / 60)`, with **PASS** allowed only when:
- The six-score total is **at least 51/60 (85%)**.
- **Each dimension is at least 7/10**.
- **No unresolved major or blocker pedagogical defect** remains, including an unteachable approved outcome, contradictory content, missing essential feedback or inaccessible essential learning path.

An average never overrides a major defect. **90% is desirable but optional**, not another gate. These are a structured **expert judgment rubric**, not a machine-verifiable learning outcome, claim of measured student performance, or invitation to add filler for points.

**Coverage invariant:** map *every approved Skill/outcome* to the instructional explanation/model, learner action or practice, misconception feedback and independent-use opportunity that actually develops it. Coverage may be achieved by excellent interactive teaching **without a text quota**; it must be visible in the authored script, not presumed from a Scene name or `production.purpose`. Distinguish future Assessment Architect-owned Quiz/Flashcard evidence from teaching/practice that the current Lesson must already provide.

## Autonomous procedure — Evaluate → Improve → Re-evaluate

A request to **do Lesson Stage 4** authorizes all necessary **in-scope editorial improvements** in the same PR and chat, with no extra permission prompt after each diagnosis. Execute the actual work before returning the final result.

1. **Inspect and pin baseline.** Reconcile the Lesson PR, current branch/HEAD, complete `draft.ts`, approved Stage 1 methodological scope, Stage 3 accepted source SHA and existing revisions. Record the initial commit + source *blob SHA*. Reconstruct the learner's full path in consumption order. Assume complete planned media/Scenes as authored; do not treat unfinished physical assets as a pedagogical deficiency.
2. **Evaluate the whole Lesson before editing.** Map every intended learning outcome through the full path, assign the six initial scores, and identify **up to three highest-impact concrete pedagogical defects** with exact Section/block/Scene identifiers and learning consequences. Distinguish a genuine lesson-level problem from a stylistic preference or unavailable resource. Record substantive baseline findings and source SHA **in the existing PR before edits**; a brief, grounded diagnostic suffices.
3. **Improve the canonical Lesson immediately.** Fix the most consequential issues together: strengthen explanations or interactive learning instructions, add missing examples/practice/feedback, eliminate or repurpose redundant media/Scenes, adjust sequencing/transitions, simplify cognitive load, and make the learning opportunity inclusive. An interaction may replace prose when it actually teaches the concept. For substantive learner-visible copy, explicitly switch to the [Educational Screenwriter](../../personas/educational-screenwriter.persona.md) role **within this chat** and record attribution. Commit coherent corrections to the existing `draft.ts`; keep the approved Methodologist scope and Stage 3 historical review SHA unchanged.
4. **Re-evaluate the *entire* resulting Lesson**, not merely changed nodes. Score all six dimensions independently from the final content; verify outcome coverage, regressions, redundancy and access equivalence. Record the new commit/source blob SHA and the evidence-based difference. If it meets the quality threshold, **stop** and PASS. If material defects remain and another in-scope correction would be educationally valuable, repeat steps 3–4, **up to three substantive correction cycles in total** during this invocation. Never require three cycles when one is enough; never chase 90% or optimize score wording.
5. **Close with an actionable verdict.** On PASS, check Stage 4 in the Lesson PR and recommend Stage 5 Methodology Compliance; stay in the Stage 3/4 chat. If a genuine authority decision blocks repair, or after three cycles the quality threshold is unmet, record **BLOCKED / changes needed** on the actual latest SHA, specify the unresolved learner impact and owner, **leave Stage 4 unchecked**, and provide one concrete next action. Do not fabricate a PASS, ask the author to click again for an already authorized correction, or create an automatic loop.

**Boundaries:** preserve Lesson/Skill/Section and Block identities, the approved Stage 1 outcomes/age/assessment obligations, Assessment Architect-owned correct answers/scoring and Course neutrality. An explicit owner-required technical E2E coverage inventory is a real constraint: do not silently delete required types or Scenes to improve the experience score. Reuse, differentiate or reorganize them pedagogically; report any irreconcilable trade-off to the owner. If improvement requires a different Skill, objective, Methodologist scope, Question scoring policy, or new owner decision, record that specific authority blocker rather than improvising approval.

**Pragmatic efficiency:** prioritize substantive problems, not an exhaustive list of style nits. Make no more than three correction passes, and stop early when further edits have no demonstrable learner benefit. One coherent commit per meaningful pass is sufficient; do not require a new PR, workflow, rubric document or comment for each score change. If a problem remains beyond the three cycles, finish the run with honest evidence and offer the owner a separately authorized continuation or independent reassessment rather than restarting silently.

## Compact source-pinned report (same Lesson PR and user chat)

Use one concise scorecard for the **initial and final** source revisions, plus:

- Six dimensions, each initial → final `/10`, and overall initial → final `%`; meaningful evidence behind ratings (no bare ungrounded percentages).
- The highest-impact **up to three** initial findings, exact source paths/learning consequences, and the actual changes made; remaining major issues, if any.
- Baseline and corrected **commit SHA and Git source blob SHA**; number of improvement cycles, who authored bounded Screenwriter changes, and actual checks (if any). Distinguish editorial evaluation from CI/technical validation.
- **PASS** only when the numeric gate *and* the substantive-no-major-defects gate hold; otherwise **BLOCKED** with a concrete reason. Stage 4 PASS is a pedagogical verdict, not Stage 5 methodology approval, Stage 6 asset/Scene readiness, translation review, or permission to merge.
- Exactly one recommended next step: normally `do lesson stage 5 for PR #N` on PASS, or the specific blocked decision/authorized Stage 4 continuation. After PASS, optional further cosmetic improvement is **not** a requirement.

Do not create a parallel `experience-review.md`, Stage 4 score fields inside `draft.ts`, a separate Issue, new PR or Stage 4.1 checkbox. Preserve Stage 3's actual original review/source SHA and completed status. Downstream Stage 5 reviews the complete latest Lesson and owns the final methodology-compliance verdict on its own new SHA.

## Optional independent Experience Reassessment (new chat, not Stage 4.1)

**Invocation:** `do lesson experience reassessment for PR #N`. This is **owner-initiated**, never a mandatory transition or an automatic consequence of a particular number. Prefer doing it **after the normal Stage 4 and before Stage 5**. Reuse the **same Lesson PR** and branch; no extra Stage, Issue or tracker.

1. Start in a **different chat/context**. Read the Stage 1 methodology, current full Lesson source and instructions. **Form and write a provisional independent six-score verdict and substantive findings before viewing the previous Stage 4 *scores***, to reduce anchoring; only then read its historical corrections and evidence to avoid repeating completed work. Source and approved intent always take priority over earlier ratings.
2. If there is a real pedagogical defect, owner authorization to perform the reassessment includes bounded corrective edits within this Stage 4 remit. Correct in the existing `draft.ts`/PR, reassess the entire updated Lesson, use the same quality gate and maximum three substantive correction cycles **for this separately authorized reassessment invocation**. Preserve source/reviewer attribution and Stage 3 historical evidence.
3. Record the new independent assessment and SHA-pinned verdict as **a revision of Stage 4 evidence**, not a second mandatory approval or retroactive rewrite of the initial specialist's findings. A new failed verdict leaves Stage 4 blocked until resolved; a passing new verdict supersedes the latest quality score without erasing history. **Do not automatically spawn a third independent reviewer.**
4. If Stage 5 has **already been completed**, do not silently reopen completed Stage 3–5 gates or edit a Stage-5-accepted source without separately authorized downstream integration/revalidation. Offer a read-only assessment or an explicit owner decision about post-Stage-5 edits instead.

Technical structural checks remain with CI and production gates. This optional independent view tests **pedagogical judgment**, not the correctness of the compiler or media files.

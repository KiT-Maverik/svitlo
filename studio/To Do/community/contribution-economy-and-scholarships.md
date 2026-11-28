# Contribution Economy — Earned Access, Credits and Scholarships

**Status:** Product/architecture idea only; not implemented, funded, priced, legally approved, or authorized for launch.
**Area:** community, growth, accessibility, scholarships and educational-content production.
**Relationship:** extends [Crowd AI Contributor Studio](./crowd-ai-contributor-studio.md) without replacing its translation/quality/Git-first editorial workflows. Complements [Fair Reputation](./fair-reputation.md), [Referral & Subscription Credits](../growth/referrals-and-subscriptions.md), [Ukraine Scholarships](../growth/scholarships-ukraine.md), and [Opt-in Handwriting Dataset](../assessment/handwriting-dataset-opt-in.md).

## 1. Product thesis

Svitlo may become a reciprocal educational ecosystem:

1. A user chooses a task that **Svitlo actually needs**.
2. They contribute useful work: AI-assisted localization, review, educational content, accessibility, quality reports, or consensual handwritten mathematics data.
3. Svitlo verifies the contribution, and qualified editors approve it where required.
4. The contributor receives **internal contribution credits** (working name: _Svitlo Coins_), or other forms of recognition, according to a published policy.
5. The contributor can apply eligible credits toward their own optional Svitlo paid features **or** direct an equivalent Svitlo-funded entitlement toward a recipient through an approved scholarship program.

The mission is to increase accessible educational content, grow an active international community and sustain the platform while keeping **essential learning available regardless of a user's ability or willingness to contribute**.

**Product distinction:** an internal credit earmarked for a Svitlo entitlement is _not money_, a charitable donation, an OpenAI token, a crypto asset, a financial investment or a redeemable cash balance. Do not advertise a transfer of funds to a child when only a premium access entitlement was issued.

## 2. Contributor task marketplace

An optional Contributor Studio catalog could present distinct task families:

| Family                       | Illustrative task                                                                  | Acceptance owner                                     | What actually adds value                                                  |
| ---------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------- |
| AI-assisted translations     | Translate a reviewed Lesson into a needed locale, using Copy → external AI → Paste | Technical validation + independent linguistic review | A new genuine reviewed locale, not repeated attempts                      |
| Authoring                    | Develop methodology, instructional text, scenario, accessibility descriptions      | Authorized Methodologist/Screenwriter/editor         | Evidence-based educational content under the **existing entity workflow** |
| Assessment                   | Draft/review a real Question Bank or Flashcard Bank                                | Independent bank workflow + specialist review        | Valid, distinct, pedagogically correct questions/cards                    |
| Scientific/editorial reviews | Identify and resolve factual, accessibility or terminology defects                 | Qualified reviewer                                   | Correct, auditable findings, not arbitrary comment volume                 |
| Quality assurance            | Reproduce a real issue on supported hardware or assist with screen-reader audits   | Authorized technical reviewer                        | Reproducible, new, actionable defects                                     |
| Handwriting dataset          | Draw **20 prompted formulas** via mouse, touch or stylus                           | Data quality/consent gate + authorized curator       | Valid, diverse, rights-cleared labeled samples                            |
| Community support            | Approved localization or accessibility contributions                               | Scope-specific reviewer                              | Measurable service to another user                                        |

Do not award credits merely for an LLM invocation, copied text, finished chat, empty review, number of clicks or unreviewed task submission. Complexity and usefulness vary substantially; rates are proposals to be experimentally calibrated. A task's public description should show scope, time estimate as **non-guaranteed**, reward or expected range, status/approval criteria, likely review latency, data-sharing notice and whether funds/entitlements have actually been budgeted.

### Example: “Write 20 formulas”

- Svitlo selects a **balanced set** of 20 prompted mathematical expressions (e.g. digits, operators, fractions, exponents, parentheses, roots), provides readable target notation with accessible alternatives, and lets the volunteer draw each one.
- Collect the minimum useful signal: target structured expression/LaTeX label, drawn stroke boundaries and coordinates, device/input modality, normalized canvas geometry, minimal quality metadata and a versioned prompt ID. Timestamps, pressure/tilt and raw screenshots are **optional**, justified by actual research needs and privacy review; do not collect unnecessary identifying metadata.
- The participant can preview, clear, redraw, skip individual prompts and withdraw. Drawing is **not** a graded mathematical answer; refusals must not affect learning progress.
- Submission becomes `pending quality review`, not immediately accepted training data. Duplicate traces, automated spam, wrong labels, disallowed content and unusable strokes are quarantined/rejected with a fair appeal path. Favor sampling diversity, not unlimited repetition of easy expressions.
- Where participants are children, do not launch data collection or rewards until lawful guardian/learner consent, age-appropriate design, retention, licensing, secure storage, deletion/withdrawal and access controls are approved. Avoid pressuring minors to contribute for access; do not condition scholarships or ordinary lessons on uploading handwriting.
- The future recognition model may be local/offline; **collecting a dataset does not mean a handwriting recognizer is implemented**. Training and benchmark datasets need disjoint contributors/formulas where feasible to reduce leakage; evaluate real generalization and representation of different writing abilities/devices.

The dataset can grow incrementally **before** model training, if actual safety/privacy and evidence requirements are satisfied. See [Handwriting Data Collection](../assessment/handwriting-dataset-opt-in.md) and [Local Recognition](../assessment/handwriting-local-recognition.md).

## 3. Credits vs reputation vs learning progress

These are different concepts and must not share one mutable score:

| System                         | Meaning                                                                      | Transfer/redemption                                                                            |
| ------------------------------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Learning mastery / Skills      | Evidence of educational achievement                                          | Never purchasable or transferable                                                              |
| Community reputation           | Helpful, verified participation and trust signals                            | Not currency; no guaranteed cash/entitlement                                                   |
| Contribution credits (“Coins”) | Conditional internal account entitlement earned for **accepted** useful work | Proposed use for Svitlo benefits or allocated scholarship entitlements, under a bounded policy |
| Actual donations / grants      | Real-world money handled by a lawful operator                                | Separate payment, accounting and charity/legal compliance                                      |

A contribution can be recognized publicly **only with consent**; scholarship recipients and children's sensitive circumstances must never be publicly identifiable by default. No competitive leaderboard targeting children, coercive streaks or exploitative quotas.

### Illustrative earn-and-spend experience

1. User sees a fixed-scope task and **proposed** reward: “Draw 20 formulas — up to 5 Coins upon acceptance.” Numbers are not approved exchange rates.
2. User submits; credits are shown as `pending`, with quality-check result/appeal instructions.
3. After actual acceptance and a no-duplicate check, credits are `settled` in an auditable account ledger.
4. A later, separately authorized program may let the user redeem an agreed bundle for their own Svitlo Premium entitlement, or allocate that bundle to a scholarship access pool.
5. The system issues an actual entitlement/voucher to a qualified recipient **only once**, recording allocation without exposing their identity.
6. If a contribution is demonstrably fraudulent, the policy must define investigation, appeals and reversal boundaries; do not silently erase earned rights or reclaim a child's granted access without safeguards.

Do not assume that the name “Coin” implies a blockchain. The preferred MVP is a **non-transferable, non-withdrawable, service-scoped internal ledger**; decide whether using “credits” rather than “coins” gives clearer consumer expectations.

## 4. Scholarship allocation and honest accounting

Two proposed redemption paths:

- **Self-use:** redeem internal credits for a time-bounded Svitlo paid-feature entitlement, if a permissible paid tier exists. Publishing an exchange value requires marginal-cost and displaced-revenue analysis and consumer-law review.
- **Scholarship route:** donate the _right to a Svitlo entitlement_, not cash. Svitlo creates a restricted scholarship entitlement from an approved budget or partner-funded pool and allocates it to a verified eligible recipient under the scholarship program's own rules. The contributor may see anonymized impact (“one month of Svitlo access allocated”), **only after allocation occurs**; pending credits are not yet scholarships.

The scholarship program, selection policy, funding cap, waiting list, recipient safeguarding, duration, geographic eligibility and approval remain owned by [Ukraine Scholarships](../growth/scholarships-ukraine.md) (and any future programs). An orphan or family member must **not** expose their background to volunteer contributors for them to pick recipients. Distinguish orphans, children deprived of parental care, single-parent households and large families rather than treating them as interchangeable.

**Financial truthfulness example:** if 100 Coins unlock one month's optional Svitlo Premium, a contributor directing 100 Coins to “Велика родина” has sponsored **one internal access entitlement under the approved policy**; they have not made a $10 tax-deductible donation unless an actual separate payment and eligible legal arrangement occurred. Disclose when a charitable contribution exists and who its legal recipient is.

Credits must not create an unfunded unlimited obligation: use an explicit sponsor-funded entitlement inventory or a capped issued-benefit budget; show “not yet available” when the program cannot honor redemption, rather than offering impossible rewards.

## 5. Minimum trust and ledger boundaries (concept, not API)

Proposed lifecycle: `available task → reserved/assigned → submitted → validation → editorial acceptance/rejection → settled credit → redeemed/allocated/expired/refunded according to published rules`. Separate revocable **task reservation** from final earned credit.

At implementation time, define:

- Stable user/contributor identity and explicit acceptance of versioned task terms; deduplicate accounts without requiring intrusive identification for every basic task.
- Stable task and content source SHA, unique submission/acceptance IDs, verifier identity and the actual evidence of acceptance. Credits attach to the **accepted artifact**, not to a user-provided “I used Astra High” claim.
- Idempotent reward issuance and redemption with transactional balance changes, replay protection, immutable audit history (with privacy-preserving retention), and restrictions on cross-account gifting.
- Clear rules for partial acceptance, second reviewers, conflicting contributions, duplicate/near-duplicate data and contested reversals.
- Separate source-of-truth for accounts/credit entitlements versus Git-first **educational content**; do not store dynamic user account balances in a textbook's canonical TypeScript, or create a second source of editable pedagogical truth.
- Anomalous/automated submissions, scripted handwriting, synthetic duplicates, false reports, self-review, collusion, family-account farming and attempts to manufacture scarcity.
- Strict separation of contributors, independent reviewers, authorized reward approvers and scholarship administrators. An AI judge cannot mint, transfer or redeem credits.
- Limits on credit issuance and redemption, caps for low-value/repeatable tasks, diverse-sample quotas and dispute/appeal support.
- Protection for minors: eligibility and reward terms by age and region, no pressure to perform labor, appropriate guardian consent and adult-supervised financial decisions as applicable.

Do not force external AI-provider plan integrations: the initial [Crowd AI](./crowd-ai-contributor-studio.md) experience can use **Copy prompt+JSON → paste into personally chosen AI app → paste output → client/server validate**, with source-SHA and independent review. This works without directly attaching any ChatGPT/Claude subscription to Svitlo. The user remains responsible for complying with their provider's terms, and Svitlo must not solicit prohibited account sharing or personally identifying data. Later managed plan-usage integration or paid rewards tied directly to it require separate legal/provider approval.

## 6. Unit economics and network effects

The relevant question is **not** “How many Coins equal $10?” until the cost and consequences of issuing the actual entitlement are measured.

For task class `t`, define:

- `V_t`: defensible avoided internal cost or independently measured marginal educational/product value for **one accepted-equivalent** unique task.
- `p_t`: probability a submitted task is genuinely accepted.
- `C_gate,t`: validation, AI judge and triage cost **per submission**.
- `C_editor,t`: incremental human/editorial review and integration cost **per accepted task**, excluding work needed identically in the alternative.
- `C_ops,t`: additional storage, moderation, security/abuse and support per accepted task.
- `C_reward,t`: actual marginal service cost plus expected paid revenue displaced by rewards.
- `C_fixed`: development, security, compliance, training, marketing and community management fixed costs, allocated across a realistic volume.

Illustrative contribution economics:

```text
Net value per accepted useful task
  = V_t - (C_gate,t / p_t) - C_editor,t - C_ops,t - C_reward,t
    - allocated share of C_fixed
```

If the result is negative, a task can still make strategic sense because of genuine international coverage, social impact, community retention or acquisition — but **do not double count** users as both “saved ad spend” and as an independent revenue windfall without incremental attribution and controls.

### Scenario examples — strictly hypothetical, not vendor quotes or promises

| Task                          |                                Avoided production cost | Extra crowd validation, review, ops, rewards | Net before fixed costs |
| ----------------------------- | -----------------------------------------------------: | -------------------------------------------: | ---------------------: |
| One Lesson-locale translation |                                                  $0.10 |                                        $0.08 |             **+$0.02** |
| 20-formula sample task        | $0.30 estimated replacement acquisition/labeling value |                                        $0.15 |             **+$0.15** |
| Question Bank                 |                                                  $0.70 |                                        $0.30 |             **+$0.40** |
| Lesson scenario               |                                                  $1.50 |                                        $0.50 |             **+$1.00** |
| Complex Lesson artifact       |                                                  $4.00 |                                        $1.50 |             **+$2.50** |

These are **scenario knobs only**, not demonstrated prices of equivalent-quality content, reviewed human labor or recognized handwriting dataset value. A 20-formula batch cannot be valued by its number of strokes alone; paid annotation, licensing and distribution might be the costly part. Data quality can be negative if accepted incorrectly.

A hypothetical **$10 retail Svitlo subscription** is not a $10 incremental cost. Measure marginal server/bandwidth/service cost, actual expected displaced conversion, duration, abuse and any paid-provider quota. An entitlement can be low marginal cost _without_ being financially free to provide. Conversely, new users may bring referrals, future paid conversions or partner grants, but this must be observed, not assumed.

Potential positive feedback: **more contributors → more reviewed content and labeled samples → more languages and useful features → more learners → more prospective contributors**. Validate each conversion step; language availability alone does not guarantee visitors or paid users.

### Metrics for the smallest test

- Unique active contributors; task start-to-submission and approval conversion; contributor D7/D30 retention; percent returning without rewards.
- Accepted **new** instructional content/locales, value-weighted task completion, editor minutes per accepted item and reject/retry causes.
- Per-task validation, storage, consent/admin costs, reward liability, credit burn/redemption rate, subscription cannibalization, new _incremental_ users.
- Handwriting: consented unique writers/devices, expression coverage/diversity, verification yield, annotation disagreements, deletion/withdrawal requests and holdout recognition quality.
- Scholarships: credits pledged versus **actual entitlements issued**, redeemed and used, with privacy-safe reporting; no public beneficiary lists.

## 7. Phased pilot and stopping rules

**Phase 0 — policy, budgets and consent:** establish minimum free-learning guarantee, paid-tier terms, youth protection, privacy/handwriting rights, provider restrictions, who reviews and signs off, capped entitlement budget and an honest scholarship disclosure. No credit issuance to real users without this.

**Phase 1 — two controlled task families, no monetary credits:** (a) one-per-Lesson Copy/AI/Paste translation, (b) an **adult-only or otherwise legally consented** stand-alone 20-formula handwriting pilot. Track accepted artifacts and pretend ledger internally; supply voluntary recognition rather than tradable points.

**Phase 2 — limited closed rewards:** eligible authenticated contributors, defined quality gates, idempotent audit ledger, task caps, clear appeals, optional reward redemption only after measured economics and legal check. Avoid public transferable balance and “earn a living” language.

**Phase 3 — scholarship entitlement allocation:** connect to an actual funded and privacy-reviewed scholarship program, without equating credits and charitable cash; distinguish entitlement allocation from beneficiary usage and public reporting.

**Phase 4 — other task families:** questions, flashcards, specialist reviews, content and verified QA, with genuinely independent reviewers and existing entity-owned workflows.

**Stop/adjust** if rejection or fraud exceeds bounds, reviewers cannot keep up, sample diversity collapses, privacy rights cannot be honored, children are incentivized coercively, rewards are unaffordable, or community participation does not create measurable value.

## 8. Open decisions

1. Is the internal unit called `Coins`, `Contribution Credits` or something else, and is it explicitly non-monetary/non-transferable?
2. Which optional Premium features can be earned without restricting core educational access? How does this interact with [Referral Credits](../growth/referrals-and-subscriptions.md)?
3. Can contributors earmark earned credits for scholarship _entitlements_ and who funds/authorizes those redemptions? Is later real-donation support entirely separate?
4. Who approves reward rates, caps, expirations, refund/reversal and appeals; how is financial exposure limited?
5. What age groups may contribute? Should handwriting collection start with consenting adults only before any child participation?
6. What license and model-training rights apply to stroke data, text and derived datasets; can consent be withdrawn after training?
7. What coverage/diversity policy selects mathematical expressions, devices and writing modes, and how are labels verified affordably?
8. How do reviewers prevent contributor/reviewer collusion and duplicate work across branches, aliases and languages?
9. Which economic measurements justify moving from reputation to paid-entitlement redemption?
10. How should social impact be reported without overstating donations or publicly identifying scholarship children?

**Backlog note:** This document is a decision-making input, not a new mandatory accounting contract, scholarship eligibility rule, approved reward policy, model-training plan or implementation authorization.

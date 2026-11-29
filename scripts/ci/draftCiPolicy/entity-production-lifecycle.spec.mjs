/** Regression for owner-approved Draft→Ready state boundary.
 * Instruction-only test; it does NOT manipulate GitHub PR state or pretend
 * that a Draft targeted TypeScript result proves an entire Lesson or materialization.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

const text = name => readFileSync(new URL('../../../' + name, import.meta.url), 'utf8');
const workflows = [
  [
    'course',
    'studio/skills/course-workflow/create-course-flow.skill.md',
    'scripts/ci/courseMaterialization/typed-course-gate.mjs',
  ],
  [
    'lesson',
    'studio/skills/lesson-workflow/create-lesson-flow.skill.md',
    'scripts/ci/lessonMaterialization/lesson-typed-gate.mjs',
  ],
  [
    'episode',
    'studio/skills/episode-workflow/create-episode-flow.skill.md',
    'scripts/ci/episodeMaterialization/episode-gate.mjs',
  ],
  [
    'assessment',
    'studio/skills/assessment-workflow/create-assessment-flow.skill.md',
    'scripts/ci/assessmentMaterialization/assessment-gate.mjs',
  ],
  [
    'questions',
    'studio/skills/lesson-workflow/create-questions-flow.skill.md',
    'scripts/ci/bankMaterialization/bank-typed-gate.mjs',
  ],
  [
    'flashcards',
    'studio/skills/lesson-workflow/create-flashcards-flow.skill.md',
    'scripts/ci/bankMaterialization/bank-typed-gate.mjs',
  ],
];

test('all six production Skills retain Draft through intermediate stage and materialization', () => {
  for (const [kind, skillPath, gatePath] of workflows) {
    const skill = text(skillPath);
    assert.match(skill, /Draft/i, kind);
    assert.match(skill, /materializ/i, kind);
    assert.match(skill, /Ready/i, kind);
    assert.match(skill, /human QA|Stage 10|Stage 8 QA|seven-stage|seven stages|review/i, kind);
    const gate = text(gatePath);
    assert.match(gate, /!pr\.draft/, kind + ': materialization requires Draft');
    assert.match(gate, /!again\.draft/, kind + ': source HEAD must still be Draft');
  }
});

test('Draft entity checks use TypeScript only, not early Zod or materialization', () => {
  const agent = text('AGENTS.md');
  const skill = text('studio/skills/lesson-workflow/create-lesson-flow.skill.md');
  const targeted = text('.github/workflows/typescript-targeted.yml');
  const workspace = text('.github/workflows/typescript-workspace.yml');
  const full = text('.github/workflows/typescript-full.yml');
  assert.match(agent, /six multi-stage entity production PRs/);
  assert.match(skill, /after a successful Stage 2 or independent Stage 3 review/);
  assert.match(skill, /Draft `TypeScript \/ targeted` checks changed source files/);
  assert.match(targeted, /name: TypeScript \/ targeted/);
  assert.match(targeted, /github\.event\.pull_request\.draft/);
  assert.match(targeted, /workflow_dispatch/);
  assert.doesNotMatch(targeted, /check-lesson-draft|Zod|lesson_draft|materialize/);
  assert.match(workspace, /name: TypeScript \/ workspace/);
  assert.doesNotMatch(workspace, /check-lesson-draft|Zod|lesson_draft|materialize/);
  assert.match(full, /workflow_call/);
});

test('ordinary complete coding PR becomes Ready and retains latest-head checks', () => {
  const agent = text('AGENTS.md');
  const labels = text('studio/rules/github-labels-and-naming.md');
  const ci = text('studio/rules/ci-workflow.md');
  for (const source of [agent, labels, ci]) {
    assert.match(source, /Ordinary coding/i);
    assert.match(source, /Ready/i);
  }
  assert.match(ci, /Ordinary coding, feature, infrastructure and documentation PRs are unaffected/);
  assert.match(ci, /Full applicable Required contexts and final Ready checks remain compulsory/);
});

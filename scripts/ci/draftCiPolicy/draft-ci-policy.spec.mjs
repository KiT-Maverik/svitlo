import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const workflow = name => readFileSync(new URL('../../../.github/workflows/' + name, import.meta.url), 'utf8');

test('separate TypeScript scopes retain event coverage and protected content gate', () => {
  const targeted = workflow('typescript-targeted.yml');
  const workspace = workflow('typescript-workspace.yml');
  const full = workflow('typescript-full.yml');
  const quality = workflow('production-quality.yml');
  const content = workflow('content-build.yml');
  assert.match(targeted, /name: TypeScript \/ targeted/);
  assert.match(workspace, /name: TypeScript \/ workspace/);
  assert.match(full, /name: TypeScript \/ full/);
  assert.match(full, /workflow_call:/);
  assert.match(quality, /uses: \.\/\.github\/workflows\/typescript-full\.yml/);
  assert.match(content, /name: Affected content \/ build, taxonomy and packaging/);
  assert.match(content, /verify:\n[\s\S]*?if: always\(\)/);
  assert.match(content, /types: \[opened, synchronize, reopened, ready_for_review\]/);
  assert.match(targeted, /ready_for_review/);
  assert.match(workspace, /ready_for_review/);
  assert.doesNotMatch(targeted + workspace + full, /check-lesson-draft|lesson_draft|checkStubImports/);
});

test('Draft targeted and Ready workspace modes have distinct unambiguous job semantics', () => {
  const targeted = workflow('typescript-targeted.yml');
  const workspace = workflow('typescript-workspace.yml');
  const guard = workflow('blocker-todos.yml');
  assert.match(targeted, /if: github\.event_name != 'pull_request' \|\| github\.event\.pull_request\.draft/);
  assert.match(workspace, /!github\.event\.pull_request\.draft && github\.event\.pull_request\.base\.ref != 'main'/);
  assert.match(targeted, /scripts\/ci\/targetedTypecheck\/targeted-typecheck\.mjs/);
  assert.match(workspace, /scripts\/ci\/workspaceTypecheck\/workspace-typecheck\.mjs/);
  assert.match(targeted, /BASE_SHA: \$\{\{ github\.event\.pull_request\.base\.sha \|\| inputs\.base_sha \}\}/);
  assert.match(workspace, /BASE_SHA: \$\{\{ github\.event\.pull_request\.base\.sha \|\| inputs\.base_sha \}\}/);
  assert.match(guard, /name: Reject new Course stub imports and uses/);
  assert.match(guard, /checkStubImports\/check-stub-imports\.mjs/);
  assert.doesNotMatch(targeted + workspace, /Zod|lesson_draft|Validate pinned Lesson draft|materialize/);
});

test('Full TypeScript remains exhaustive and reusable only from Production Quality', () => {
  const full = workflow('typescript-full.yml');
  const quality = workflow('production-quality.yml');
  assert.match(full, /workflow_dispatch:/);
  assert.match(full, /workflow_call:/);
  assert.match(full, /npm run code:check:types/);
  assert.match(
    quality,
    /types:\n    name: Production \/ TypeScript\n    needs: policy\n    uses: \.\/\.github\/workflows\/typescript-full\.yml/,
  );
  assert.doesNotMatch(full, /\n  pull_request:|\n  push:/);
});

test('heavy PR suites remain Ready/manual, with production generator duplication excluded', () => {
  for (const [file, job] of [
    ['contentblock-build-api.yml', 'verify'],
    ['db-controllers-e2e.yml', 'browser-controllers'],
    ['desktop-ci.yml', 'desktop'],
  ]) {
    const yaml = workflow(file);
    assert.match(yaml, /types: \[opened, reopened, synchronize, ready_for_review\]/, file);
    assert.match(yaml, /\n  workflow_dispatch:/, file);
    assert.ok(
      yaml.includes(
        '  ' +
          job +
          ":\n    # Full host/browser/generator suites only at review boundary or explicitly on demand.\n    if: github.event_name == 'workflow_dispatch' || !github.event.pull_request.draft",
      ),
      file + ' must guard its expensive job while permitting manual runs',
    );
  }

  const engine = workflow('engine-generators.yml');
  assert.match(engine, /types: \[opened, reopened, synchronize, ready_for_review\]/);
  assert.match(engine, /\n  workflow_dispatch:/);
  assert.match(engine, /\n  workflow_call:\s*\n    inputs:/);
  assert.match(engine, /run_full_generator_tests:\s*\n        type: boolean\s*\n        default: false/);
  const full = engine.split('\n  generator-tests:\n')[1];
  assert.ok(full, 'Engine generator full suite must remain defined');
  assert.match(
    full,
    /github\.event_name == 'workflow_dispatch' \|\|\s*\n\s*\(!github\.event\.pull_request\.draft &&\s*\n\s*\(github\.event\.pull_request\.base\.ref != 'main' \|\| inputs\.run_full_generator_tests\)\)/,
    'Manual dispatch and standalone Ready PRs must run; direct Ready main avoids a second full suite',
  );
});

test('mobile and production already require Ready and preserve manual diagnostics', () => {
  for (const file of ['mobile.yml', 'production-quality.yml']) {
    const yaml = workflow(file);
    assert.match(yaml, /ready_for_review/, file);
    assert.match(yaml, /workflow_dispatch:/, file);
    assert.match(yaml, /!github.event.pull_request.draft/, file);
  }
  assert.ok(root.endsWith('/'));
});

test('PR auto-formatter fixes only development PRs, never protected release sources', () => {
  const formatter = workflow('pr-auto-format.yml');
  assert.match(formatter, /branches: \[develop\]/);
  assert.doesNotMatch(formatter, /branches: \[main, develop\]/);
  assert.match(formatter, /name: Auto-fix changed PR files/);
  assert.match(formatter, /prettier --write --log-level warn/);
  assert.match(formatter, /github\.event\.pull_request\.head\.ref != 'develop'/);
  assert.match(formatter, /github\.event\.pull_request\.head\.ref != 'main'/);
  assert.match(formatter, /PR Auto-format \/ check' \|\| 'PR Auto-format \/ fix'/);
  assert.match(formatter, /name: Independently check formatting on the latest commit/);
  assert.match(formatter, /prettier --check --log-level warn/);
});

test('on-demand agent report generation uses read-only Actions artifacts', () => {
  const references = workflow('agent-ci-artifacts.yml');
  assert.match(references, /issue_comment:/);
  assert.match(references, /actions\/upload-artifact@v6/);
  assert.match(references, /retention-days: 1/);
  assert.match(references, /persist-credentials: false/);
  assert.match(references, /SVITLO_AGENT_REPORT_OUTPUT/);
  assert.doesNotMatch(references, /\n  pull_request:|\n  publish:|\n  cleanup:|contents: write|git push/);
  assert.doesNotMatch(references, /\.agent-ci-artifacts\//);
});

test('Desktop bundle assertions execute after production builds, not in root npm test', () => {
  const scripts = JSON.parse(
    readFileSync(new URL('../../../apps/desktop/package.json', import.meta.url), 'utf8'),
  ).scripts;
  assert.equal(scripts.test, "node --test 'tests/**/*.unit.spec.mjs'");
  assert.doesNotMatch(scripts.test, /packaged-content|electron\\.packaged|electron\\.smoke/);
  assert.equal(scripts['test:integration'], "node --test 'tests/**/*.integration.spec.mjs'");

  const quality = workflow('production-quality.yml');
  const build = quality.indexOf('npm run app:build --workspace "$APP_WORKSPACE"');
  const integration = quality.indexOf('npm run test:integration --workspace "$APP_WORKSPACE"');
  assert.ok(build !== -1 && integration > build, 'Desktop bundle test must follow its app build');
  assert.match(quality, /if: matrix.integration/);
  // Matrix discovery assigns this gate only to apps declaring test:integration.
  assert.match(quality, /plan-app-matrix\.mjs/);

  const desktop = workflow('desktop-ci.yml');
  assert.match(desktop, /npm run test --workspace @svitlo\/desktop/);
  assert.match(desktop, /npm run test:integration --workspace @svitlo\/desktop/);
});

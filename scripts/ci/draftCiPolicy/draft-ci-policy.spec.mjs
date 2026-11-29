import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const workflow = name => readFileSync(new URL('../../../.github/workflows/' + name, import.meta.url), 'utf8');

test('required statuses remain present and are not skipped for Draft PRs', () => {
  const fast = workflow('fast-gate.yml');
  const content = workflow('content-build.yml');
  assert.match(fast, /name: FastGate \/ verify/);
  assert.match(content, /name: Affected content \/ build, taxonomy and packaging/);
  assert.match(content, /verify:\n[\s\S]*?if: always\(\)/);
  assert.match(fast, /types: \[opened, reopened, synchronize, ready_for_review, edited\]/);
  assert.match(fast, /Typecheck changed workspaces and public API consumers/);
  assert.match(content, /types: \[opened, synchronize, reopened, ready_for_review\]/);
});

test('FastGate limits Ready checks to TypeScript and defers installs for Drafts', () => {
  const fast = workflow('fast-gate.yml');
  const guard =
    "if: steps.reuse.outputs.reuse != 'true' && steps.scope.outputs.run == 'true' && (github.event_name == 'workflow_dispatch' || !github.event.pull_request.draft)";
  // Dependency installation, the focused stub-guard test, and the manual
  // typecheck share the Ready/manual gate; Drafts must not execute any of them.
  assert.ok(fast.split(guard).length - 1 >= 3, 'Ready/manual build and additional scoped preflight share the guard');
  assert.match(fast, /Validate pinned Lesson draft through inert Reader and stage-correct Zod/);
  assert.match(fast, /steps\.lesson_drafts\.outputs\.run == 'true'/);
  assert.match(fast, /name: Verify symbol-aware Course stub guard/);
  assert.match(
    fast,
    /run: node --test --test-reporter=dot scripts\/ci\/checkStubImports\/check-stub-imports\.spec\.mjs/,
  );
  assert.match(fast, /name: Reject newly introduced Course stub imports and uses/);
  assert.match(fast, /run: node scripts\/ci\/checkStubImports\/check-stub-imports\.mjs "\$BASE_SHA" "\$HEAD_SHA"/);
  const focusedTests = [...fast.matchAll(/node --test --test-reporter=dot [^\n]+/g)].map(match => match[0]);
  assert.deepEqual(focusedTests, [
    'node --test --test-reporter=dot scripts/ci/checkStubImports/check-stub-imports.spec.mjs',
  ]);
  assert.match(
    fast,
    /if: steps.reuse.outputs.reuse != 'true' && github.event_name == 'pull_request' && !github.event.pull_request.draft && steps.scope.outputs.run == 'true'/,
  );
  assert.match(fast, /if: github.event_name == 'workflow_dispatch' && steps.scope.outputs.run == 'true'/);
  assert.match(fast, /Draft PR - typechecks are deferred/);
  assert.doesNotMatch(fast, /test:coverage|test:components|app:build/);
});

test('actual FastGate step guards separate manual Lesson AST+Zod, manual workspace TS and ordinary Draft/Ready', () => {
  const fast = workflow('fast-gate.yml');
  // Evaluate only GitHub's boolean step conditions from this repository-owned
  // workflow, never authored candidate TypeScript. No external dependencies.
  const stanza = name => {
    const start = fast.indexOf('      - name: ' + name + '\n');
    assert.notEqual(start, -1, 'Missing FastGate step: ' + name);
    const end = fast.indexOf('\n      - ', start + 1);
    return fast.slice(start, end === -1 ? fast.length : end);
  };
  const guarded = (name, { event, draft = false, input = '', selectedDraft = false }) => {
    const body = stanza(name);
    const match = /^        if: (.+)$/m.exec(body);
    assert(match, 'Step must have an explicit condition: ' + name);
    assert.match(match[1], /^[\w\s.!=&|()']+$/, 'Step guard must be a simple GitHub boolean expression');
    return (
      runInNewContext(
        match[1],
        {
          github: { event_name: event, event: { pull_request: { draft } } },
          steps: {
            reuse: { outputs: { reuse: 'false' } },
            scope: { outputs: { run: 'true' } },
            lesson_drafts: { outputs: { run: selectedDraft ? 'true' : 'false' } },
          },
          inputs: { lesson_draft: input },
        },
        { timeout: 100 },
      ) === true
    );
  };

  const names = {
    detect: 'Detect Stage 1/2 Lesson drafts requiring static schema validation',
    install: 'Install pinned dependencies for Ready and manual diagnostics',
    build: 'Build trusted Engine for Lesson Stage 1/2 source validation',
    zod: 'Validate pinned Lesson draft through inert Reader and stage-correct Zod',
    manualTs: 'Manually requested typechecks',
    readyTs: 'Typecheck changed workspaces and public API consumers',
    draftNotice: 'Explain lightweight Draft validation',
    stub: 'Verify symbol-aware Course stub guard',
  };
  const cases = [
    {
      label: 'manual with lesson_draft: AST+Zod only, NO workspace TS',
      context: {
        event: 'workflow_dispatch',
        input: 'content/math/data/lessons/1/example/draft.ts',
        selectedDraft: true,
      },
      expected: {
        detect: true,
        install: true,
        build: true,
        zod: true,
        manualTs: false,
        readyTs: false,
        draftNotice: false,
        stub: true,
      },
    },
    {
      label: 'manual without input: --all workspace TS, NO Lesson AST+Zod',
      context: { event: 'workflow_dispatch', input: '', selectedDraft: false },
      expected: {
        detect: true,
        install: true,
        build: false,
        zod: false,
        manualTs: true,
        readyTs: false,
        draftNotice: false,
        stub: true,
      },
    },
    {
      label: 'ordinary Draft PR: neither workspace TS nor Lesson AST+Zod',
      context: { event: 'pull_request', draft: true, selectedDraft: false },
      expected: {
        detect: false,
        install: false,
        build: false,
        zod: false,
        manualTs: false,
        readyTs: false,
        draftNotice: true,
        stub: false,
      },
    },
    {
      label: 'Ready PR with changed Lesson draft: both supplemental Zod and Ready workspace TS',
      context: { event: 'pull_request', draft: false, selectedDraft: true },
      expected: {
        detect: true,
        install: true,
        build: true,
        zod: true,
        manualTs: false,
        readyTs: true,
        draftNotice: false,
        stub: true,
      },
    },
    {
      label: 'Ready PR without changed Lesson draft: existing typechecks only',
      context: { event: 'pull_request', draft: false, selectedDraft: false },
      expected: {
        detect: true,
        install: true,
        build: false,
        zod: false,
        manualTs: false,
        readyTs: true,
        draftNotice: false,
        stub: true,
      },
    },
  ];
  for (const { label, context, expected } of cases) {
    for (const [key, name] of Object.entries(names)) {
      assert.equal(guarded(name, context), expected[key], label + ': wrong execution for ' + name);
    }
  }

  // The branch-specific dispatcher actually reads the user input, and each
  // executing guard must route to the documented command (not merely a name).
  const detector = stanza(names.detect);
  assert.match(detector, /if \[\[ -n "\$LESSON_DRAFT_INPUT" \]\]/);
  assert.match(detector, /if \[\[ "\$GITHUB_EVENT_NAME" == "workflow_dispatch" \]\]/);
  const validator = stanza(names.zod);
  assert.match(validator, /--file "\$LESSON_DRAFT_INPUT" --head "\$GITHUB_SHA"/);
  assert.match(validator, /--changed "\$BASE_SHA" "\$HEAD_SHA"/);
  assert.match(stanza(names.manualTs), /run-fast-gate\.mjs --all/);
  assert.match(stanza(names.readyTs), /run-fast-gate\.mjs "\$BASE_SHA" "\$HEAD_SHA"/);
  assert.match(fast, /workflow_dispatch:\s*\n    inputs:\s*\n      lesson_draft:/);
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

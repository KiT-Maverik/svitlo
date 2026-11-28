/** Verify generator test ownership without parsing npm commands at runtime. */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { matchesGlob } from 'node:path';
import test from 'node:test';

const engine = JSON.parse(readFileSync(new URL('../../../shared/engine/package.json', import.meta.url), 'utf8'));
const workflow = readFileSync(new URL('../../../.github/workflows/engine-generators.yml', import.meta.url), 'utf8');
const production = readFileSync(new URL('../../../.github/workflows/production-quality.yml', import.meta.url), 'utf8');

const fullStep = workflow
  .split('      - name: Run full generator and CLI regressions (standalone)')[1]
  ?.split('      - name: Run generator-only regressions')[0];
const uniqueStep = workflow
  .split('      - name: Run generator-only regressions (Production Quality)')[1]
  ?.split('      - name: Test typed Bank')[0];

test('Engine unit discovery owns compiled and native Engine-local specs', () => {
  assert.match(engine.scripts.test, /node --test '\.test-build\/\*\*\/\*\.spec\.js' '\*\*\/\*\.spec\.mjs'/);
  assert.equal(
    matchesGlob('.test-build/generators/materializers/lesson/new/nested.spec.js', '.test-build/**/*.spec.js'),
    true,
  );
  assert.equal(matchesGlob('scripts/generateLessonProps/new/nested.spec.mjs', '**/*.spec.mjs'), true);
});

test('standalone generator globs discover nested owned specs with correct cwd', () => {
  assert.ok(fullStep, 'missing complete standalone suite');
  assert.match(fullStep, /!inputs\.only_unit_unique_generator_tests/);
  assert.ok(fullStep.includes('cd shared/engine'), 'Engine-owned tests require Engine cwd');
  for (const [pattern, file] of [
    ['.test-build/generators/**/*.spec.js', '.test-build/generators/materializers/lesson/new.spec.js'],
    ['.test-build/assemblers/**/*.spec.js', '.test-build/assemblers/courseToc/new.spec.js'],
    ['generators/**/*.spec.mjs', 'generators/materializers/course/new.spec.mjs'],
    ['scripts/generate*/**/*.spec.mjs', 'scripts/generateLessonProps/nested/new.spec.mjs'],
    ['scripts/generatorCliIntegration/**/*.spec.mjs', 'scripts/generatorCliIntegration/nested/new.spec.mjs'],
    ['scripts/sceneScaffolding/**/*.spec.mjs', 'scripts/sceneScaffolding/new.spec.mjs'],
    ['scripts/loadAuthoredConfigurators/**/*.spec.mjs', 'scripts/loadAuthoredConfigurators/new.spec.mjs'],
    [
      'scripts/generateTranslationReviewArtifacts/**/*.spec.mjs',
      'scripts/generateTranslationReviewArtifacts/new.spec.mjs',
    ],
    ['scripts/textbook-tooling/buildTextbook/**/*.spec.mjs', 'scripts/textbook-tooling/buildTextbook/new.spec.mjs'],
  ]) {
    assert.equal(fullStep.includes("'" + pattern + "'"), true, 'missing full selector: ' + pattern);
    assert.equal(matchesGlob(file, pattern), true, 'not discoverable: ' + file);
  }
  assert.equal(fullStep.includes("'scripts/**/*.spec.mjs'"), false, 'avoid unrelated Engine diagnostics');
});

test('Production Quality executes only outside-Engine generator files, with required unit gate', () => {
  assert.ok(uniqueStep, 'missing unique Production Quality suite');
  assert.match(uniqueStep, /inputs\.only_unit_unique_generator_tests/);
  assert.doesNotMatch(uniqueStep, /shared\/engine\//, 'Engine specs would be rerun in Production Quality');
  for (const owner of [
    'scripts/generateTranslationReviewArtifacts',
    'scripts/textbook-tooling/generateScenes',
    'scripts/textbook-tooling/verifyAssessmentSelections',
    'scripts/textbook-tooling/buildTextbook',
  ]) {
    assert.ok(uniqueStep.includes("'" + owner + '/**/*.spec.mjs' + "'"), 'missing generator-only owner: ' + owner);
  }
  assert.match(production, /only_unit_unique_generator_tests: true/);
  assert.match(production, /npm test/);
  assert.equal(existsSync(new URL('./select-generator-tests.mjs', import.meta.url)), false);
});

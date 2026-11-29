import assert from 'node:assert/strict';
import test from 'node:test';

import { assertChildSourceOwnership, flattenSingleSourceModule } from './sourceLayout';

test('single TypeScript source flattens to slug.ts and rebases only relative imports', () => {
  const original = {
    files: [{
      path: 'sections/intro/prompt/index.ts',
      content: [
        "import { defineText } from '@svitlo/engine/build';",
        'import { languages } from "../../../constants";',
        'const copy = \'import { example } from "notAnImport";\';',
        'export const prompt = defineText({});',
      ].join('\n') + '\n',
      kind: 'typescript',
    }],
    diagnostics: [{ path: 'sections/intro/prompt/index.ts', code: 'pending' }],
  };
  const result = flattenSingleSourceModule(original, 'sections/intro/prompt');
  assert.equal(result.files[0].path, 'sections/intro/prompt.ts');
  assert.match(result.files[0].content, /from "\.\.\/\.\.\/constants"/);
  assert.match(result.files[0].content, /from '@svitlo\/engine\/build'/);
  assert.match(result.files[0].content, /notAnImport/);
  assert.equal(result.diagnostics[0].path, 'sections/intro/prompt.ts');
  assert.equal(original.files[0].path, 'sections/intro/prompt/index.ts', 'input is not mutated');
});

test('Markdown and Code resources retain their own module directories', () => {
  const index = { path: 'sections/intro/code/index.ts', content: 'export {};\n', kind: 'typescript' };
  const withCode = {
    files: [index, { path: 'sections/intro/code/code.ts', content: 'const data = 1;', kind: 'code' }],
    diagnostics: [],
  };
  assert.deepEqual(flattenSingleSourceModule(withCode, 'sections/intro/code'), withCode);
  const withMarkdown = {
    files: [index, { path: 'sections/intro/code/en.md', content: 'Read', kind: 'markdown' }],
    diagnostics: [],
  };
  assert.deepEqual(flattenSingleSourceModule(withMarkdown, 'sections/intro/code'), withMarkdown);
});

test('child ownership accepts exactly one layout and rejects escapes or mixed trees', () => {
  assert.doesNotThrow(() => assertChildSourceOwnership([{ path: 'sections/intro/prompt.ts' }], 'sections/intro/prompt', 'test'));
  assert.doesNotThrow(() => assertChildSourceOwnership([{ path: 'sections/intro/prompt/index.ts' }, { path: 'sections/intro/prompt/en.md' }], 'sections/intro/prompt', 'test'));
  for (const paths of [
    ['sections/intro/sibling.ts'],
    ['sections/intro/prompt.ts', 'sections/intro/prompt/index.ts'],
    ['sections/intro/prompt/../escape.ts'],
    [],
  ]) assert.throws(() => assertChildSourceOwnership(paths.map(path => ({ path })), 'sections/intro/prompt', 'test'));
});


test('unsupported relative module forms retain their own index.ts without mutation', () => {
  const cases = [
    'import {\n  value\n} from "../../../constants";',
    'export { value } from "../constants";',
    'export * from "../constants";',
    'import "../setup";',
    'import("../dynamic");',
    'const relative = "../source";',
    'const resource = new URL("../image.svg", import.meta.url);',
    'const relative = \`../template\`;',
  ];
  for (const content of cases) {
    const result = {
      files: [{ path: 'sections/intro/prompt/index.ts', kind: 'typescript', content }],
      diagnostics: [{ path: 'sections/intro/prompt/index.ts' }],
    };
    assert.deepEqual(
      flattenSingleSourceModule(result, 'sections/intro/prompt'),
      result,
      'unsupported relative reference must not be relocated: ' + content,
    );
  }
});

test('supported one-line type imports are rebased without touching aliases', () => {
  const result = flattenSingleSourceModule({
    files: [{
      path: 'sections/intro/prompt/index.ts',
      kind: 'typescript',
      content: [
        'import type { Flags } from "../../../shared";',
        'import { languages } from "#lessonsData/root/constants";',
        'export const prompt = {};',
      ].join('\n'),
    }],
    diagnostics: [],
  }, 'sections/intro/prompt');
  assert.equal(result.files[0].path, 'sections/intro/prompt.ts');
  assert.match(result.files[0].content, /from "\.\.\/\.\.\/shared"/);
  assert.match(result.files[0].content, /from "#lessonsData\/root\/constants"/);
});

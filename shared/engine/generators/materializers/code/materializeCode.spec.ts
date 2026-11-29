import assert from 'node:assert/strict';
import test from 'node:test';
import { isDeepStrictEqual } from 'node:util';

import { code_Config_Schema } from '../../../configurators/contentBlocks/primitive/defineCode/defineCode.schemas';
import { materializeCode, type CodeDraftConfig } from './materializeCode';

const code = [
  '// Read only: a blocked ray cannot reach the screen.',
  'type Ray = { blocked: boolean };',
  'const reachesScreen = (ray: Ray): boolean => !ray.blocked;',
  '',
].join('\n');
const config = (): CodeDraftConfig => ({
  id: 'e806c429-5601-4d33-a000-00000000000d',
  slug: 'rayCode',
  type: 'code',
  params: { language: 'typescript', codeAsText: code },
  locale: { title: { en: 'Simplified direct-light model', uk: 'Модель променя' } },
});
const options = {
  documentLanguage: 'en',
  plannedLanguages: ['en', 'uk'],
  directory: 'sections/codeModel/blocks/rayCode',
  languagesImport: '#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants',
};

test('materializes Lesson-shaped Code with source title, source locale and exact TypeScript bytes', () => {
  const authored = config();
  const original = structuredClone(authored);
  assert.equal(code_Config_Schema.safeParse(authored).success, true);

  const plan = materializeCode(authored, options);
  const directory = options.directory + '/';
  const module = plan.files.find(file => file.path === directory + 'index.ts');
  const source = plan.files.find(file => file.path === directory + 'code.ts');
  assert.ok(module);
  assert.ok(source);
  assert.equal(source.kind, 'code');
  assert.equal(source.content, code, 'do not trim or reformat the reviewed source');
  assert.equal(plan.exportName, 'rayCode');
  assert.match(module.content, /defineCode<"rayCode", typeof languages>/);
  assert.match(module.content, /"language": "typescript"/);
  assert.match(module.content, /"codeAsText": readCodeSource\(import\.meta\.url, "ts"\)/);
  assert.match(module.content, /"en": "Simplified direct-light model"/);
  assert.doesNotMatch(module.content, /"uk": "Модель променя"/, 'only source locale is emitted');
  assert.ok(plan.diagnostics.some(item => item.code === 'pending-locales'));
  assert.deepEqual(authored, original, 'materialization does not mutate reviewed source');
  assert.deepEqual(plan, materializeCode(authored, options), 'source emission is deterministic');
});

test('accepts a schema-valid Code params object despite prototype-only Zod differences', () => {
  const authored = config();
  const params = Object.assign(Object.create(null), authored.params) as NonNullable<CodeDraftConfig['params']>;
  const input = { ...authored, params };
  const parsed = code_Config_Schema.parse(input);
  assert.equal(isDeepStrictEqual(parsed.params, input.params), false, 'Zod normalizes the object prototype');
  assert.deepEqual(Object.entries(parsed.params), Object.entries(input.params));
  const result = materializeCode(input, options);
  assert.equal(result.files.find(file => file.path.endsWith('/code.ts'))?.content, code);
  assert.match(result.files.find(file => file.path.endsWith('/index.ts'))?.content ?? '', /"language": "typescript"/);
});

test('rejects extra nested Code fields with the exact offending paths', () => {
  const authored = config();
  const extraParams = { ...authored, params: { ...authored.params, unsupported: true } };
  assert.equal(code_Config_Schema.safeParse(extraParams).success, true, 'ordinary Zod objects strip extras');
  assert.throws(() => materializeCode(extraParams, options), /\$\.config\.params\.unsupported:/);

  const extraLocale = { ...authored, locale: { ...authored.locale, undocumented: 'must not vanish' } };
  assert.throws(() => materializeCode(extraLocale, options), /\$\.config\.locale\.undocumented:/);

  const extraRoot = { ...authored, undocumented: true };
  assert.throws(() => materializeCode(extraRoot, options), /\$\.config\.undocumented: unexpected code Config field/);
});

test('rejects invalid Code language and missing reviewed code rather than creating a stub', () => {
  const authored = config();
  assert.throws(
    () => materializeCode({ ...authored, params: { ...authored.params, language: 'unrecognized' } }, options),
    /\$\.config\.params\.language: unsupported Code language/,
  );
  assert.throws(
    () => materializeCode({ ...authored, params: { ...authored.params, codeAsText: '' } }, options),
    /\$\.config\.params\.codeAsText: empty or invalid/,
  );
});

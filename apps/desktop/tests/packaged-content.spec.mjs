import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { allLanguageCodes, assembleLessonData } from '@svitlo/engine/runtime';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const renderer = join(root, '.vite/renderer/main_window');
const id = 'd3048d21-8690-5255-b62c-984c69ac272c';
const resources = join(renderer, 'data/lessons/c', id);

test('renderer has no Next.js server or external entrypoint', () => {
  const html = readFileSync(join(renderer, 'index.html'), 'utf8');
  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /script-src/);
  assert.doesNotMatch(html, /https?:\/\/(?:localhost|127\.0\.0\.1)/);
  assert.ok(existsSync(join(root, '.vite/build/main.cjs')));
});
test('build bundles the complete Lesson Props base and sparse selected locale', () => {
  const baseFile = join(resources, 'base.json');
  assert.ok(existsSync(baseFile), baseFile);
  const lessonBase = JSON.parse(readFileSync(baseFile, 'utf8'));
  assert.equal(lessonBase.id, id);
  assert.equal(lessonBase.type, 'lesson');
  assert.ok(Array.isArray(lessonBase.children));
  for (const slug of lessonBase.children) assert.equal(typeof lessonBase[slug], 'object');
  // Questions and Flashcards are separate resources, not embedded in Lesson Props.
  assert.equal(Object.hasOwn(lessonBase, 'flashcards'), false);
  assert.equal(Object.hasOwn(lessonBase, 'questions'), false);
  const published = JSON.parse(readFileSync(join(renderer, '.svitlo/publish-playground.json'), 'utf8'));
  const lessonPrefix = 'data/lessons/c/' + id + '/';
  assert.ok(published.files.includes(lessonPrefix + 'base.json'), 'Lesson base must be publisher-owned');

  // Locale JSON is sparse: a missing file is valid only when the assembled
  // published base already carries the complete localized data.
  for (const [language, expectedTitle] of [
    ['uk', 'Як рухається світло'],
    ['en', 'How Light Travels'],
  ]) {
    assert.ok(lessonBase.params.languages.includes(language), 'Selected Lesson must support ' + language);
    const relativePath = lessonPrefix + language + '.json';
    const localeFile = join(resources, language + '.json');
    const hasLocale = existsSync(localeFile);
    assert.equal(
      published.files.includes(relativePath),
      hasLocale,
      'The ownership manifest must match the packaged ' + language + ' locale',
    );
    const locale = hasLocale ? JSON.parse(readFileSync(localeFile, 'utf8')) : undefined;
    const assembled = assembleLessonData({ base: lessonBase, locale: { [language]: locale } }, language);
    assert.equal(assembled.locale.title, expectedTitle, 'Incorrect published Lesson title for ' + language);
    assert.deepEqual(assembled.children, lessonBase.children);
    for (const slug of assembled.children) {
      assert.equal(typeof assembled[slug], 'object', 'Missing localized Lesson child ' + slug);
    }
  }
  assert.ok(existsSync(join(renderer, 'data/uiKit/components/uk.json')));
  const methodsRoot = join(renderer, 'data/uiKit/assessmentMethods');
  const base = JSON.parse(readFileSync(join(methodsRoot, 'base.json'), 'utf8'));
  const methods = Object.keys(base).sort();
  assert.equal(existsSync(join(methodsRoot, 'meta.json')), false);
  assert.equal(methods.length, 16);
  for (const method of methods) {
    assert.equal(base[method].slug, method);
    assert.ok(base[method].id);
  }
  const languages = readdirSync(methodsRoot).filter(name => name !== 'base.json');
  assert.deepEqual(languages.sort(), allLanguageCodes.map(language => language + '.json').sort());
  assert.ok(languages.includes('uk.json'));
  assert.ok(languages.includes('qm.json'));
  for (const filename of languages) {
    assert.match(filename, /^[a-z]{2}\.json$/);
    const data = JSON.parse(readFileSync(join(methodsRoot, filename), 'utf8'));
    assert.deepEqual(Object.keys(data).sort(), methods);
    for (const method of methods) {
      assert.ok(data[method].title);
      assert.ok(data[method].description);
    }
  }
  assert.ok(existsSync(join(renderer, 'data/skills/base.json')));
  assert.ok(existsSync(join(renderer, 'data/skills/uk.json')));
  assert.ok(existsSync(join(renderer, 'flags/ua.svg')));
  assert.equal(published.textbook, 'playground');
  assert.ok(published.files.some(name => name.startsWith('data/lessons/')));
  assert.ok(published.files.includes('data/skills/base.json'));
  assert.ok(published.files.includes('data/skills/uk.json'));
});
test('statically registered Scene modules are emitted as local JavaScript chunks', () => {
  const assets = join(renderer, 'assets');
  const javascript = readdirSync(assets).filter(name => name.endsWith('.js'));
  assert.ok(javascript.length > 1, 'expected split Scene JavaScript chunks');
  const styles = readdirSync(assets).filter(name => name.endsWith('.css'));
  assert.ok(styles.length > 0, 'expected compiled textbook Scene styles');
  assert.ok(javascript.some(name => name.startsWith('2abe959c-0908-4779-afbb-b2da6c1aa4d4-')));
});

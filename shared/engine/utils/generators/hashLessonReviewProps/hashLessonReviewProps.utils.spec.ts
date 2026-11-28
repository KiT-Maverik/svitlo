import assert from 'node:assert/strict';
import { test } from 'node:test';

import { hashLessonReviewData, lessonReviewIdentifier } from './hashLessonReviewProps.utils';

const sample = () => ({
  base: {
    id: 'lesson',
    children: ['intro', 'next'],
    intro: { slug: 'intro', type: 'content', locale: { title: 'One' } },
    next: { slug: 'next', type: 'content', locale: { title: 'Two' } },
  },
  locale: { uk: { locale: { title: 'Світло' } }, en: { locale: { title: 'Light' } } },
});

test('Lesson Data digest is stable across key ordering and omitted undefined object fields', () => {
  const first = hashLessonReviewData(sample());
  const reordered = {
    locale: { en: { locale: { title: 'Light' } }, uk: { locale: { title: 'Світло' } } },
    base: {
      next: { locale: { title: 'Two' }, type: 'content', slug: 'next' },
      intro: { locale: { title: 'One' }, type: 'content', slug: 'intro' },
      children: ['intro', 'next'],
      id: 'lesson',
      ignored: undefined,
    },
  };
  assert.equal(hashLessonReviewData(reordered), first);
  assert.match(first, /^[a-f0-9]{20}$/);
});

test('Lesson Data digest changes for learning content, locale values and ordered child placements', () => {
  const first = hashLessonReviewData(sample());
  const changed = sample();
  changed.locale.en.locale.title = 'Different';
  assert.notEqual(hashLessonReviewData(changed), first);
  const reversed = sample();
  reversed.base.children.reverse();
  assert.notEqual(hashLessonReviewData(reversed), first);
  assert.notEqual(hashLessonReviewData({ base: { ...sample().base, extra: 1 } }), first);
});

test('only JSON-like assembled Data are eligible for a revision digest', () => {
  assert.throws(() => hashLessonReviewData({ base: { fn: () => true } }), /serializable JSON/);
  assert.throws(() => hashLessonReviewData({ base: { n: Number.POSITIVE_INFINITY } }), /serializable JSON/);
  assert.throws(() => hashLessonReviewData({ base: new Date() }), /plain JSON/);
  assert.throws(() => hashLessonReviewData({} as { base: unknown }), /base object/);
});

test('digest identifiers use the hex value itself, except a TypeScript-safe leading underscore', () => {
  assert.equal(lessonReviewIdentifier('abcde000000000000000'), 'abcde000000000000000');
  assert.equal(lessonReviewIdentifier('12345000000000000000'), '_12345000000000000000');
  assert.throws(() => lessonReviewIdentifier('not-a-hash'), /lowercase hexadecimal/);
});

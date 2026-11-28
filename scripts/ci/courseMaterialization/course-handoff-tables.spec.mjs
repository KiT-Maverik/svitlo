import test from 'node:test';
import assert from 'node:assert/strict';
import { reconcileCourseHandoffTables } from './course-handoff-tables.mjs';

const id = '663572e7-bd85-4516-86e2-3de07d209e03';
const otherId = 'a73572e7-bd85-4516-86e2-3de07d209e03';
const assessId = 'b73572e7-bd85-4516-86e2-3de07d209e03';
const root = 'content/book/data/courses/3/' + id;
const repo = 'owner/repo';
const opts = { repository: repo };
const lesson = {
  type: 'lesson',
  id,
  slug: 'lightBasics',
  displayTitle: 'How Light Travels',
  placementPath: root + '/module/lightBasics',
  orderPath: [0, 0],
  kind: 'reused',
  sourcePath: 'content/book/data/lessons/3/' + id + '/index.ts',
  status: 'verified-reference',
};
const override = {
  ...lesson,
  slug: 'shadowPractice',
  displayTitle: 'How Light Travels',
  placementPath: root + '/module/shadowPractice',
  orderPath: [0, 1],
  kind: 'overridden',
  status: 'pending-lesson-override',
};
const another = {
  ...lesson,
  id: otherId,
  slug: 'circleRecognition',
  displayTitle: 'Recognizing circles',
  placementPath: root + '/chapter/circleRecognition',
  orderPath: [1, 0],
  kind: 'new',
  sourcePath: 'content/book/data/lessons/3/' + otherId + '/draft.ts',
  status: 'pending-lesson-stage1',
};
const episode = {
  ...lesson,
  type: 'episode',
  id: 'c73572e7-bd85-4516-86e2-3de07d209e03',
  slug: 'openingMission',
  displayTitle: 'Opening Mission',
  placementPath: root + '/openingMission',
  sourcePath: root + '/openingMission/draft.ts',
  orderPath: [0],
  kind: 'new',
  status: 'pending-episode-scenario',
};
const assessment = {
  ...episode,
  id: assessId,
  type: 'assessment',
  slug: 'finalReview',
  displayTitle: 'Final Course Review',
  placementPath: root + '/finalReview',
  sourcePath: root + '/finalReview/draft.ts',
  status: 'pending-assessment-design',
  lessonDependencies: ['module/shadowPractice', 'chapter/circleRecognition'],
};
const inventory = { lessons: [lesson, override, another], episodes: [episode], assessments: [assessment] };
const render = (body = '## Owner\n- [x] Stage 4\nReview evidence', items = inventory) =>
  reconcileCourseHandoffTables(body, items, opts);
const marker = row => '<!-- svitlo-course-placement:' + row.id + ':' + row.placementPath + ' -->';
const plain = row => row.displayTitle + ' — ' + String.fromCharCode(96) + row.id + String.fromCharCode(96);
const linked = (row, n) => '[' + plain(row) + '](https://github.com/' + repo + '/pull/' + n + ')';

test('generates three compact lists, source titles, duplicate Lesson UUID placements and dependencies', () => {
  const result = render();
  assert.equal((result.match(/### Lessons/g) ?? []).length, 1);
  assert.equal((result.match(/### Episodes/g) ?? []).length, 1);
  assert.equal((result.match(/### Assessments/g) ?? []).length, 1);
  assert.doesNotMatch(result, /\| UUID \| Placement/);
  assert.equal((result.match(/How Light Travels —/g) ?? []).length, 3); // two placements + one dependency
  assert.match(result, /- Opening Mission —/);
  assert.match(result, /- Final Course Review —/);
  assert.ok(result.indexOf('- ' + plain(override)) < result.indexOf('### Episodes'));
  assert.match(result, /  - Recognizing circles —/);
  assert.equal(render(result), result);
  assert.ok(result.startsWith('## Owner\n- [x] Stage 4\nReview evidence'));
});

test('manual PR links survive rerenders by exact UUID and placement, not title or order', () => {
  const first = render();
  const edited = first.replace(
    '- ' + plain(override) + ' ' + marker(override),
    '- ' + linked(override, 900) + ' ' + marker(override),
  );
  const modified = { ...inventory, lessons: [...inventory.lessons].reverse() };
  const next = render(edited, modified);
  assert.match(next, /How Light Travels.*pull\/900/);
  assert.equal((next.match(/pull\/900/g) ?? []).length, 2); // exact Lesson + Assessment dependency
  assert.ok(next.includes('- ' + plain(lesson) + ' ' + marker(lesson)));
  assert.equal(render(next, modified), next);
});

test('migrates v1 tables in place, preserving child PRs but dropping duplicated status fields', () => {
  const headers = '| UUID | Placement | Order | Kind | Source | Status | Child PR | Next action | Evidence |';
  const divider = '| --- | --- | --- | --- | --- | --- | --- | --- | --- |';
  const row = (item, pr) =>
    '| ' +
    [
      item.id,
      item.placementPath,
      '1.1',
      item.kind,
      item.sourcePath,
      'Reviewed by owner',
      pr,
      'Obsolete handoff action',
      'SHA abc',
    ].join(' | ') +
    ' |';
  const legacy = [
    '## Owner\nReview evidence',
    '### Lessons',
    '<!-- svitlo-course-lessons:v1:begin -->',
    headers,
    divider,
    row(lesson, '—'),
    row(override, '#900'),
    row(another, '[PR](https://github.com/owner/repo/pull/901)'),
    '<!-- svitlo-course-lessons:v1:end -->',
  ].join('\n');
  const next = render(legacy);
  assert.match(next, /svitlo-course-lessons:v2:begin/);
  assert.doesNotMatch(next, /svitlo-course-lessons:v1:begin|Reviewed by owner|Obsolete handoff action/);
  assert.match(next, /pull\/900/);
  assert.match(next, /pull\/901/);
  assert.equal(render(next), next);
});

test('removes archived duplicate inventory sections without touching owner prose', () => {
  const old = [
    '## Owner',
    '### Lessons',
    '<!-- archived-svitlo-course-lessons:v1:begin -->',
    'legacy table',
    '<!-- archived-svitlo-course-lessons:v1:end -->',
    '### Episodes',
    '<!-- archived-svitlo-course-20261125-episodes:v1:begin -->',
    'legacy table',
    '<!-- archived-svitlo-course-20261125-episodes:v1:end -->',
    '## Preserve this note',
  ].join('\n');
  const next = render(old);
  assert.equal((next.match(/### Lessons/g) ?? []).length, 1);
  assert.equal((next.match(/### Episodes/g) ?? []).length, 1);
  assert.match(next, /## Preserve this note/);
  assert.doesNotMatch(next, /archived-svitlo-course|legacy table/);
  assert.equal(render(next), next);
});

test('empty Sections are idempotent, and invalid identities, foreign links, missing dependencies fail closed', () => {
  const empty = { lessons: [lesson], episodes: [], assessments: [] };
  const first = render('Owner', empty);
  assert.equal(render(first, empty), first);
  assert.throws(() => render(first, { ...empty, lessons: [] }), /missing/i);
  assert.throws(() => render('', { ...inventory, lessons: [lesson, lesson] }), /Duplicate/i);
  assert.throws(() => render('', { ...inventory, lessons: [{ ...lesson, sourcePath: '../outside' }] }), /Invalid/i);
  assert.throws(
    () => render('', { ...inventory, assessments: [{ ...assessment, lessonDependencies: ['noSuchLesson'] }] }),
    /missing/i,
  );
  assert.throws(() => render(first.replace('<!-- svitlo-course-lessons:v2:end -->', ''), empty), /markers/i);
  const hijack = render().replace(
    '- ' + plain(override) + ' ' + marker(override),
    '- [' + plain(override) + '](https://evil.invalid) ' + marker(override),
  );
  assert.throws(() => render(hijack), /Malformed/i);
  const foreign = render().replace(
    '- ' + plain(override) + ' ' + marker(override),
    '- [' + plain(override) + '](https://github.com/other/repo/pull/900) ' + marker(override),
  );
  assert.throws(() => render(foreign), /foreign/i);
});

test('escapes rich names without conflating same-title placements', () => {
  const weird = { ...lesson, displayTitle: 'A [light] & shadow | lesson' };
  const next = render('', { ...inventory, lessons: [weird, override, another] });
  assert.match(next, /A \\[light\\] &amp; shadow \\| lesson/);
  assert.equal(render(next, { ...inventory, lessons: [weird, override, another] }), next);
});

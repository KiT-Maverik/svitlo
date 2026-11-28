import assert from 'node:assert/strict';
import { test } from 'node:test';

import { defineAssessmentStub, defineEpisodeStub, defineLessonStub } from './defineCourseChildStubs';

const id = '663572e7-bd85-4516-86e2-3de07d209e03';

test('Course draft stubs publish generated titles with immutable draft status', () => {
  const lesson = defineLessonStub({ id, slug: 'lessonOne', title: '🟠 Light and shape observations' });
  const episode = defineEpisodeStub({ id, slug: 'openingMission', title: '🔵 Opening Mission' });
  const assessment = defineAssessmentStub({ id, slug: 'finalReview', title: '🟣 Final course review' });

  assert.equal(
    lesson.build.data({ languages: ['en'], mode: 'draft' }).base.locale.title,
    '🟠 Light and shape observations',
  );
  assert.equal(episode.build.data({ languages: ['en'], mode: 'draft' }).base.locale.title, '🔵 Opening Mission');
  assert.equal(
    assessment.build.data({ languages: ['en'], mode: 'draft' }).base.locale?.title,
    '🟣 Final course review',
  );
  assert.equal(lesson.build.data({ languages: ['en'], mode: 'draft' }).base.draft, true);
  assert.equal(episode.build.data({ languages: ['en'], mode: 'draft' }).base.draft, true);
  assert.equal(assessment.build.data({ languages: ['en'], mode: 'draft' }).base.draft, true);
});

test('legacy two-field Course stubs remain valid for pinned child handoffs', () => {
  assert.equal(
    defineLessonStub({ id, slug: 'lessonOne' }).build.data({ languages: ['en'], mode: 'draft' }).base.locale.title,
    'Not implemented',
  );
  assert.equal(
    defineEpisodeStub({ id, slug: 'openingMission' }).build.data({ languages: ['en'], mode: 'draft' }).base.locale
      .title,
    'Not implemented',
  );
  assert.equal(
    defineAssessmentStub({ id, slug: 'finalReview' }).build.data({ languages: ['en'], mode: 'draft' }).base.locale
      ?.title,
    'Not implemented',
  );
});

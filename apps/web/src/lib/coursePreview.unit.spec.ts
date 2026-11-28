import { describe, expect, it } from 'vitest';

import {
  getCourseLanguageFallbackNotice,
  getCourseLoadFailureMessages,
  getCourseMessages,
} from './courseMessages';
import { toCoursePreview } from './coursePreview';
import type { LocalizedCourse } from './courseResources';

const lesson = '11111111-1111-4111-8111-11111111111c';
const course = {
  id: '11111111-1111-4111-8111-111111111113',
  type: 'course',
  params: { languages: ['uk', 'en'] },
  locale: { title: 'Controlled title', description: 'Controlled description' },
  children: ['module'],
  module: {
    type: 'module',
    id: '11111111-1111-4111-8111-111111111118',
    locale: { title: 'Controlled module' },
    children: ['lesson'],
    lesson: { type: 'lesson', id: lesson },
  },
} as unknown as LocalizedCourse;

describe('published course presentation', () => {
  it('derives previews only from published Props, not demo textbooks', () => {
    expect(toCoursePreview(course)).toMatchObject({
      id: course.id,
      title: 'Controlled title',
      description: 'Controlled description',
      lessons: 1,
      modules: 1,
      languages: ['uk', 'en'],
    });
  });
  it('uses independently localized Ukrainian, English and Polish host presentation messages', () => {
    expect(getCourseMessages('uk').catalogTitle).toBe('Обирай свою наступну пригоду');
    expect(getCourseMessages('en').catalogTitle).toBe('Choose your next adventure');
    expect(getCourseMessages('pl')).toMatchObject({
      catalogTitle: 'Wybierz swoją następną przygodę',
      backToCatalog: 'Wszystkie kursy',
      startCourse: 'Rozpocznij naukę',
      lesson: 'Lekcja',
      assessment: 'Sprawdzian',
    });
    expect(getCourseLoadFailureMessages('pl')).toMatchObject({
      title: 'Nie udało się załadować kursu',
      retry: 'Spróbuj ponownie',
    });
  });
});

it('does not count a Course-owned Assessment as a Lesson or Module', () => {
  const withAssessment = structuredClone(course);
  const courseModule = withAssessment.module as { type: string; children: string[]; review?: unknown };
  if (courseModule.type !== 'module' && courseModule.type !== 'chapter') throw Error('Expected Module fixture');
  courseModule.review = {
    id: '11111111-1111-4111-8111-111111111119',
    type: 'assessment',
    slug: 'review',
    params: { languages: ['uk'] },
    locale: { title: 'Review' },
    before: { children: [] },
    quiz: {},
    after: { children: [] },
  };
  courseModule.children.push('review');
  expect(toCoursePreview(withAssessment)).toMatchObject({ lessons: 1, modules: 1 });
});

it('localizes an accessible Course fallback explanation with both language names', () => {
  expect(getCourseLanguageFallbackNotice('uk', 'uk', 'en')).toContain('англійськ');
  expect(getCourseLanguageFallbackNotice('en', 'pl', 'uk')).toContain('Showing the available');
  expect(getCourseLanguageFallbackNotice('en', 'pl', 'uk')).toContain('Ukrainian');
  const polishNotice = getCourseLanguageFallbackNotice('pl', 'pl', 'uk');
  expect(polishNotice).toContain('Wyświetlamy dostępną wersję');
  expect(polishNotice).toContain('polski');
  expect(polishNotice).toContain('ukraiń');
  expect(polishNotice).not.toContain('Showing the available');
});

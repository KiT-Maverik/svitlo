import assert from 'node:assert/strict';
import test from 'node:test';
import { isDeepStrictEqual } from 'node:util';

import { audio_Config_Schema } from '../../configurators/contentBlocks/primitive/defineAudio/defineAudio.schemas';
import { image_Config_Schema } from '../../configurators/contentBlocks/primitive/defineImage/defineImage.schemas';
import { subtitles_Config_Schema } from '../../configurators/contentBlocks/primitive/defineSubtitles/defineSubtitles.schemas';
import { text_Config_Schema } from '../../configurators/contentBlocks/primitive/defineText/defineText.schemas';
import { video_Config_Schema } from '../../configurators/contentBlocks/primitive/defineVideo/defineVideo.schemas';
import { youtube_Config_Schema } from '../../configurators/contentBlocks/primitive/defineYoutube/defineYoutube.schemas';
import { UNRESOLVED_RESOURCE_UUID, UNRESOLVED_YOUTUBE_HREF } from '../../schemas/media.schemas';
import { materializeAudio, type AudioDraftConfig } from './audio/materializeAudio';
import { materializeImage, type ImageDraftConfig } from './image/materializeImage';
import { materializeSubtitles, type SubtitlesDraftConfig } from './subtitles/materializeSubtitles';
import { materializeText, type TextDraftConfig } from './text/materializeText';
import { materializeVideo, type VideoDraftConfig } from './video/materializeVideo';
import { materializeYoutube, type YoutubeDraftConfig } from './youtube/materializeYoutube';

const uid = (suffix: string) => '12345678-1234-4234-8234-1234567890' + suffix;
const options = {
  documentLanguage: 'en',
  plannedLanguages: ['en', 'uk'],
  directory: 'sections/media',
  languagesImport: '#lessonsData/1/12345678-1234-4234-8234-123456789001/constants',
  production: { specification: 'Reviewed source brief; resolve the resource and verify accessibility before release.' },
};
type Plan = {
  files: { path: string; content: string }[];
  diagnostics: { code: string; path: string }[];
};
type ConfigWithObjects = { params?: object; locale?: object };
const check = <T extends ConfigWithObjects>(
  kind: string,
  config: T,
  schema: { safeParse(value: unknown): { success: boolean }; parse(value: unknown): { params: object } },
  materialize: (input: T) => Plan,
) => {
  test(
    kind + ' accepts schema-valid null-prototype Config params, emits deterministic reviewed source and rejects extras',
    () => {
      const params = Object.assign(Object.create(null), config.params);
      const input = { ...config, params } as T;
      assert.equal(schema.safeParse(input).success, true, kind + ' fixture must be schema-valid');
      const normalized = schema.parse(input);
      assert.equal(isDeepStrictEqual(normalized.params, params), false, 'Zod normalizes only the prototype');
      const source = JSON.stringify(input);
      const plan = materialize(input);
      assert.match(plan.files.find(file => file.path.endsWith('/index.ts'))?.content ?? '', /define[A-Z]/);
      assert.deepEqual(plan, materialize(input), 'deterministic source rendering');
      assert.equal(JSON.stringify(input), source, 'the author-reviewed source remains unchanged');
      if (kind !== 'Text') {
        assert.ok(
          plan.diagnostics.some(item => item.code === 'pending-locales'),
          'translation is still an explicit pending obligation',
        );
      }
      assert.throws(
        () => materialize({ ...input, params: { ...input.params, unexpectedParam: true } } as T),
        /\$\.config\.params\.unexpectedParam:/,
      );
      assert.throws(
        () => materialize({ ...input, locale: { ...input.locale, unexpectedLocale: true } } as T),
        /\$\.config\.locale\.unexpectedLocale:/,
      );
    },
  );
};

check(
  'Text',
  {
    type: 'text',
    slug: 'captionText',
    id: uid('90'),
    params: {},
    locale: { value: { en: 'A light ray travels in a straight line.', uk: 'Промінь світла' } },
  } satisfies TextDraftConfig,
  text_Config_Schema,
  value => materializeText(value, options),
);
check(
  'Image',
  {
    type: 'image',
    slug: 'shadowImage',
    id: uid('91'),
    params: { width: 640, height: 480 },
    locale: {
      fileName: UNRESOLVED_RESOURCE_UUID + '.webp',
      alt: { en: 'A shadow appears behind the opaque screen.' },
      fallback: { offline: { en: 'Image not available offline' } },
    },
  } satisfies ImageDraftConfig,
  image_Config_Schema,
  value =>
    materializeImage(value, {
      ...options,
      production: {
        ...options.production,
        prompt:
          'Create a labeled educational diagram on a plain light background: show a light source on the left, an opaque square screen in the center, and the resulting shadow on the right; use clearly contrasting shapes and arrows to show which rays are blocked.',
      },
    }),
);
check(
  'Video',
  {
    type: 'video',
    slug: 'shadowVideo',
    id: uid('92'),
    params: {},
    locale: {
      fileName: UNRESOLVED_RESOURCE_UUID + '.mp4',
      posterFileName: UNRESOLVED_RESOURCE_UUID + '.webp',
      label: { en: 'Shadow movement demonstration' },
      fallback: { unavailable: { en: 'Video unavailable' } },
    },
  } satisfies VideoDraftConfig,
  video_Config_Schema,
  value => materializeVideo(value, options),
);
check(
  'Youtube',
  {
    type: 'youtube',
    slug: 'externalVideo',
    id: uid('93'),
    params: { mode: 'link' },
    locale: {
      href: UNRESOLVED_YOUTUBE_HREF,
      label: { en: 'External light experiment' },
      fallback: { offline: { en: 'External video requires an internet connection' } },
    },
  } satisfies YoutubeDraftConfig,
  youtube_Config_Schema,
  value => materializeYoutube(value, options),
);
check(
  'Audio',
  {
    type: 'audio',
    slug: 'audioNotes',
    id: uid('94'),
    params: {},
    locale: {
      fileName: UNRESOLVED_RESOURCE_UUID + '.mp3',
      title: { en: 'Audio description of light and shadow' },
      fallback: { retry: { en: 'Try again' } },
    },
  } satisfies AudioDraftConfig,
  audio_Config_Schema,
  value => materializeAudio(value, options),
);
check(
  'Subtitles',
  {
    type: 'subtitles',
    slug: 'videoSubtitles',
    id: uid('95'),
    params: {},
    locale: { fileName: UNRESOLVED_RESOURCE_UUID + '.vtt' },
  } satisfies SubtitlesDraftConfig,
  subtitles_Config_Schema,
  value => materializeSubtitles(value, options),
);

test('Image/Video/Audio/Youtube reject unknown nested accessibility fallback fields', () => {
  const cases = [
    () =>
      materializeImage(
        {
          type: 'image',
          slug: 'shadowImage',
          id: uid('91'),
          params: { width: 640, height: 480 },
          locale: {
            fileName: UNRESOLVED_RESOURCE_UUID + '.webp',
            alt: { en: 'Shadow' },
            fallback: { unknown: 'wrong' },
          },
        } as ImageDraftConfig,
        options,
      ),
    () =>
      materializeVideo(
        {
          type: 'video',
          slug: 'shadowVideo',
          id: uid('92'),
          params: {},
          locale: {
            fileName: UNRESOLVED_RESOURCE_UUID + '.mp4',
            posterFileName: UNRESOLVED_RESOURCE_UUID + '.webp',
            label: { en: 'Video' },
            fallback: { unknown: 'wrong' },
          },
        } as VideoDraftConfig,
        options,
      ),
    () =>
      materializeAudio(
        {
          type: 'audio',
          slug: 'audioNotes',
          id: uid('94'),
          params: {},
          locale: {
            fileName: UNRESOLVED_RESOURCE_UUID + '.mp3',
            title: { en: 'Audio' },
            fallback: { unknown: 'wrong' },
          },
        } as AudioDraftConfig,
        options,
      ),
    () =>
      materializeYoutube(
        {
          type: 'youtube',
          slug: 'externalVideo',
          id: uid('93'),
          params: { mode: 'link' },
          locale: { href: UNRESOLVED_YOUTUBE_HREF, label: { en: 'Video' }, fallback: { unknown: 'wrong' } },
        } as YoutubeDraftConfig,
        options,
      ),
  ];
  for (const run of cases) assert.throws(run, /\$\.config\.locale\.fallback\.unknown:/);
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  allLanguageCodes,
  allLanguageEnglishNames,
  allLanguagesNativeNames,
  allLocales,
  DEFAULT_SUPPORTED_LANGUAGES,
  FALLBACK_LANGUAGE,
  FALLBACK_LOCALE,
  languageCode_Schema,
  languageDefinition_Schema,
  locale_Schema,
} from './languages.schemas';

describe('Engine supported-language catalog', () => {
  it('assigns every supported language exactly one valid code and locale', () => {
    const definitions = DEFAULT_SUPPORTED_LANGUAGES;
    const codes = definitions.map(({ language }) => language);
    const locales = definitions.map(({ locale }) => locale);

    assert.equal(definitions.length, allLanguageCodes.length);
    assert.equal(new Set(codes).size, definitions.length, 'duplicate catalog language code');
    assert.equal(new Set(locales).size, definitions.length, 'duplicate catalog locale');
    assert.equal(new Set(allLanguageCodes).size, allLanguageCodes.length, 'duplicate enum code');
    assert.deepEqual(new Set(codes), new Set(allLanguageCodes), 'catalog and enum language codes diverge');

    for (const definition of definitions) {
      assert.deepEqual(languageDefinition_Schema.parse(definition), definition);
      assert.equal(languageCode_Schema.parse(definition.language), definition.language);
      assert.equal(locale_Schema.parse(definition.locale), definition.locale);
    }
  });

  it('keeps locale and display-name lists aligned with the actual language definitions', () => {
    assert.deepEqual(
      DEFAULT_SUPPORTED_LANGUAGES.map(({ locale }) => locale),
      allLocales,
    );
    assert.deepEqual(
      DEFAULT_SUPPORTED_LANGUAGES.map(({ name }) => name),
      allLanguageEnglishNames,
    );
    assert.deepEqual(
      DEFAULT_SUPPORTED_LANGUAGES.map(({ nativeName }) => nativeName),
      allLanguagesNativeNames,
    );
  });

  it('preserves RTL languages and resolves the configured fallback to a supported locale', () => {
    assert.deepEqual(
      DEFAULT_SUPPORTED_LANGUAGES.filter(({ direction }) => direction === 'rtl')
        .map(({ language }) => language)
        .sort(),
      ['ar', 'he', 'ur'],
    );
    assert.equal(
      DEFAULT_SUPPORTED_LANGUAGES.find(({ language }) => language === FALLBACK_LANGUAGE)?.locale,
      FALLBACK_LOCALE,
    );
  });
});

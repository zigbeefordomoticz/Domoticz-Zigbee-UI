import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { environment } from '../environments/environment';
import { environment as environmentProd } from '../environments/environment.prod';
import settingsStable9 from './fixtures/settings.stable9.json';

// Read from disk, not imported: an import has already dropped a duplicated key. Specs run from the
// workspace root.
const DIR = 'src/translations';
const LANGUAGES = readdirSync(DIR)
  .filter(file => file.endsWith('.json'))
  .map(file => file.replace(/\.json$/, ''))
  .sort();
const raw = (lang: string) => readFileSync(`${DIR}/${lang}.json`, 'utf8');
const parsed: Record<string, Record<string, unknown>> = Object.fromEntries(
  LANGUAGES.map(lang => [lang, JSON.parse(raw(lang))])
);
const en = parsed['en-US'] as Record<string, string>;
const others = LANGUAGES.filter(lang => lang !== 'en-US');

const placeholders = (text: string) => [...text.matchAll(/\{\{\s*([\w.]+)\s*\}\}/g)].map(m => m[1]).sort();

/**
 * The keys the source names literally: `'key' | translate`, `translate="key"`, and
 * `translate.instant / get / stream('key')`. A key built at run time ('setting.header.' + theme, a
 * literal next to a +) is left out; the settings fixture below covers the main ones.
 */
function keysUsedInSource(): Map<string, string> {
  const used = new Map<string, string>();
  const patterns = [
    /(?<!\+\s*)(['"])([\w.-]+)\1\s*\|\s*translate\b/g,
    /\stranslate="([\w.-]+)"/g,
    /translate(?:Service)?\.(?:instant|get|stream)\(\s*(['"])([\w.-]+)\1\s*[,)]/g
  ];
  const files = readdirSync('src/app', { recursive: true, encoding: 'utf8' }).filter(
    file => /\.(ts|html)$/.test(file) && !file.endsWith('.spec.ts')
  );
  for (const file of files) {
    const text = readFileSync(`src/app/${file}`, 'utf8');
    for (const pattern of patterns) {
      for (const match of text.matchAll(pattern)) {
        const key = match[match.length - 1];
        if (!key.startsWith('.') && !key.endsWith('.') && !used.has(key)) {
          used.set(key, file);
        }
      }
    }
  }
  return used;
}

/**
 * Used in the source, in no translation file. The screen shows the key itself. Remove an entry once
 * the key is added to all six files.
 */
const KNOWN_MISSING = ['api.global.succes.update.notify'];

describe('translation files', () => {
  it('are the six languages the application offers', () => {
    expect(LANGUAGES).toEqual(['de-DE', 'en-US', 'es-ES', 'fr-FR', 'it-IT', 'nl-NL']);
    expect(environment.supportedLanguages.map(l => l.code).sort()).toEqual(LANGUAGES);
    expect(environmentProd.supportedLanguages.map(l => l.code).sort()).toEqual(LANGUAGES);
    const registered = [
      ...readFileSync('src/app/core/i18n.service.ts', 'utf8').matchAll(/setTranslation\('([\w-]+)'/g)
    ];
    expect(registered.map(m => m[1]).sort()).toEqual(LANGUAGES);
  });

  describe.each(LANGUAGES)('%s', lang => {
    it('is flat: every value is a string', () => {
      const notText = Object.entries(parsed[lang]).filter(([, value]) => typeof value !== 'string');
      expect(notText.map(([key]) => key)).toEqual([]);
    });

    it('has no key twice (JSON keeps the last one silently)', () => {
      const keys = [...raw(lang).matchAll(/^\s*"((?:[^"\\]|\\.)*)"\s*:/gm)].map(m => m[1]);
      // The line scan sees every key the parser sees, so the check below misses none
      expect(new Set(keys).size).toBe(Object.keys(parsed[lang]).length);
      expect(keys.filter((key, i) => keys.indexOf(key) !== i)).toEqual([]);
    });
  });

  describe.each(others)('%s against en-US', lang => {
    const values = parsed[lang] as Record<string, string>;

    it('has the same keys', () => {
      const missing = Object.keys(en).filter(key => !(key in values));
      const extra = Object.keys(values).filter(key => !(key in en));
      expect({ missing, extra }).toEqual({ missing: [], extra: [] });
    });

    it('is empty only where en-US is', () => {
      const empty = Object.keys(en).filter(key => key in values && !values[key].trim() !== !en[key].trim());
      expect(empty).toEqual([]);
    });

    it('keeps the {{ placeholders }}', () => {
      const changed = Object.keys(en).filter(
        key => key in values && placeholders(values[key]).join() !== placeholders(en[key]).join()
      );
      expect(changed.map(key => `${key}: ${en[key]} -> ${values[key]}`)).toEqual([]);
    });
  });

  it('has every key the source names', () => {
    const used = keysUsedInSource();
    expect(used.size).toBeGreaterThan(500);
    const missing = [...used].filter(([key]) => !(key in en)).map(([key, file]) => `${key} (${file})`);
    expect(missing.map(entry => entry.split(' ')[0]).sort()).toEqual([...KNOWN_MISSING].sort());
  });

  /**
   * fixtures/settings.stable9.json: per theme, the parameters the stable9 plugin sends to the
   * Settings page. Built from SETTINGS in its Classes/PluginConf.py with the rest_Settings rule:
   * themes Reserved, PluginTransport and VerboseLogging (the Debug page) left out, hidden parameters
   * dropped. The page labels each one with translate.instant(Name), and each theme with
   * setting.header.<Theme> / setting.subtitle.<Theme>; a missing key shows the raw name.
   * A running plugin's /setting answer gives the same shape, less the parameters for another radio
   * or for Green Power:
   *   curl -s http://<plugin>:9440/rest-z4d/1/setting | jq 'map({(._Theme): [.ListOfSettings[].Name] | sort}) | add'
   */
  describe('the stable9 Settings page', () => {
    const themes = settingsStable9 as Record<string, string[]>;

    it.each(Object.keys(themes))('theme %s has a header and a subtitle', theme => {
      expect(en).toHaveProperty([`setting.header.${theme}`]);
      expect(en).toHaveProperty([`setting.subtitle.${theme}`]);
    });

    it('has a label for every parameter', () => {
      const names = Object.values(themes).flat();
      expect(names.length).toBeGreaterThan(100);
      expect(names.filter(name => !(name in en))).toEqual([]);
    });
  });
});

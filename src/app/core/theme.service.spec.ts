import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY, ThemeService, resolveTheme } from './theme.service';

/** A matchMedia stand-in whose prefers-color-scheme answer the test can flip. */
function fakeMatchMedia(dark: boolean) {
  const listeners: ((event: { matches: boolean }) => void)[] = [];
  const media = {
    matches: dark,
    addEventListener: (_: string, listener: (event: { matches: boolean }) => void) => listeners.push(listener)
  };
  return {
    matchMedia: vi.fn(() => media),
    setDark(value: boolean) {
      media.matches = value;
      listeners.forEach(listener => listener({ matches: value }));
    }
  };
}

const attribute = () => document.documentElement.getAttribute('data-bs-theme');

describe('resolveTheme', () => {
  it.each([
    ['system', false, 'light'],
    ['system', true, 'dark'],
    ['light', true, 'light'],
    ['dark', false, 'dark']
  ] as const)('%s with a dark system %s is %s', (preference, systemDark, theme) => {
    expect(resolveTheme(preference, systemDark)).toBe(theme);
  });
});

describe('ThemeService', () => {
  const original = window.matchMedia;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-bs-theme');
  });

  afterEach(() => {
    window.matchMedia = original;
    localStorage.clear();
  });

  const create = (dark: boolean) => {
    const media = fakeMatchMedia(dark);
    window.matchMedia = media.matchMedia as unknown as typeof window.matchMedia;
    return { service: TestBed.inject(ThemeService), media };
  };

  it('follows the system by default and sets data-bs-theme at start', () => {
    const { service } = create(true);
    expect(service.preference()).toBe('system');
    expect(service.theme()).toBe('dark');
    expect(attribute()).toBe('dark');
  });

  it('follows a system change while on System', () => {
    const { service, media } = create(false);
    expect(attribute()).toBe('light');

    media.setDark(true);

    expect(service.theme()).toBe('dark');
    expect(attribute()).toBe('dark');
  });

  it('keeps a forced theme whatever the system does', () => {
    const { service, media } = create(true);

    service.setPreference('light');
    media.setDark(true);

    expect(service.theme()).toBe('light');
    expect(attribute()).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('reads the stored choice, and System clears it', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    const { service } = create(false);
    expect(service.preference()).toBe('dark');
    expect(attribute()).toBe('dark');

    service.setPreference('system');

    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    expect(attribute()).toBe('light');
  });

  it('ignores an unknown stored value', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'sepia');
    const { service } = create(false);
    expect(service.preference()).toBe('system');
  });

  it('works without matchMedia (light)', () => {
    window.matchMedia = undefined as unknown as typeof window.matchMedia;
    const service = TestBed.inject(ThemeService);
    expect(service.theme()).toBe('light');
  });
});

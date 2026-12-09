import { Injectable, computed, signal } from '@angular/core';

/** What the user picked: follow the system, or force one theme. */
export type ThemePreference = 'system' | 'light' | 'dark';

/** The theme actually shown. */
export type Theme = 'light' | 'dark';

export const THEME_PREFERENCES: ThemePreference[] = ['system', 'light', 'dark'];

/** Also read by the inline script in index.html, which sets the theme before the first paint. */
export const THEME_STORAGE_KEY = 'z4d.theme';

const DARK_QUERY = '(prefers-color-scheme: dark)';

export function resolveTheme(preference: ThemePreference, systemDark: boolean): Theme {
  if (preference === 'system') {
    return systemDark ? 'dark' : 'light';
  }
  return preference;
}

function readPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as ThemePreference;
    return THEME_PREFERENCES.includes(stored) ? stored : 'system';
  } catch {
    return 'system';
  }
}

/**
 * Light / dark theme, following the operating system unless the user picks
 * one (header menu). The choice is kept per browser in localStorage.
 *
 * The theme is Bootstrap 5.3's colour mode: `data-bs-theme` on <html>. Every
 * Bootstrap component and `--bs-*` variable follows it; Optimus UI's dark tokens
 * are keyed on the same attribute (app.module.ts) and charts read the `--bs-*`
 * variables when they are drawn (shared/chart/chart-theme.ts).
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly preference = signal<ThemePreference>(readPreference());

  private readonly media = typeof window.matchMedia === 'function' ? window.matchMedia(DARK_QUERY) : null;
  private readonly systemDark = signal(this.media?.matches ?? false);

  readonly theme = computed<Theme>(() => resolveTheme(this.preference(), this.systemDark()));

  constructor() {
    this.media?.addEventListener('change', event => {
      this.systemDark.set(event.matches);
      this.apply();
    });
    this.apply();
  }

  setPreference(preference: ThemePreference): void {
    try {
      if (preference === 'system') {
        localStorage.removeItem(THEME_STORAGE_KEY);
      } else {
        localStorage.setItem(THEME_STORAGE_KEY, preference);
      }
    } catch {
      // Storage refused (private mode): the choice still applies to this page.
    }
    this.preference.set(preference);
    this.apply();
  }

  /** Sets the attribute synchronously, so anything reading `--bs-*` right after a change sees the new theme. */
  private apply(): void {
    document.documentElement.setAttribute('data-bs-theme', this.theme());
  }
}

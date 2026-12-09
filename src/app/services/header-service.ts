import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { BehaviorSubject, combineLatest, EMPTY, fromEvent, merge, Observable, of, timer } from 'rxjs';
import { distinctUntilChanged, map, share, switchMap } from 'rxjs/operators';

/** localStorage key that remembers the auto-refresh choice: '1' on, anything else off. */
export const AUTO_REFRESH_KEY = 'z4d.autoRefresh';

/**
 * How often the status bar, the error indicator and permit-to-join are re-read
 * when auto-refresh is off. With auto-refresh on they follow
 * `environment.refresh`. Three short GETs per tick (UI #441).
 */
export const STATUS_REFRESH = 30000;

function storedAutoRefresh(): boolean {
  try {
    return localStorage.getItem(AUTO_REFRESH_KEY) === '1';
  } catch {
    return false;
  }
}

/** Whether the page is on screen; emits the current state first, then each change. */
function pageVisible(): Observable<boolean> {
  return merge(of(null), fromEvent(document, 'visibilitychange')).pipe(
    map(() => document.visibilityState !== 'hidden'),
    distinctUntilChanged()
  );
}

@Injectable({ providedIn: 'root' })
export class HeaderService {
  public restart = new BehaviorSubject(false);
  public showManufacturerCasaia = new BehaviorSubject(false);
  public showManufacturerZlinky = new BehaviorSubject(false);
  public showManufacturerGamma = new BehaviorSubject(false);
  public showManufacturerChameleon = new BehaviorSubject(false);

  public logError = new BehaviorSubject(false);
  /** Auto-refresh: the header toggle, the hotkeys and localStorage all go through setPolling(). */
  public polling = new BehaviorSubject(storedAutoRefresh());

  /**
   * When the status bar (plugin health, stats, the error indicator) and the
   * header's permit-to-join should be re-read: every `environment.refresh`
   * with auto-refresh on, every STATUS_REFRESH with it off, and never while
   * the tab is hidden.
   *
   * The components load once by themselves at start, so the first tick comes
   * one period after the page opens. After that, turning auto-refresh on or
   * off, or coming back to a hidden tab, ticks at once and restarts the
   * period. One timer serves every subscriber.
   */
  public readonly statusTick$: Observable<number> = combineLatest([
    this.polling.pipe(distinctUntilChanged()),
    pageVisible()
  ]).pipe(
    switchMap(([poll, visible], index) => {
      if (!visible) {
        return EMPTY;
      }
      const period = poll ? environment.refresh : STATUS_REFRESH;
      return timer(index === 0 ? period : 0, period);
    }),
    share()
  );

  constructor() {}

  setRestart(restart: any) {
    this.restart.next(restart);
  }

  setShowManufacturerCasaia(show: any) {
    this.showManufacturerCasaia.next(show);
  }

  setShowManufacturerZlinky(show: any) {
    this.showManufacturerZlinky.next(show);
  }

  setShowManufacturerGamma(show: any) {
    this.showManufacturerGamma.next(show);
  }

  setShowManufacturerChameleon(show: any) {
    this.showManufacturerChameleon.next(show);
  }

  setError(logError: any) {
    this.logError.next(logError);
  }

  setPolling(poll: boolean) {
    try {
      localStorage.setItem(AUTO_REFRESH_KEY, poll ? '1' : '0');
    } catch {
      // Private mode or storage full: the choice lasts until the page is reloaded.
    }
    if (poll !== this.polling.value) {
      this.polling.next(poll);
    }
  }

  togglePolling() {
    this.setPolling(!this.polling.value);
  }
}

import { environment } from '@env/environment';
import { Subscription } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AUTO_REFRESH_KEY, HeaderService, STATUS_REFRESH } from './header-service';

/** Auto-refresh toggle and the status-bar timer (UI #441). */
describe('HeaderService auto-refresh', () => {
  let visibility: DocumentVisibilityState;
  let subs: Subscription[];

  const setVisibility = (state: DocumentVisibilityState) => {
    visibility = state;
    document.dispatchEvent(new Event('visibilitychange'));
  };

  const countTicks = (service: HeaderService) => {
    let n = 0;
    subs.push(service.statusTick$.subscribe(() => n++));
    return () => n;
  };

  beforeEach(() => {
    localStorage.clear();
    visibility = 'visible';
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => visibility });
    subs = [];
    vi.useFakeTimers();
  });

  afterEach(() => {
    subs.forEach(sub => sub.unsubscribe());
    vi.useRealTimers();
    delete (document as any).visibilityState;
  });

  it('is off by default, and remembers the choice in localStorage', () => {
    const service = new HeaderService();
    expect(service.polling.value).toBe(false);

    service.togglePolling();
    expect(service.polling.value).toBe(true);
    expect(localStorage.getItem(AUTO_REFRESH_KEY)).toBe('1');
    expect(new HeaderService().polling.value).toBe(true);

    service.setPolling(false);
    expect(localStorage.getItem(AUTO_REFRESH_KEY)).toBe('0');
    expect(new HeaderService().polling.value).toBe(false);
  });

  it('ticks every STATUS_REFRESH with auto-refresh off, the first one period after start', () => {
    const ticks = countTicks(new HeaderService());
    vi.advanceTimersByTime(STATUS_REFRESH - 1);
    expect(ticks()).toBe(0);
    vi.advanceTimersByTime(1);
    expect(ticks()).toBe(1);
    vi.advanceTimersByTime(2 * STATUS_REFRESH);
    expect(ticks()).toBe(3);
  });

  it('ticks every environment.refresh with auto-refresh on, at once when turned on', () => {
    const service = new HeaderService();
    const ticks = countTicks(service);

    service.setPolling(true);
    vi.advanceTimersByTime(0);
    expect(ticks()).toBe(1);
    vi.advanceTimersByTime(3 * environment.refresh);
    expect(ticks()).toBe(4);

    service.setPolling(false);
    vi.advanceTimersByTime(0);
    expect(ticks()).toBe(5);
    vi.advanceTimersByTime(STATUS_REFRESH - 1);
    expect(ticks()).toBe(5);
  });

  it('starts fast when the stored choice is on', () => {
    localStorage.setItem(AUTO_REFRESH_KEY, '1');
    const ticks = countTicks(new HeaderService());
    vi.advanceTimersByTime(environment.refresh);
    expect(ticks()).toBe(1);
  });

  it('does not tick while the tab is hidden, and ticks once when it is back', () => {
    const ticks = countTicks(new HeaderService());
    setVisibility('hidden');
    vi.advanceTimersByTime(5 * STATUS_REFRESH);
    expect(ticks()).toBe(0);

    setVisibility('visible');
    vi.advanceTimersByTime(0);
    expect(ticks()).toBe(1);
    vi.advanceTimersByTime(STATUS_REFRESH);
    expect(ticks()).toBe(2);
  });

  it('serves every subscriber from one timer', () => {
    const service = new HeaderService();
    const first = countTicks(service);
    const second = countTicks(service);
    vi.advanceTimersByTime(STATUS_REFRESH);
    expect([first(), second()]).toEqual([1, 1]);
    expect(vi.getTimerCount()).toBe(1);
  });
});

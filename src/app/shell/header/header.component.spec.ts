import { of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HeaderComponent } from './header.component';

/** The pairing switch of the menu bar. */
describe('HeaderComponent pairing switch', () => {
  let secondsLeft: number;
  let api: { putPermitToJoin: ReturnType<typeof vi.fn>; getPermitToJoin: ReturnType<typeof vi.fn> };
  let toastr: { success: ReturnType<typeof vi.fn> };
  let header: HeaderComponent;

  const click = (checked: boolean) => header.permit({ currentTarget: { checked } });

  beforeEach(() => {
    vi.useFakeTimers();
    secondsLeft = 0;
    api = {
      putPermitToJoin: vi.fn((body: any) => {
        secondsLeft = body.PermitToJoin;
        return of(null);
      }),
      getPermitToJoin: vi.fn(() => of({ PermitToJoin: secondsLeft }))
    };
    toastr = { success: vi.fn() };
    const translate = { instant: (key: string) => key };
    header = new HeaderComponent(
      {} as any,
      toastr as any,
      {} as any,
      api as any,
      translate as any,
      {} as any,
      {} as any
    );
  });

  afterEach(() => vi.useRealTimers());

  it('opens pairing for 4 minutes', () => {
    click(true);

    expect(api.putPermitToJoin.mock.calls).toEqual([[{ PermitToJoin: 240 }]]);
    expect(header.permitChecked).toBe(true);
    expect(toastr.success).toHaveBeenCalledWith('admin.permittojoin.on.notify');
  });

  it('closes pairing', () => {
    click(true);
    click(false);

    expect(api.putPermitToJoin).toHaveBeenLastCalledWith({ PermitToJoin: 0 });
    expect(header.permitChecked).toBe(false);
    expect(toastr.success).toHaveBeenLastCalledWith('admin.permittojoin.off.notify');
  });

  it('never closes a pairing opened later: the plugin ends each one by itself', () => {
    click(true);
    vi.advanceTimersByTime(230000);
    click(false);
    click(true);
    vi.advanceTimersByTime(600000);

    expect(api.putPermitToJoin.mock.calls.map(([body]) => body.PermitToJoin)).toEqual([240, 0, 240]);
  });
});

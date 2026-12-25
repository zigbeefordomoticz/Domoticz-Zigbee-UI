import { of, throwError } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CasaiaIrEvent, CasaiaIrFeed } from '@app/shared/models/casaia-ir';
import { CasaiaCode, CasaiaIrComponent } from './casaia-ir.component';

const ROW = { NwkId: '31b1', IEEE: 'aa', Name: 'Clim', Model: 'AC201A', IRCode: '0', savedIRCode: '0' };

function feed(seq: number, events: Partial<CasaiaIrEvent>[] = [], search: object = {}, startCode = true): CasaiaIrFeed {
  return {
    Seq: seq,
    Now: 1000,
    Events: events as CasaiaIrEvent[],
    Devices: { aa: { NwkId: '31b1', Pairing: {}, Search: search, StartCode: startCode } }
  };
}

describe('CasaiaIrComponent', () => {
  let api: Record<'getCasaiaIrFeed' | 'putCasaiaPairing' | 'putCasaiaSearch', ReturnType<typeof vi.fn>>;
  let component: CasaiaIrComponent;
  let saved: CasaiaCode[];

  beforeEach(() => {
    vi.useFakeTimers();
    api = {
      getCasaiaIrFeed: vi.fn(() => of(feed(0))),
      putCasaiaPairing: vi.fn(() => of({})),
      putCasaiaSearch: vi.fn(() => of({}))
    };
    component = new CasaiaIrComponent(api as any);
    component.rows = [ROW];
    saved = [];
    component.saved.subscribe(code => saved.push(code));
  });

  afterEach(() => {
    component.ngOnDestroy();
    vi.useRealTimers();
  });

  it('asks a plugin without the feed only once', () => {
    api.getCasaiaIrFeed.mockReturnValue(of(null));
    component.ngOnInit();
    vi.advanceTimersByTime(60000);
    expect(api.getCasaiaIrFeed).toHaveBeenCalledTimes(1);
    expect(component.controller).toBeUndefined();
  });

  it.each([
    ['AC201A', true],
    ['AC211', false]
  ])('says where the code is shown: %s %s', (Model, shown) => {
    component.rows = [{ ...ROW, Model }];
    component.ngOnInit();
    vi.advanceTimersByTime(0);
    expect(component.showsCode).toBe(shown);
  });

  it('polls every 10 s, and every 2 s during a search', () => {
    component.ngOnInit();
    vi.advanceTimersByTime(9000);
    expect(api.getCasaiaIrFeed).toHaveBeenCalledTimes(1);
    api.getCasaiaIrFeed.mockReturnValue(of(feed(0, [], { Action: 'start', Status: 'accepted', Search: 'running' })));
    vi.advanceTimersByTime(1000);
    api.getCasaiaIrFeed.mockClear();
    vi.advanceTimersByTime(6000);
    expect(api.getCasaiaIrFeed).toHaveBeenCalledTimes(3);
  });

  it('adds each line once, and starts over after a plugin restart', () => {
    api.getCasaiaIrFeed.mockReturnValue(of(feed(2, [{ Seq: 1 }, { Seq: 2 }])));
    component.ngOnInit();
    vi.advanceTimersByTime(10000);
    expect(component.log.map(event => event.Seq)).toEqual([1, 2]);
    expect(api.getCasaiaIrFeed).toHaveBeenLastCalledWith(2);
    api.getCasaiaIrFeed.mockReturnValueOnce(of(feed(1))).mockReturnValue(of(feed(1, [{ Seq: 1, NwkId: 'new' }])));
    vi.advanceTimersByTime(20000);
    expect(component.log.map(event => event.NwkId)).toEqual(['new']);
  });

  it('sends the search commands, with a code only for a start', () => {
    component.ngOnInit();
    vi.advanceTimersByTime(0);
    component.from = '808';
    component.runSearch('stop');
    expect(api.putCasaiaSearch).not.toHaveBeenCalled();
    api.getCasaiaIrFeed.mockReturnValue(of(feed(0, [], { Action: 'start', Status: 'accepted', Search: 'running' })));
    component.runSearch('start');
    expect(api.putCasaiaSearch).toHaveBeenLastCalledWith('31b1', 'start', { code: 808, codes: undefined });
    component.runSearch('stop');
    expect(api.putCasaiaSearch).toHaveBeenLastCalledWith('31b1', 'stop', { code: undefined, codes: undefined });
  });

  it('does not start at something that is not a code', () => {
    component.ngOnInit();
    vi.advanceTimersByTime(0);
    component.from = '8a';
    component.runSearch('start');
    expect(api.putCasaiaSearch).not.toHaveBeenCalled();
  });

  it('sends no code to a model that cannot start at one, whatever was typed for another', () => {
    api.getCasaiaIrFeed.mockReturnValue(of(feed(0, [], {}, false)));
    component.ngOnInit();
    vi.advanceTimersByTime(0);
    component.from = '8a';
    component.runSearch('start');
    expect(api.putCasaiaSearch).toHaveBeenLastCalledWith('31b1', 'start', { code: undefined, codes: undefined });
  });

  it('tries only the codes given, on a model that can', () => {
    const answer = feed(0, [], {}, false);
    api.getCasaiaIrFeed.mockReturnValue(of(answer));
    component.ngOnInit();
    vi.advanceTimersByTime(0);
    component.only = '101, 202';
    component.runSearch('start');
    expect(api.putCasaiaSearch).toHaveBeenLastCalledWith('31b1', 'start', { code: undefined, codes: undefined });
    answer.Devices['aa'].CodeList = 30;
    component.runSearch('start');
    expect(api.putCasaiaSearch).toHaveBeenLastCalledWith('31b1', 'start', { code: undefined, codes: [101, 202] });
    component.only = '101, x';
    expect(component.enabled('start')).toBe(false);
  });

  it('gives the buttons back after an error', () => {
    component.ngOnInit();
    vi.advanceTimersByTime(0);
    api.putCasaiaPairing.mockReturnValue(throwError(() => new Error('400')));
    component.pair('start');
    expect(component.sending).toBe(false);
  });

  it('reports a code saved now, not one of the history', () => {
    const line = (seq: number, code: string) => ({ Seq: seq, IEEE: 'aa', Event: 'saved' as const, Code: code });
    api.getCasaiaIrFeed.mockReturnValue(of(feed(1, [line(1, '600')])));
    component.ngOnInit();
    vi.advanceTimersByTime(0);
    expect(saved).toEqual([]);
    api.getCasaiaIrFeed.mockReturnValue(of(feed(2, [line(2, '101')])));
    vi.advanceTimersByTime(10000);
    expect(saved).toEqual([{ ieee: 'aa', code: '101' }]);
  });
});

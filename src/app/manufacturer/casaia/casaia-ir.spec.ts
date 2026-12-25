import { describe, expect, it } from 'vitest';
import { CasaiaIrEvent } from '@app/shared/models/casaia-ir';
import en from '../../../translations/en-US.json';
import { canSearch, codeList, eventKeys, pairingPhase, searchPhase, startCode } from './casaia-ir';

const T = 1000;

describe('pairingPhase', () => {
  it.each([
    [undefined, T, 'idle'],
    [{}, T, 'idle'],
    [{ Request: 'start', TimeStamp: T }, T + 2, 'waiting'],
    [{ Request: 'start', TimeStamp: T }, T + 11, 'noanswer'],
    [{ Request: 'start', Status: 'accepted', TimeStamp: T }, T + 20, 'listening'],
    [{ Request: 'start', Status: 'accepted', TimeStamp: T }, T + 31, 'noanswer'],
    [{ Request: 'start', Status: 'refused', TimeStamp: T }, T, 'refused'],
    [{ Request: 'start', Status: 'completed', Codes: ['101'], TimeStamp: T }, T + 900, 'found'],
    [{ Request: 'start', Status: 'completed', Codes: [], TimeStamp: T }, T, 'nothing'],
    [{ Request: 'stop', Status: 'accepted', TimeStamp: T }, T, 'idle']
  ] as const)('%j at %i: %s', (state, now, phase) => {
    expect(pairingPhase(state as any, now)).toBe(phase);
  });
});

describe('searchPhase', () => {
  it.each([
    [{}, T, 'idle'],
    [{ Action: 'start', Status: 'requested', TimeStamp: T }, T + 2, 'waiting'],
    [{ Action: 'start', Status: 'requested', TimeStamp: T }, T + 11, 'noanswer'],
    [{ Action: 'start', Status: 'accepted', Search: 'running', TimeStamp: T }, T + 900, 'running'],
    [{ Action: 'stop', Status: 'requested', Search: 'running', TimeStamp: T }, T + 2, 'running'],
    [{ Action: 'stop', Status: 'accepted', Search: 'paused', TimeStamp: T }, T + 900, 'paused'],
    [{ Action: 'next', Status: 'refused', Search: 'paused', TimeStamp: T }, T, 'paused'],
    [{ Action: 'start', Status: 'refused', TimeStamp: T }, T, 'refused'],
    [{ Action: 'cancel', Status: 'accepted', Search: 'exited', TimeStamp: T }, T, 'idle'],
    [{ Action: 'save', Status: 'accepted', Search: 'exited', TimeStamp: T }, T + 2, 'waiting'],
    [{ Action: 'save', Status: 'accepted', Search: 'exited', TimeStamp: T }, T + 11, 'idle'],
    [{ Action: 'save', Status: 'not saved', Search: 'exited', TimeStamp: T }, T, 'idle'],
    [{ Action: 'save', Status: 'saved', Search: 'exited', TimeStamp: T }, T, 'saved'],
    [{ Action: 'next', Status: 'accepted', Search: 'unknown', TimeStamp: T }, T, 'waiting']
  ] as const)('%j at %i: %s', (state, now, phase) => {
    expect(searchPhase(state as any, now)).toBe(phase);
  });
});

describe('canSearch', () => {
  it('only starts from idle', () => {
    expect(canSearch('idle', 'start')).toBe(true);
    expect(canSearch('idle', 'stop')).toBe(false);
    expect(canSearch('running', 'start')).toBe(false);
  });

  it('saves a search that is stopped, not one still changing code', () => {
    expect(canSearch('paused', 'save')).toBe(true);
    expect(canSearch('running', 'save')).toBe(false);
    expect(canSearch('running', 'next')).toBe(false);
  });

  it('blocks nothing when the controller does not answer', () => {
    expect(canSearch('noanswer', 'stop')).toBe(true);
    expect(canSearch('noanswer', 'start')).toBe(true);
  });
});

describe('startCode', () => {
  it.each([
    ['', undefined],
    [' 808 ', 808],
    ['0', 0],
    ['8a', null],
    ['-1', null]
  ])('%j: %s', (text, code) => {
    expect(startCode(text)).toBe(code);
  });
});

describe('codeList', () => {
  it.each([
    ['', undefined],
    [' , ', undefined],
    ['101', [101]],
    ['101, 202;303  404', [101, 202, 303, 404]],
    ['101, abc', null],
    ['1 2 3 4 5', null]
  ])('%j: %j', (text, codes) => {
    expect(codeList(text, 4)).toEqual(codes);
  });
});

describe('eventKeys', () => {
  const event = (more: Partial<CasaiaIrEvent>) =>
    ({ Seq: 1, Time: T, NwkId: '31b1', IEEE: 'aa', Tool: 'search', Event: 'request', ...more }) as CasaiaIrEvent;

  it('has a translation for every command and answer', () => {
    const events = [
      ...(['start', 'stop', 'previous', 'next', 'resume', 'save', 'cancel'] as const).map(Action => event({ Action })),
      ...(
        [
          'accepted',
          'refused',
          'result',
          'running',
          'paused',
          'ended',
          'exited',
          'unknown',
          'saved',
          'not-saved'
        ] as const
      ).map(Event => event({ Event })),
      event({ Tool: 'pairing', Event: 'result', Codes: ['101'] })
    ];
    events.flatMap(eventKeys).forEach(key => expect(en).toHaveProperty([key]));
  });
});

import { CasaiaIrEvent, CasaiaPairingState, CasaiaSearchAction, CasaiaSearchState } from '@app/shared/models/casaia-ir';

/** Seconds without an answer after which the page says so. */
export const ANSWER_DELAY = 10;
/** The controller listens for about 20 s, then answers, with or without a code. */
export const LISTENING_DELAY = 30;

export type PairingPhase = 'idle' | 'waiting' | 'noanswer' | 'listening' | 'refused' | 'found' | 'nothing';
export type SearchPhase = 'idle' | 'waiting' | 'noanswer' | 'running' | 'paused' | 'ended' | 'refused' | 'saved';

function age(state: { TimeStamp?: number }, now: number): number {
  return now - (state.TimeStamp ?? now);
}

export function pairingPhase(state: CasaiaPairingState | undefined, now: number): PairingPhase {
  if (!state || state.Request !== 'start') {
    return 'idle';
  }
  switch (state.Status) {
    case 'refused':
      return 'refused';
    case 'completed':
      return state.Codes?.length ? 'found' : 'nothing';
    case 'accepted':
      return age(state, now) > LISTENING_DELAY ? 'noanswer' : 'listening';
    default:
      return age(state, now) > ANSWER_DELAY ? 'noanswer' : 'waiting';
  }
}

export function searchPhase(state: CasaiaSearchState | undefined, now: number): SearchPhase {
  if (!state?.Action) {
    return 'idle';
  }
  if (state.Status === 'saved') {
    return 'saved';
  }
  if (state.Status === 'requested' && age(state, now) > ANSWER_DELAY) {
    return 'noanswer';
  }
  // The code comes after the end of the search
  if (state.Action === 'save' && state.Status === 'accepted' && age(state, now) <= ANSWER_DELAY) {
    return 'waiting';
  }
  switch (state.Search) {
    case 'running':
    case 'paused':
    case 'ended':
      return state.Search;
    case 'exited':
      return 'idle';
    default:
      return state.Status === 'refused' ? 'refused' : 'waiting';
  }
}

export function isPairing(phase: PairingPhase): boolean {
  return phase === 'waiting' || phase === 'listening';
}

// The controller refuses to step, resume or save unless the search is stopped at a code
const SEARCH_ACTIONS: Record<SearchPhase, CasaiaSearchAction[]> = {
  idle: ['start'],
  saved: ['start'],
  refused: ['start', 'cancel'],
  running: ['stop', 'cancel'],
  paused: ['resume', 'previous', 'next', 'save', 'cancel'],
  ended: ['start', 'previous', 'next', 'save', 'cancel'],
  waiting: ['stop', 'cancel'],
  // The controller may have done it without saying so: its screen tells, so every button stays usable
  noanswer: ['start', 'stop', 'resume', 'previous', 'next', 'save', 'cancel']
};

export function canSearch(phase: SearchPhase, action: CasaiaSearchAction): boolean {
  return SEARCH_ACTIONS[phase].includes(action);
}

/** The code to start the search at: undefined when left empty, null when it is not one. */
export function startCode(text: string): number | undefined | null {
  const code = text.trim();
  if (!code) {
    return undefined;
  }
  return /^\d{1,4}$/.test(code) ? Number(code) : null;
}

/** The codes to try, separated by commas or spaces: undefined when left empty, null when they are not all codes. */
export function codeList(text: string, most: number): number[] | undefined | null {
  const codes = text.split(/[\s,;]+/).filter(code => code);
  if (!codes.length) {
    return undefined;
  }
  return codes.length <= most && codes.every(code => /^\d{1,4}$/.test(code)) ? codes.map(Number) : null;
}

/** Translation keys of a log line, shown one after the other. */
export function eventKeys(event: CasaiaIrEvent): string[] {
  const tool = `manufacturer.casaia.ir.${event.Tool}.title`;
  if (event.Event === 'request') {
    return [tool, `manufacturer.casaia.ir.action.${event.Action}`];
  }
  if (event.Event === 'result') {
    return [tool, `manufacturer.casaia.ir.state.${event.Codes?.length ? 'found' : 'nothing'}`];
  }
  return [tool, `manufacturer.casaia.ir.state.${event.Event}`];
}

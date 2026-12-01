import { describe, expect, it } from 'vitest';
import { pairingOpenAt } from './pairing-open';

describe('pairingOpenAt', () => {
  const time = 1796134135;

  it('is closed when the plugin never opened pairing', () => {
    expect(pairingOpenAt({ Duration: 0, Starttime: 0 }, time)).toBe(false);
  });

  it('is open with no end for Duration 255', () => {
    expect(pairingOpenAt({ Duration: 255, Starttime: time - 100000 }, time)).toBe(true);
  });

  it('is open inside the window', () => {
    expect(pairingOpenAt({ Duration: 240, Starttime: time - 60 }, time)).toBe(true);
  });

  it('is closed once the window is over', () => {
    expect(pairingOpenAt({ Duration: 240, Starttime: time - 240 }, time)).toBe(false);
    expect(pairingOpenAt({ Duration: 240, Starttime: time - 3600 }, time)).toBe(false);
  });

  it('is closed when the entry has no pairing state', () => {
    expect(pairingOpenAt(undefined, time)).toBe(false);
    expect(pairingOpenAt(null, time)).toBe(false);
    expect(pairingOpenAt({}, time)).toBe(false);
  });
});

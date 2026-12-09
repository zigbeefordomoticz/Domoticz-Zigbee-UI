import { describe, expect, it } from 'vitest';
import { newestFirst } from './topology.component';

describe('newestFirst', () => {
  it('orders the reports newest first, numerically', () => {
    expect(newestFirst([1643561599, 1764300000, 999999999]).map(r => r.seconds)).toEqual([
      1764300000, 1643561599, 999999999
    ]);
  });

  it('keeps the zigpy float-string keys verbatim, for the read and delete calls', () => {
    // Python's repr keeps ".0", JavaScript's String(Number(...)) would drop it and the plugin would not match
    const reports = newestFirst(['1711537200.0', '1711537300.123456', 1711537250]);
    expect(reports.map(r => r.key)).toEqual(['1711537300.123456', '1711537250', '1711537200.0']);
    expect(reports.map(r => r.seconds)).toEqual([1711537300.123456, 1711537250, 1711537200]);
  });

  it('leaves the plugin answer untouched', () => {
    const answer = [1, 3, 2];
    newestFirst(answer);
    expect(answer).toEqual([1, 3, 2]);
  });
});

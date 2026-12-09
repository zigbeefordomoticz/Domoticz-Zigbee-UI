import { describe, expect, it } from 'vitest';
import { isRemovable } from './device-removal';

describe('isRemovable', () => {
  it('offers removal for a device without widgets', () => {
    expect(isRemovable({ WidgetList: [] })).toBe(true);
    expect(isRemovable({ WidgetList: undefined })).toBe(true);
  });

  it('refuses a device with widgets, whatever its pairing state (UI #407)', () => {
    // Was removable on "not in DZ" or "Bad Pairing"; the plugin (9.1.011, #2298) refuses it with 400.
    for (const ConsistencyCheck of ['ok', 'not in DZ', 'Bad Pairing', '']) {
      expect(isRemovable({ WidgetList: ['Salon - Lampe'], ConsistencyCheck } as never)).toBe(false);
    }
  });
});

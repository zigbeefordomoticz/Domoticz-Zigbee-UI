import { describe, expect, it } from 'vitest';
import { greenPowerNeedsProxy, greenPowerSupported, Plugin } from './plugin';

const plugin = (Mode1: string, GreenPowerSupported?: boolean) => ({ Mode1, GreenPowerSupported }) as Plugin;

describe('Green Power and the coordinator', () => {
  it('is supported only when the plugin says so', () => {
    expect(greenPowerSupported(plugin('ZigpyEZSP', true))).toBe(true);
    expect(greenPowerSupported(plugin('ZigpyZNP', false))).toBe(false);
    expect(greenPowerSupported(plugin('ZigpyEZSP'))).toBe(false);
    expect(greenPowerSupported(null)).toBe(false);
  });

  it('needs a proxy router on a Texas Instruments coordinator only', () => {
    expect(greenPowerNeedsProxy(plugin('ZigpyZNP', true))).toBe(true);
    expect(greenPowerNeedsProxy(plugin('ZigpyEZSP', true))).toBe(false);
    expect(greenPowerNeedsProxy(plugin('ZigpydeCONZ', true))).toBe(false);
  });

  it('says nothing of a proxy where Green Power is not offered (plugin before 9.1.012)', () => {
    expect(greenPowerNeedsProxy(plugin('ZigpyZNP', false))).toBe(false);
    expect(greenPowerNeedsProxy(null)).toBe(false);
  });
});

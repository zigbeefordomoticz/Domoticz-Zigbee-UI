import { describe, expect, it } from 'vitest';
import { firmwareVersion } from './firmware-version';

describe('firmwareVersion', () => {
  it('reads SWBUILD, with the version of the last update request', () => {
    const record = { SWBUILD: '1.9.27', OTAClient: { ImageType: 0x01b0, CurrentImageVersion: 0x191b3685 } };
    expect(firmwareVersion(record)).toEqual({ build: '1.9.27', images: ['0x191B3685'] });
  });

  it('falls back to attribute 0000/4000, whatever the endpoint', () => {
    const record = { SWBUILD: {}, Ep: { '01': { '0006': {} }, '0b': { '0000': { '4000': '1.122.2' } } } };
    expect(firmwareVersion(record)).toEqual({ build: '1.122.2', images: [] });
  });

  it('gives the version of each image when the device reports no version text', () => {
    const images = { '0006': { CurrentImageVersion: 0x00010400 }, '0106': { CurrentImageVersion: 0x00010203 } };
    const record = { OTAClient: { CurrentImageVersion: 0x00010203, Images: images } };
    expect(firmwareVersion(record)).toEqual({ build: '', images: ['0x00010400', '0x00010203'] });
  });

  it('does not take the date code for a version', () => {
    expect(firmwareVersion({ SWBUILD_1: '20240115', Ep: { '01': { '0000': { '0006': '20240115' } } } })).toBeNull();
  });

  it('drops padding, and ignores fields never received', () => {
    expect(firmwareVersion({ SWBUILD: '2.0.1\u0000\u0000 ' })?.build).toBe('2.0.1');
    expect(firmwareVersion({ SWBUILD: '', Ep: { '01': { '0000': '', Type: 'Switch' } }, OTAClient: {} })).toBeNull();
    expect(firmwareVersion({})).toBeNull();
  });
});

import { describe, expect, it } from 'vitest';
import { CasaiaDevice } from '@app/shared/models/casaia-device';
import { casaiaUpdate, isModified, isValidIRCode, toCasaiaRows } from './casaia-rows';

const DEVICES: CasaiaDevice[] = [
  { NwkId: '179b', Name: 'CAC - Clim Salle à Manger', IEEE: '3c6a2cfffed11cea', Model: 'CAC221', IRCode: '28' },
  { NwkId: '379b', Name: 'CAC - Clim Chambre', IEEE: '3c6a2cfffed11cd1', Model: 'CAC221', IRCode: '28' }
];

describe('toCasaiaRows', () => {
  it('remembers the code the plugin sent', () => {
    const rows = toCasaiaRows(DEVICES);
    expect(rows.map(row => [row.NwkId, row.IRCode, row.savedIRCode])).toEqual([
      ['179b', '28', '28'],
      ['379b', '28', '28']
    ]);
    expect(rows.some(isModified)).toBe(false);
  });

  it('reads a device without a code as an empty one', () => {
    const rows = toCasaiaRows([{ ...DEVICES[0], IRCode: undefined as unknown as string }]);
    expect(rows[0].IRCode).toBe('');
    expect(toCasaiaRows(null)).toEqual([]);
  });
});

describe('isValidIRCode', () => {
  it.each(['0', '28', '1234', ' 28 '])('accepts %j', code => {
    expect(isValidIRCode(code)).toBe(true);
  });

  it.each(['', '12345', '1a', '-1', '2.8'])('refuses %j', code => {
    expect(isValidIRCode(code)).toBe(false);
  });
});

describe('casaiaUpdate', () => {
  it('sends only the changed rows, trimmed', () => {
    const rows = toCasaiaRows(DEVICES);
    rows[1].IRCode = ' 1015 ';
    expect(casaiaUpdate(rows)).toEqual([{ IRCode: '1015', NwkId: '379b' }]);
  });

  it('sends nothing when nothing changed', () => {
    const rows = toCasaiaRows(DEVICES);
    rows[0].IRCode = '28 ';
    expect(casaiaUpdate(rows)).toBeNull();
  });

  it('sends nothing while a changed code is not valid', () => {
    const rows = toCasaiaRows(DEVICES);
    rows[0].IRCode = '1015';
    rows[1].IRCode = 'abc';
    expect(casaiaUpdate(rows)).toBeNull();
  });
});

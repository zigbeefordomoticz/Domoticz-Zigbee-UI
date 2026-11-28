import { describe, expect, it } from 'vitest';
import {
  filterTicRows,
  formatTicValue,
  groupTicRows,
  isEmptyTicValue,
  ticGroup,
  ticValueEntries,
  toTicParameters,
  toTicRows
} from './tic-meter';

describe('ticGroup', () => {
  it.each([
    ['ADSC', 'meter'],
    ['ADCO', 'meter'],
    ['PRM', 'meter'],
    ['Version Firmware', 'meter'],
    ['SWBuildID', 'meter'],
    ['EAST', 'energy'],
    ['EASF01', 'energy'],
    ['EASD04', 'energy'],
    ['BBRHCJB', 'energy'],
    ['BASE/HCHC/EJPHN/BBRHCJB', 'energy'],
    ['HCHP', 'energy'],
    ['SINSTS', 'power'],
    ['SMAXSN-1', 'power'],
    ['URMS1', 'power'],
    ['IINST', 'power'],
    ['PAPP', 'power'],
    ['MOTDETAT', 'status'],
    ['STGE/DEMAIN', 'status'],
    ['STGE: couleur_jour', 'status'],
    ['RELAIS', 'status'],
    ['NGTF/OPTARIF', 'contract'],
    ['PTEC/LTARF', 'contract'],
    ['NTARF', 'contract'],
    ['PREF', 'contract'],
    ['DPM1', 'contract'],
    ['SomethingNew', 'other']
  ])('%s is in %s', (key, group) => {
    expect(ticGroup(key)).toBe(group);
  });
});

describe('isEmptyTicValue', () => {
  it.each([null, undefined, '', '  ', 'Unknown', 0, '0', '000000000', '0.000', {}, [], [0, '']])('%j is empty', value => {
    expect(isEmptyTicValue(value)).toBe(true);
  });

  it.each([1, 5539.455, '021861348497', 'HEURE PLEINE', { contact_sec: 'fermé' }, ['2 days']])(
    '%j is not',
    value => {
      expect(isEmptyTicValue(value)).toBe(false);
    }
  );
});

describe('formatTicValue', () => {
  it('groups the digits of a reading', () => {
    expect(formatTicValue(5539455, 'energy', 'en-US')).toBe('5,539,455');
    expect(formatTicValue(5539.455, 'energy', 'en-US')).toBe('5,539.455');
  });

  it('leaves an identifier as it is', () => {
    expect(formatTicValue(21861348497, 'meter', 'en-US')).toBe('21861348497');
    expect(formatTicValue('021861348497', 'meter', 'en-US')).toBe('021861348497');
  });

  it('shows a dash for no value', () => {
    expect(formatTicValue(null, 'energy', 'en-US')).toBe('—');
    expect(formatTicValue('Unknown', 'contract', 'en-US')).toBe('—');
  });

  it('reads a nested value and a list', () => {
    expect(formatTicValue({ contact_sec: 'fermé', sur_tension: 0 }, 'status', 'en-US')).toBe(
      'contact_sec: fermé, sur_tension: 0'
    );
    expect(formatTicValue(['3 days 2 hours'], 'meter', 'en-US')).toBe('3 days 2 hours');
  });
});

describe('ticValueEntries', () => {
  it('lists a dict, not a plain value or a list', () => {
    expect(ticValueEntries({ a: 1 })).toEqual([['a', 1]]);
    expect(ticValueEntries(3)).toBeNull();
    expect(ticValueEntries(['x'])).toBeNull();
    expect(ticValueEntries(null)).toBeNull();
  });
});

describe('toTicParameters', () => {
  it('flattens the one-key objects the plugin sends, in order', () => {
    expect(toTicParameters([{ 'Version Firmware': null }, { EAST: 5539455 }, { EAIT: 0 }])).toEqual([
      { key: 'Version Firmware', value: null },
      { key: 'EAST', value: 5539455 },
      { key: 'EAIT', value: 0 }
    ]);
    expect(toTicParameters(undefined)).toEqual([]);
  });
});

describe('toTicRows', () => {
  const labels: Record<string, string> = { EAST: 'Énergie active soutirée totale', 'Version Firmware': 'Version Firmware: ' };
  const rows = toTicRows(
    [
      { key: 'Version Firmware', value: null },
      { key: 'EAST', value: 5539455 },
      { key: 'MOTDETAT', value: { contact_sec: 'fermé' } },
      { key: 'NTARF', value: 1 },
      { key: 'EAIT', value: 0 },
      { key: '', value: 3 }
    ],
    key => labels[key] ?? null,
    'en-US'
  );

  it('sorts by section and keeps the plugin order inside one', () => {
    expect(rows.map(row => row.key)).toEqual(['Version Firmware', 'NTARF', 'EAST', 'EAIT', 'MOTDETAT']);
  });

  it('uses the translation, trimmed of its colon, or the TIC key', () => {
    expect(rows.find(row => row.key === 'Version Firmware')?.label).toBe('Version Firmware');
    expect(rows.find(row => row.key === 'NTARF')?.label).toBe('NTARF');
  });

  it('drops a parameter without a name', () => {
    expect(rows.some(row => row.key === '')).toBe(false);
  });

  it('filters on label, key and formatted value, and hides empty values', () => {
    expect(filterTicRows(rows, 'soutirée', false).map(row => row.key)).toEqual(['EAST']);
    expect(filterTicRows(rows, 'eait', false).map(row => row.key)).toEqual(['EAIT']);
    expect(filterTicRows(rows, '5,539', false).map(row => row.key)).toEqual(['EAST']);
    expect(filterTicRows(rows, '', true).map(row => row.key)).toEqual(['NTARF', 'EAST', 'MOTDETAT']);
  });

  it('groups the rows by section', () => {
    expect(groupTicRows(rows).map(section => [section.group, section.rows.length])).toEqual([
      ['meter', 1],
      ['contract', 1],
      ['energy', 2],
      ['status', 1]
    ]);
  });
});

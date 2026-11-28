/**
 * Shared model and helpers for the Manufacturer pages that show the TIC (Linky meter output) read by
 * a ZLinky, a Gamma Troniques TICMeter or a Chameleon ERL / MWA1-TIC.
 *
 * Each page turns its own REST answer into a TicDevice; TicMeterComponent displays it.
 */

/** Sections of the value table, in display order. */
export const TIC_GROUPS = ['meter', 'contract', 'energy', 'power', 'status', 'other'] as const;
export type TicGroup = (typeof TIC_GROUPS)[number];

export interface TicSummaryItem {
  /** Translation key of the label. */
  label: string;
  value: unknown;
  /** The value is itself a translation key (ZLinky protocol). */
  translateValue?: boolean;
}

export interface TicParameter {
  /** TIC label as the plugin sends it (EAST, PTEC/LTARF, STGE: couleur_jour, …). */
  key: string;
  value: unknown;
}

export interface TicDevice {
  nwkid: string;
  name: string;
  summary: TicSummaryItem[];
  parameters: TicParameter[];
}

/** One line of the value table, once labelled. */
export interface TicRow {
  key: string;
  label: string;
  value: unknown;
  group: TicGroup;
  /** Lower-case text the search matches against. */
  search: string;
}

// First match wins: 'BASE/HCHC/EJPHN/BBRHCJB' is an energy index, 'STGE/DEMAIN' a status word.
const GROUP_RULES: [TicGroup, RegExp][] = [
  [
    'meter',
    /^(ADCO|ADSC|ADC0|PRM|VTIC|Identifiant|Version Firmware|Code date|DateCode|SWBuildID|ModeTIC|LINKY_MODE|ModeElec|UpTime|NowRefresh|PROTOCOL)/i
  ],
  ['energy', /^(EA[SI]|ERQ|BBR|EJPH|HCH|BASE|Total$)/],
  ['power', /^(SINST|SINTS|SMAX|PAPP|IINST|IRMS|IRM$|RMSCurrent|URMS|UMOY|IMAX|CCA|ADPS|ADIR|PMAX)/],
  ['status', /^(MOTDETAT|STGE|RELAIS|ORGANE_COUPURE|ContactSec|MSG|DATE|date_time|PPOT)/i],
  ['contract', /^(NGTF|OPTARIF|LTARF|PTEC|NTARF|ISOUSC|PREF|PCOUP|DEMAIN|Demain|Aujourdhui|NJOURF|PJOURF|PPOINTE|DPM|FPM|HHPHC|PEJP)/]
];

export function ticGroup(key: string): TicGroup {
  const rule = GROUP_RULES.find(([, pattern]) => pattern.test(key));
  return rule ? rule[0] : 'other';
}

/** No value, or a zero: an index the contract does not use, a phase the meter does not have. */
export function isEmptyTicValue(value: unknown): boolean {
  if (value === null || value === undefined) {
    return true;
  }
  if (typeof value === 'number') {
    return value === 0;
  }
  if (typeof value === 'string') {
    const text = value.trim();
    return text === '' || text === 'Unknown' || /^0+(\.0+)?$/.test(text);
  }
  if (Array.isArray(value)) {
    return value.every(isEmptyTicValue);
  }
  if (typeof value === 'object') {
    return Object.keys(value).length === 0;
  }
  return false;
}

/**
 * Text of a value. Numbers get the locale's grouping, except in the 'meter' section where they are
 * identifiers. Nested values (MOTDETAT is decoded into a dict) read "key: value, …".
 */
export function formatTicValue(value: unknown, group: TicGroup, locale: string): string {
  if (value === null || value === undefined || value === '' || value === 'Unknown') {
    return '—';
  }
  if (typeof value === 'number') {
    return group === 'meter' ? String(value) : new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format(value);
  }
  if (Array.isArray(value)) {
    return value.map(item => formatTicValue(item, group, locale)).join(', ');
  }
  if (typeof value === 'object') {
    return Object.entries(value)
      .map(([key, item]) => `${key}: ${formatTicValue(item, group, locale)}`)
      .join(', ');
  }
  return String(value);
}

/** Entries of a nested value (MOTDETAT), shown as a list; null for a plain value. */
export function ticValueEntries(value: unknown): [string, unknown][] | null {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return Object.entries(value);
  }
  return null;
}

/**
 * Labelled rows, sorted by section and in the plugin's order within a section.
 * `label` answers the translated label of a TIC key, or null when there is none.
 */
export function toTicRows(parameters: TicParameter[], label: (key: string) => string | null, locale: string): TicRow[] {
  return parameters
    .filter(parameter => parameter.key !== '')
    .map((parameter, index) => {
      const group = ticGroup(parameter.key);
      const text = (label(parameter.key) ?? parameter.key).replace(/\s*:\s*$/, '');
      return {
        row: {
          key: parameter.key,
          label: text,
          value: parameter.value,
          group,
          search: `${text} ${parameter.key} ${formatTicValue(parameter.value, group, locale)}`.toLowerCase()
        },
        index
      };
    })
    .sort((a, b) => TIC_GROUPS.indexOf(a.row.group) - TIC_GROUPS.indexOf(b.row.group) || a.index - b.index)
    .map(({ row }) => row);
}

export function filterTicRows(rows: TicRow[], search: string, hideEmpty: boolean): TicRow[] {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  return rows.filter(
    row => (!hideEmpty || !isEmptyTicValue(row.value)) && words.every(word => row.search.includes(word))
  );
}

/** Rows split into their sections, empty sections left out. */
export function groupTicRows(rows: TicRow[]): { group: TicGroup; rows: TicRow[] }[] {
  return TIC_GROUPS.map(group => ({ group, rows: rows.filter(row => row.group === group) })).filter(
    section => section.rows.length > 0
  );
}

/** The plugin sends each parameter as a one-key object: [{ EAST: 5539455 }, …]. */
export function toTicParameters(parameters: Record<string, unknown>[] | null | undefined): TicParameter[] {
  return (parameters ?? []).flatMap(parameter =>
    Object.entries(parameter ?? {}).map(([key, value]) => ({ key, value }))
  );
}

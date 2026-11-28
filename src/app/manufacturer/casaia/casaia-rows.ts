import { CasaiaDevice, UpdateCasaiaDevice } from '@app/shared/models/casaia-device';

/**
 * The plugin reads an IR code as hex for an AC201 (int(code, 16)) and as decimal for an AC211
 * (int(code)): 1 to 4 digits is what both accept.
 */
export const IR_CODE = /^\d{1,4}$/;

export interface CasaiaRow extends CasaiaDevice {
  /** IR code as the plugin last sent it. */
  savedIRCode: string;
}

export function toCasaiaRows(devices: CasaiaDevice[] | null | undefined): CasaiaRow[] {
  return (devices ?? []).map(device => {
    const code = device.IRCode === null || device.IRCode === undefined ? '' : String(device.IRCode);
    return { ...device, IRCode: code, savedIRCode: code };
  });
}

export function isModified(row: CasaiaRow): boolean {
  return row.IRCode.trim() !== row.savedIRCode;
}

export function isValidIRCode(code: string): boolean {
  return IR_CODE.test(code.trim());
}

/** Only the rows changed since the last read; none while one of them is not a valid code. */
export function casaiaUpdate(rows: CasaiaRow[]): UpdateCasaiaDevice[] | null {
  const changed = rows.filter(isModified);
  if (changed.length === 0 || changed.some(row => !isValidIRCode(row.IRCode))) {
    return null;
  }
  return changed.map(row => new UpdateCasaiaDevice(row.IRCode.trim(), row.NwkId));
}

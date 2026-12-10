/** GET /gamma-troniques-ticmeter, one entry per TICMeter (plugin rest_Gammatroniques). */
export interface Gamma {
  Nwkid: string;
  ZDeviceName: string;
  Identifiant: string;
  TICMode: string;
  'Mode Electrique'?: string;
  'Type de contrat': string;
  'Période tarifaire en cours': string;
  'Puissance Max contrat': number | string;
  UpTime: string;
  /** One-key objects: [{ EAST: 5539455 }, …] */
  Parameters: Record<string, unknown>[];
}

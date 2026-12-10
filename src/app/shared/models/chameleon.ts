/** GET /chameleon-ticmeter, one entry per Chameleon ERL / MWA1-TIC (plugin rest_Chameleon). */
export interface Chameleon {
  Nwkid: string;
  ZDeviceName: string;
  Identifiant: string;
  'Point de livraison (PDL, PRM)'?: string;
  TICMode?: string;
  'Type de contrat': string;
  'Période tarifaire en cours': string;
  'Période tarifaire demain'?: string;
  'Puissance Max contrat': number | string;
  /** One-key objects: [{ EAST: 5539455 }, …] */
  Parameters: Record<string, unknown>[];
}

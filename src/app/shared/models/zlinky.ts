/** GET /zlinky, one entry per ZLinky (plugin rest_ZLinky). */
export interface Zlinky {
  Nwkid: string;
  ZDeviceName: string;
  /** 0 historique mono, 1 standard mono, 2 historique tri, 3 standard tri, 5 / 7 producer. */
  'PROTOCOL Linky': number;
  /** One-key objects: [{ EAST: 5539.455 }, …] */
  Parameters: Record<string, unknown>[];
}

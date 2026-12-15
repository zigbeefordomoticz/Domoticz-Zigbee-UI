/** What a device says it runs: its own version text, or else the image versions it gave when asking for updates. */
export interface FirmwareVersion {
  // SWBuildID (Basic cluster, attribute 0x4000), for example "1.9.27"; "" when the device does not report it
  build: string;
  // "0x191B3685": one per image the device holds, from its Query Next Image Requests
  images: string[];
}

/** The plugin stores {} or "" for an attribute never received; a string may be padded with control characters. */
function versionText(value: unknown): string {
  return typeof value === 'string' || typeof value === 'number'
    ? String(value)
        .replace(/\p{Cc}/gu, '')
        .trim()
    : '';
}

function imageVersion(value: unknown): string {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
    ? '0x' + value.toString(16).toUpperCase().padStart(8, '0')
    : '';
}

function values(value: unknown): any[] {
  return value && typeof value === 'object' ? Object.values(value) : [];
}

/**
 * The firmware version in the plugin's record of a device (/zdevice-raw/<nwkid>). SWBUILD is not among the
 * fields the plugin reloads at start; the attribute it comes from stays under Ep / 0000 / 4000.
 * SWBUILD_1 is the date code, not a version. Null when the record has neither version.
 */
export function firmwareVersion(record: any): FirmwareVersion | null {
  const build =
    versionText(record?.SWBUILD) ||
    (values(record?.Ep)
      .map(endpoint => versionText(endpoint?.['0000']?.['4000']))
      .find(text => text) ??
      '');
  const client = record?.OTAClient;
  // Images has one entry per image type; a record written before it has the last request only
  const queried = values(client?.Images);
  const images = (queried.length ? queried : [client])
    .map(image => imageVersion(image?.CurrentImageVersion))
    .filter((version, index, all) => version && all.indexOf(version) === index);
  return build || images.length ? { build, images } : null;
}

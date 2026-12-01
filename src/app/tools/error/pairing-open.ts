/**
 * Was pairing open when the error was logged?
 *
 * Each error entry carries the plugin's permitTojoin state, {Duration, Starttime}
 * (LoggingManagement.py on stable9), not a flag: testing the object itself is always true.
 * Same rule as the plugin's GET /permit-to-join: Duration 255 is open with no end, 0 is closed,
 * anything else is open until Starttime + Duration. Checked at the error's own time.
 */
export function pairingOpenAt(permitToJoin: any, time: number): boolean {
  const duration = Number(permitToJoin?.Duration ?? 0);
  const start = Number(permitToJoin?.Starttime ?? 0);
  if (duration === 255) {
    return true;
  }
  return duration > 0 && time < start + duration;
}

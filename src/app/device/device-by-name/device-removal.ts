import { DeviceByName } from '@app/shared/models/device-by-name';

/**
 * Whether "Remove device" is offered for a device: only when it has no
 * widget in Domoticz, whatever its pairing state.
 *
 * The plugin decides the same way. From 9.1.011 (plugin #2298) DELETE
 * /zdevice-name asks the device to leave the network and refuses (400) a
 * device that still has widgets: such a device is removed by deleting its
 * last widget in Domoticz. A Green Power device follows the same rule on its
 * own route. `WidgetList` holds only widgets that exist in Domoticz, so a
 * device "not in DZ" or whose pairing failed before any widget was made
 * stays removable.
 */
export function isRemovable(device: Partial<Pick<DeviceByName, 'WidgetList'>>): boolean {
  return (device.WidgetList ?? []).length === 0;
}

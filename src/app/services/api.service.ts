import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Logger } from '@app/core';
import { Binding, BindingTable } from '@app/shared/models/binding';
import { Capabilities } from '@app/shared/models/capabilities';
import { CasaiaDevice, UpdateCasaiaDevice } from '@app/shared/models/casaia-device';
import { CasaiaIrFeed, CasaiaPairingAction, CasaiaSearchAction } from '@app/shared/models/casaia-ir';
import { Command } from '@app/shared/models/command';
import { CommandZigpy } from '@app/shared/models/command-zigpy';
import { Configure, Edit, ReportingRead } from '@app/shared/models/configure-reporting';
import { Device, ZDevices } from '@app/shared/models/device';
import { DeviceBind } from '@app/shared/models/device-bind';
import { DeviceByName } from '@app/shared/models/device-by-name';
import { DomoticzEnv } from '@app/shared/models/domoticz-env';
import {
  DevicesByManufacturer,
  FirmwareManufacturer,
  FirmwareUpdate,
  FirmwareUpdateAnswer
} from '@app/shared/models/firmware';
import { DevicesAvailable, Group } from '@app/shared/models/group';
import { Cluster, NewDevice } from '@app/shared/models/new-hardware';
import { Plugin } from '@app/shared/models/plugin';
import { PluginStats } from '@app/shared/models/plugin-stats';
import { Relation } from '@app/shared/models/relation';
import { GroupScenes, Scene } from '@app/shared/models/scene';
import { Setting, Settings } from '@app/shared/models/setting';
import { TopologyScan, TopologyScanSummary } from '@app/shared/models/topology-scan';
import { TranslateService } from '@ngx-translate/core';
import { ToastService } from '@app/core/toast.service';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Zlinky } from './../shared/models/zlinky';
import { LogFile } from './../shared/models/log';
import { Gamma } from '@app/shared/models/gamma';
import { Chameleon } from '@app/shared/models/chameleon';
import { ZgpModel, ZgpPairing } from '@app/shared/models/zgp-pairing';

const routes = {
  devices: '/device',
  zDevices: '/zdevice',
  zdeviceRaw: '/zdevice-raw',
  zGroups: '/zgroup',
  scenes: '/scenes',
  settings: '/setting',
  settingsDebug: '/setting-debug',
  plugin: '/plugin',
  pluginStat: '/plugin-stat',
  nwkStat: '/nwk-stat',
  topologie: '/topologie',
  topologyScan: '/topology-scan',
  topologyScanAssociatedDevices: '/topology-scan-associated-devices',
  permitToJoin: '/permit-to-join',
  zdeviceName: '/zdevice-name',
  zgroupDevicesAvalaible: '/zgroup-list-available-device',
  reqTopology: '/req-topologie',
  reqInter: '/req-nwk-inter',
  swReset: '/sw-reset-coordinator',
  erasePDM: '/coordinator-erase-PDM',
  coordinator: '/coordinator',
  restartNeeded: '/restart-needed',
  domoticzEnv: '/domoticz-env',
  pluginHealth: '/plugin-health',
  rescanGroup: '/rescan-groups',
  reqNwkfull: '/req-nwk-full',
  pluginRestart: '/plugin-restart',
  devCommand: '/dev-command',
  devCap: '/dev-cap',
  newHardware: '/new-hrdwr/',
  receiveNewHardware: '/rcv-nw-hrdwr',
  binding: '/binding',
  unbinding: '/unbinding',
  rawCommand: '/raw-command',
  rawCommandZigpy: '/raw-zigbee',
  bindLSTcluster: '/bind-lst-cluster',
  bindLSTdevice: '/bind-lst-device',
  bindingTableReq: '/binding-table-req',
  bindingTableDisp: '/binding-table-disp',
  scanDeviceForGrp: '/scan-device-for-grp',
  logErrorHistory: '/log-error-history',
  clearErrorHistory: '/clear-error-history',
  otaFirmwareList: '/ota-firmware-list',
  otaFirmwareDeviceList: '/ota-firmware-device-list/',
  otaFirmwareUpdate: '/ota-firmware-update',
  casiaListDevices: '/casaia-list-devices',
  casiaIrcode: '/casaia-update-ircode',
  casaiaIrFeed: '/casaia-ir-feed',
  casaiaPairing: '/casaia-one-key-pairing',
  casaiaSearch: '/casaia-ircode-search',
  changeChannel: '/change-channel',
  pairingFullReset: '/full-reprovisionning',
  recreateWidgets: '/recreate-widgets',
  batteryState: '/battery-state',
  pluginUpgrade: '/plugin-upgrade',
  configureReporting: '/cfgrpt-ondemand-config',
  demandConfigureReporting: '/cfgrpt-ondemand',
  readReporting: '/cfgrpt-read',
  zlinky: '/zlinky',
  pluginLog: '/plugin-log',
  deviceNonOptimized: '/non-optmize-device-configuration',
  gammaTroniqueTicmeter: '/gamma-troniques-ticmeter',
  chameleonTicmeter: '/chameleon-ticmeter',
  otaFirmwareAvailable: '/ota-firmware-available',
  ieee2nwkRaw: '/ieee2nwk-raw',
  zgpDeviceRaw: '/zgp-device-raw',
  zgpPairing: '/zgp-pairing',
  zgpModels: '/zgp-models',
  zgpDevice: '/zgp-device',
  help: '/help'
};

const log = new Logger('ApiService');

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(
    private httpClient: HttpClient,
    private toastr: ToastService,
    private translate: TranslateService
  ) {}

  downloadLog(url: string): Observable<any> {
    return this.httpClient
      .disableApiPrefix()
      .get(url, {
        observe: 'response',
        responseType: 'blob'
      })
      .pipe(
        map((body: any) => body),
        catchError(error => this.handleError(error))
      );
  }

  getPluginhealth(): Observable<any> {
    return this.httpClient.get(routes.pluginHealth).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getDevices(): Observable<Array<Device>> {
    return this.httpClient.get(routes.devices).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getZDevices(filterCoordinator = false): Observable<ZDevices[]> {
    return this.httpClient.get<ZDevices[]>(routes.zDevices).pipe(
      map(devices =>
        devices.filter(device => {
          if (filterCoordinator && device.LogicalType === 'Coordinator') {
            return true;
          } else if (device.LogicalType !== 'Coordinator') {
            return true;
          }
        })
      ),
      catchError(error => this.handleError(error))
    );
  }

  getRawZDevices(filterNonOptimized = false): Observable<any[]> {
    return this.httpClient.get<any[]>(routes.zdeviceRaw).pipe(
      map(body => body.filter(device => (filterNonOptimized ? device.CertifiedDevice === false : true))),
      catchError(error => this.handleError(error))
    );
  }

  getRawZDevice(nwkId: string): Observable<any> {
    return this.httpClient.get(routes.zdeviceRaw + '/' + nwkId).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getZGroups(): Observable<Group[]> {
    return this.httpClient.get(routes.zGroups).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getSettings(): Observable<Settings[]> {
    return this.httpClient.get(routes.settings).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putSettings(settings: Array<Setting>): Observable<any> {
    return this.httpClient.put(routes.settings, settings).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getSettingsDebug(): Observable<any> {
    return this.httpClient.get(routes.settingsDebug).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putSettingsDebug(settings: Array<Setting>): Observable<any> {
    return this.httpClient.put(routes.settingsDebug, settings).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getPlugin(): Observable<Plugin> {
    return this.httpClient.get(routes.plugin).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getPluginStats(): Observable<PluginStats> {
    return this.httpClient.get(routes.pluginStat).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getLogErrorHistory(): Observable<object> {
    return this.httpClient.get(routes.logErrorHistory).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  clearLogErrorHistory(): Observable<object> {
    return this.httpClient.get(routes.clearErrorHistory).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getNwkStats(): Observable<Array<string>> {
    return this.httpClient.get(routes.nwkStat).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Timestamps of the saved topology reports, as the plugin keys them: integer seconds for the legacy
   * reports, the report file's own keys (strings, possibly "1711537200.123456") for zigpy. Send one back
   * unchanged to read or delete that report.
   */
  getTopologie(): Observable<Array<number | string>> {
    return this.httpClient.get(routes.topologie).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getReqTopologie(): Observable<any> {
    return this.httpClient.get(routes.reqTopology).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getReqInter(): Observable<any> {
    return this.httpClient.get(routes.reqInter).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getNwkFull(): Observable<any> {
    return this.httpClient.get(routes.reqNwkfull).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getTopologieByTimeStamp(timestamp: string): Observable<Relation[]> {
    return this.httpClient.get(routes.topologie + '/' + timestamp).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getTopologyScans(): Observable<TopologyScanSummary[]> {
    return this.httpClient.get(routes.topologyScan).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getTopologyScan(timestamp: number): Observable<TopologyScan> {
    return this.httpClient.get(routes.topologyScan + '/' + timestamp).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  deleteTopologyScan(timestamp: number): Observable<any> {
    return this.httpClient.delete(routes.topologyScan + '/' + timestamp).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Start an Associated Devices collection on its own, without a full scan.
   *
   * Answers immediately; the collection itself takes minutes, and the result
   * appears as a scan of its own carrying only that table. `/plugin-health`
   * reports `Topology: "In Progress"` until it ends, which is what the footer
   * indicator reads.
   *
   * Refused with a `400` and a `BE_Error` when the coordinator is not a zigpy
   * one, when `ZigpyTopologyReport` is off, or while any topology scan is
   * already running — all three are normal answers to show the user, not
   * faults, which is why `handleError` prefers that message.
   */
  getReqTopologyAssociatedDevices(): Observable<any> {
    return this.httpClient.get(routes.topologyScanAssociatedDevices).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  deleteTopologyScans(): Observable<any> {
    return this.httpClient.delete(routes.topologyScan).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getNwkStatsByTimeStamp(timestamp: string): Observable<any> {
    return this.httpClient.get(routes.nwkStat + '/' + timestamp).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  deleteTopologieByTimeStamp(timestamp: string): Observable<any> {
    return this.httpClient.delete(routes.topologie + '/' + timestamp).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  deleteNwkStatsByTimeStamp(timestamp: string): Observable<any> {
    return this.httpClient.delete(routes.nwkStat + '/' + timestamp).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getPermitToJoin(): Observable<any> {
    return this.httpClient.get(routes.permitToJoin).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putPermitToJoin(settings: any): Observable<any> {
    return this.httpClient.put(routes.permitToJoin, settings).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getZDeviceName(): Observable<DeviceByName[]> {
    return this.httpClient.get(routes.zdeviceName).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putZDeviceName(devices: any): Observable<PluginStats> {
    return this.httpClient.put(routes.zdeviceName, devices).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  deleteZDeviceName(_NwkId: string): Observable<PluginStats> {
    return this.httpClient.delete(routes.zdeviceName + '/' + _NwkId).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getZGroupDevicesAvalaible(): Observable<Array<DevicesAvailable>> {
    return this.httpClient.get(routes.zgroupDevicesAvalaible).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  /** Leaves its errors to the caller: the plugin refuses a chosen id with {"error": <code>}, to translate. */
  createZGroupWithId(groups: any): Observable<any> {
    return this.httpClient.put(routes.zGroups, groups);
  }

  putZGroups(groups: any): Observable<any> {
    return this.httpClient.put(routes.zGroups, groups).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  // Scene calls leave their errors to the caller: the plugin answers {"error": <code>}, to translate

  getAllScenes(): Observable<GroupScenes[]> {
    return this.httpClient.get<GroupScenes[]>(routes.scenes);
  }

  getGroupScenes(groupId: string): Observable<GroupScenes> {
    return this.httpClient.get<GroupScenes>(routes.scenes + '/' + groupId);
  }

  scanGroupScenes(groupId: string): Observable<GroupScenes> {
    return this.httpClient.put<GroupScenes>(routes.scenes + '/' + groupId + '/scan', {});
  }

  /** With a sceneId the capture waits for a scan: the answer is then the group, and its scan gives the outcome. */
  createScene(
    groupId: string,
    scene: { name: string; transitionTime: number; sceneId?: string; comment?: string; members: string[] }
  ): Observable<Scene | GroupScenes> {
    return this.httpClient.put<Scene | GroupScenes>(routes.scenes + '/' + groupId, scene);
  }

  /** members is what the scene keeps: the others forget it, and stay in the group. */
  editScene(
    groupId: string,
    sceneId: string,
    scene: { name: string; comment: string; members: string[] }
  ): Observable<Scene> {
    return this.httpClient.put<Scene>(routes.scenes + '/' + groupId + '/' + sceneId, scene);
  }

  /** members is what the scene is on after it: the others of the scene forget it. */
  captureScene(
    groupId: string,
    sceneId: string,
    scene: { transitionTime: number; members: string[] }
  ): Observable<Scene> {
    return this.httpClient.put<Scene>(routes.scenes + '/' + groupId + '/' + sceneId + '/capture', scene);
  }

  recallScene(groupId: string, sceneId: string): Observable<Scene> {
    return this.httpClient.put<Scene>(routes.scenes + '/' + groupId + '/' + sceneId + '/recall', {});
  }

  retryScene(groupId: string, sceneId: string): Observable<Scene> {
    return this.httpClient.put<Scene>(routes.scenes + '/' + groupId + '/' + sceneId + '/retry', {});
  }

  deleteScene(groupId: string, sceneId: string): Observable<object> {
    return this.httpClient.delete(routes.scenes + '/' + groupId + '/' + sceneId);
  }

  getCoordinator(): Observable<any> {
    return this.httpClient.get(routes.coordinator).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getSwReset(): Observable<any> {
    return this.httpClient.get(routes.swReset).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getRescanGroup(): Observable<any> {
    return this.httpClient.get(routes.rescanGroup).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getErasePDM(): Observable<any> {
    return this.httpClient.get(routes.erasePDM).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getReloadPlugin() {
    return this.httpClient.get(routes.pluginRestart).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getUpgradePlugin() {
    return this.httpClient.get(routes.pluginUpgrade).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getReloadPluginOld(plugin: Plugin, domoticzEnv: DomoticzEnv): Observable<any> {
    const route =
      domoticzEnv.proto +
      '://' +
      domoticzEnv.WebUserName +
      ':' +
      domoticzEnv.WebPassword +
      '@' +
      domoticzEnv.host +
      ':' +
      domoticzEnv.port +
      '/json.htm?type=command&param=updatehardware&htype=94&idx=' +
      plugin.HardwareID +
      '&name=' +
      plugin.Name +
      '&username=' +
      domoticzEnv.WebUserName +
      '&password=' +
      domoticzEnv.WebPassword +
      '&address=' +
      plugin.Address +
      '&port=' +
      plugin.Port +
      '&serialport=' +
      plugin.SerialPort +
      '&Mode1=' +
      plugin.Mode1 +
      '&Mode2=' +
      plugin.Mode2 +
      '&Mode3=' +
      plugin.Mode3 +
      '&Mode4=' +
      plugin.Mode4 +
      '&Mode5=' +
      plugin.Mode5 +
      '&Mode6=' +
      plugin.Mode6 +
      '&extra=' +
      plugin.Key +
      '&enabled=true&datatimeout=0';

    const httpOptions = {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'text/plain'
      })
    };

    return this.httpClient
      .disableApiPrefix()
      .get(route, httpOptions)
      .pipe(
        map((body: any) => body),
        catchError(error => this.handleError(error))
      );
  }

  getRestartNeeded(): Observable<any> {
    return this.httpClient.get(routes.restartNeeded).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getDomoticzEnv(): Observable<DomoticzEnv> {
    return this.httpClient.get(routes.domoticzEnv).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getDevCap(id: string): Observable<Capabilities> {
    const route = routes.devCap + '/' + id;
    return this.httpClient.get(route).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putDevCommand(command: Command): Observable<any> {
    return this.httpClient.put(routes.devCommand, command).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getNewHardware(enable: boolean): Observable<any> {
    const enabled = enable ? 'enable' : 'disable';
    const route = routes.newHardware + enabled;

    return this.httpClient.get(route).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getReceiveNewHardware(): Observable<NewDevice> {
    return this.httpClient.get(routes.receiveNewHardware).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putBinding(binding: Binding): Observable<any> {
    return this.httpClient.put(routes.binding, binding).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putCommandRaw(command: Command): Observable<any> {
    return this.httpClient.put(routes.rawCommand, command).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putCommandRawZigpy(command: CommandZigpy): Observable<void> {
    return this.httpClient.put(routes.rawCommandZigpy, command).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getBindLSTcluster(): Observable<Cluster[]> {
    return this.httpClient.get(routes.bindLSTcluster).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  // Asks the device for its binding table; the answer is stored by the plugin, read with getBindingTable()
  getBindingTableRequest(nwkId: string): Observable<any> {
    return this.httpClient.get(routes.bindingTableReq + '/' + nwkId).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getBindingTable(nwkId: string): Observable<BindingTable | null> {
    return this.httpClient.get(routes.bindingTableDisp + '/' + nwkId).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getBindLSTdevice(id: string): Observable<DeviceBind[]> {
    const route = routes.bindLSTdevice + '/' + id;
    return this.httpClient.get(route).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putUnBinding(unbinding: Binding): Observable<any> {
    return this.httpClient.put(routes.unbinding, unbinding).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putScanDeviceForGrp(nwkids: string[]): Observable<any> {
    return this.httpClient.put(routes.scanDeviceForGrp, nwkids).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getOtaFirmware(): Observable<FirmwareManufacturer[]> {
    return this.httpClient.get(routes.otaFirmwareList).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getDeviceByOtaFirmware(ManufCode: string): Observable<DevicesByManufacturer[]> {
    return this.httpClient.get(routes.otaFirmwareDeviceList.concat(ManufCode)).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putOtaFirmware(devicesToUpdate: FirmwareUpdate[]): Observable<FirmwareUpdateAnswer> {
    return this.httpClient.put(routes.otaFirmwareUpdate, devicesToUpdate).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  /** Cancel the queued or running firmware update of a device (plugin 9.1.009). */
  deleteOtaFirmware(nwkid: string): Observable<FirmwareUpdateAnswer> {
    return this.httpClient.delete(routes.otaFirmwareUpdate.concat('/', nwkid)).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getCasiaDevices(): Observable<CasaiaDevice[]> {
    return this.httpClient.get(routes.casiaListDevices).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putCasiaIrcode(update: UpdateCasaiaDevice[]): Observable<void> {
    return this.httpClient.put(routes.casiaIrcode, update).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  // Infrared code tools of the A/C controllers: their state, and the commands and responses after `since`.
  // null when the plugin has no feed (older plugin): polled, so no error toast
  getCasaiaIrFeed(since = 0): Observable<CasaiaIrFeed | null> {
    return this.httpClient.get<CasaiaIrFeed>(routes.casaiaIrFeed + '/' + since).pipe(catchError(() => of(null)));
  }

  putCasaiaPairing(nwkId: string, action: CasaiaPairingAction): Observable<any> {
    return this.httpClient
      .put(routes.casaiaPairing, { NwkId: nwkId, Action: action })
      .pipe(catchError(error => this.handleError(error)));
  }

  // For a start: `code`, where it begins, or `codes`, the only ones to try. All of them when neither is given
  putCasaiaSearch(
    nwkId: string,
    action: CasaiaSearchAction,
    { code, codes }: { code?: number; codes?: number[] } = {}
  ): Observable<any> {
    const body = {
      NwkId: nwkId,
      Action: action,
      ...(code === undefined ? {} : { Code: code }),
      ...(codes === undefined ? {} : { Codes: codes })
    };
    return this.httpClient.put(routes.casaiaSearch, body).pipe(catchError(error => this.handleError(error)));
  }

  putChangeChannel(channel: number): Observable<any> {
    const param = { Channel: channel };
    return this.httpClient.put(routes.changeChannel, param).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putPairingFullReset(_NwkId: string): Observable<any> {
    const data = { NWKID: _NwkId };
    return this.httpClient.put(routes.pairingFullReset, data).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putRecreateWidgets(_NwkId: string): Observable<any> {
    const data = { NWKID: _NwkId };
    return this.httpClient.put(routes.recreateWidgets, data).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  // By IEEE: the NwkId of a Green Power device is an alias, which a Zigbee device can also hold
  putRecreateGreenPowerWidgets(ieee: string): Observable<any> {
    return this.httpClient
      .put(routes.recreateWidgets, { IEEE: ieee })
      .pipe(catchError(error => this.handleError(error)));
  }

  getBatteryState(): Observable<any> {
    return this.httpClient.get(routes.batteryState).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getTriggerConfigureReporting(_NwkId: string): Observable<any> {
    return this.httpClient.get(routes.demandConfigureReporting + '/' + _NwkId).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  // Asks the device how its attributes report; the answers are stored by the plugin, read with getReportingRead()
  putReportingRead(nwkId: string): Observable<any> {
    return this.httpClient.put(routes.readReporting + '/' + nwkId, {}).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getReportingRead(nwkId: string): Observable<ReportingRead> {
    return this.httpClient.get(routes.readReporting + '/' + nwkId).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getConfigureReporting(_NwkId: string): Observable<Configure[]> {
    return this.httpClient.get(routes.configureReporting + '/' + _NwkId).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  putConfigureReporting(_NwkId: string, clusters: Configure[]): Observable<void> {
    const data: Edit = { Nwkid: _NwkId, Clusters: clusters };
    return this.httpClient.put(routes.configureReporting, data).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  deleteConfigureReporting(_NwkId: string): Observable<void> {
    return this.httpClient.delete(routes.configureReporting + '/' + _NwkId).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getZlinky(): Observable<Zlinky[]> {
    return this.httpClient.get(routes.zlinky).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getGammaTroniqueTicmeter(): Observable<Gamma[]> {
    return this.httpClient.get(routes.gammaTroniqueTicmeter).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getChameleonTicmeter(): Observable<Chameleon[]> {
    return this.httpClient.get(routes.chameleonTicmeter).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getLog(): Observable<LogFile> {
    return this.httpClient.get<LogFile>(routes.pluginLog).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getOtaFirmwareAvailable(): Observable<any> {
    return this.httpClient.get(routes.otaFirmwareAvailable).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getIeee2nwkRaw(): Observable<any> {
    return this.httpClient.get(routes.ieee2nwkRaw).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  // Green Power devices: the plugin's store, without the security keys
  getRawZgpDevices(): Observable<any[]> {
    return this.httpClient.get<any[]>(routes.zgpDeviceRaw).pipe(catchError(error => this.handleError(error)));
  }

  // Green Power pairing feed, the events after `since`. null when the plugin has no feed (older plugin):
  // polled every 2 s, so no error toast
  getZgpPairing(since = 0): Observable<ZgpPairing | null> {
    return this.httpClient.get<ZgpPairing>(routes.zgpPairing + '/' + since).pipe(catchError(() => of(null)));
  }

  // Opens (0: closes) Green Power commissioning only; the devices it commissions get the type `model`
  putZgpPairing(duration: number, model: string | null): Observable<any> {
    return this.httpClient
      .put(routes.zgpPairing, { Duration: duration, Model: model })
      .pipe(catchError(error => this.handleError(error)));
  }

  // Green Power device types (Conf/ZGPmodel of the plugin)
  getZgpModels(): Observable<ZgpModel[]> {
    return this.httpClient.get<ZgpModel[]>(routes.zgpModels).pipe(catchError(() => of([])));
  }

  // One Green Power device of the store, {} when unknown
  getRawZgpDevice(ieee: string): Observable<any> {
    return this.httpClient.get(routes.zgpDeviceRaw + '/' + ieee).pipe(catchError(() => of(null)));
  }

  // Gives a Green Power device without widgets a device type; the plugin creates its widgets at the next heartbeat
  putZgpDeviceModel(ieee: string, model: string): Observable<any> {
    return this.httpClient
      .put(routes.zgpDevice + '/' + ieee, { Model: model })
      .pipe(catchError(error => this.handleError(error)));
  }

  // Removes a Green Power device without widgets (one with widgets goes with its last widget, in Domoticz)
  deleteZgpDevice(ieee: string): Observable<any> {
    return this.httpClient.delete(routes.zgpDevice + '/' + ieee).pipe(catchError(error => this.handleError(error)));
  }

  getHelp(): Observable<any> {
    return this.httpClient.get(routes.help).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  getNonOptimizedDevice(_NwkId: string): Observable<any> {
    return this.httpClient.get(routes.deviceNonOptimized + '/' + _NwkId).pipe(
      map((body: any) => body),
      catchError(error => this.handleError(error))
    );
  }

  private handleError(error: any) {
    log.error(error);
    // The plugin sends `{"BE_Error": "..."}` on a 400 or a 404, with a message
    // written to be shown as it is. "400 BAD REQUEST" tells the user nothing;
    // "a topology scan is already in progress" tells them everything. The body
    // is not always JSON — a blob response fails with a Blob here — so only a
    // string is taken.
    const reported = typeof error?.error?.BE_Error === 'string' ? error.error.BE_Error : null;
    this.toastr.error(
      reported ?? error.status + ' ' + error.statusText,
      this.translate.instant('api.global.error.notify')
    );
    return throwError(error);
  }
}

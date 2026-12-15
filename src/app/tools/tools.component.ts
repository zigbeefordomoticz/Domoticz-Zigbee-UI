import { Clipboard } from '@angular/cdk/clipboard';
import { Component, ElementRef, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { ApiService } from '@app/services/api.service';
import { HeaderService } from '@app/services/header-service';
import { LogFile } from '@app/shared/models/log';
import { greenPowerSupported } from '@app/shared/models/plugin';
import { TranslateService } from '@ngx-translate/core';
import { FileSaverService } from 'ngx-filesaver';
import { ToastService } from '@app/core/toast.service';
import { forkJoin, Observable, of } from 'rxjs';
import { catchError, finalize, map, switchMap } from 'rxjs/operators';
import { transformToTimestamp } from '../shared/utils/transform-timestamp';
import { redact } from './support-bundle';

interface Source {
  key: string;
  route: string;
  load: () => Observable<any>;
}

interface SourceGroup {
  key: string;
  sources: Source[];
}

/**
 * Tools → Data: every read-only view of the plugin, grouped, opened in a side viewer, and a support
 * bundle that puts several of them in one file.
 *
 * What leaves the page (download, copy, bundle) goes through redact(): /plugin carries the
 * Domoticz API URL and credentials, /domoticz-env the Domoticz login, /coordinator the network key.
 * The viewer shows the answer as the plugin sent it.
 */
@Component({
  selector: 'app-tools',
  templateUrl: './tools.component.html',
  styleUrls: ['./tools.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ToolsComponent implements OnInit {
  @ViewChild('viewer') viewerRef?: ElementRef<HTMLElement>;
  @ViewChild('layout') layoutRef?: ElementRef<HTMLElement>;

  logFile: LogFile | null = null;
  groups: SourceGroup[] = [];
  bundle: Source[] = [];
  bundleSelected = new Set<string>(['infos', 'plugin-health', 'plugin-stat', 'coordinator', 'settings', 'errors']);
  bundling = false;

  viewed: Source | null = null;
  json: any = null;
  readAt: Date | null = null;
  loading = false;

  // Viewer width in px, set by dragging the line on its left; null = the default share of the page
  viewerWidth: number | null = readWidth();
  private dragFrom: { x: number; width: number } | null = null;

  private sources!: Record<string, Source>;

  constructor(
    private apiService: ApiService,
    private clipboard: Clipboard,
    private headerService: HeaderService,
    private fileSaverService: FileSaverService,
    private toastr: ToastService,
    private translate: TranslateService
  ) {}

  ngOnInit() {
    const api = this.apiService;
    const source = (key: string, route: string, load: () => Observable<any>): Source => ({ key, route, load });
    const list = [
      source('infos', '/plugin', () => api.getPlugin()),
      source('plugin-health', '/plugin-health', () => api.getPluginhealth()),
      source('plugin-stat', '/plugin-stat', () => api.getPluginStats()),
      source('settings', '/setting', () => api.getSettings()),
      source('domoticz-env', '/domoticz-env', () => api.getDomoticzEnv()),
      source('zdevice-raw', '/zdevice-raw', () => api.getRawZDevices()),
      source('zdevice-name', '/zdevice-name', () => api.getZDeviceName()),
      source('ieee2nwk-raw', '/ieee2nwk-raw', () => api.getIeee2nwkRaw()),
      source('zgp-device-raw', '/zgp-device-raw', () => api.getRawZgpDevices()),
      source('battery-state', '/battery-state', () => api.getBatteryState()),
      source('non-optimized', '/non-optmize-device-configuration', () => this.nonOptimized()),
      source('zgroups', '/zgroup', () => api.getZGroups()),
      source('zgroup-list-available-device', '/zgroup-list-available-device', () => api.getZGroupDevicesAvalaible()),
      source('coordinator', '/coordinator', () => api.getCoordinator()),
      source('ota-firmware-available', '/ota-firmware-available', () => api.getOtaFirmwareAvailable()),
      source('zlinky', '/zlinky', () => api.getZlinky()),
      source('gamma-troniques-ticmeter', '/gamma-troniques-ticmeter', () => api.getGammaTroniqueTicmeter()),
      source('chameleon-ticmeter', '/chameleon-ticmeter', () => api.getChameleonTicmeter()),
      source('help', '/help', () => api.getHelp()),
      // Bundle only: reading it marks the errors as read, as the Errors tab does
      source('errors', '/log-error-history', () => api.getLogErrorHistory())
    ];
    this.sources = Object.fromEntries(list.map(item => [item.key, item]));
    const pick = (...keys: string[]) => keys.map(key => this.sources[key]);
    this.groups = [
      { key: 'plugin', sources: pick('infos', 'plugin-health', 'plugin-stat', 'settings', 'domoticz-env') },
      {
        key: 'devices',
        sources: pick('zdevice-raw', 'zdevice-name', 'zgp-device-raw', 'ieee2nwk-raw', 'battery-state', 'non-optimized')
      },
      { key: 'groups', sources: pick('zgroups', 'zgroup-list-available-device') },
      { key: 'coordinator', sources: pick('coordinator', 'ota-firmware-available') },
      { key: 'manufacturer', sources: pick('zlinky', 'gamma-troniques-ticmeter', 'chameleon-ticmeter') },
      { key: 'reference', sources: pick('help') }
    ];
    this.bundle = pick(
      'infos',
      'plugin-health',
      'plugin-stat',
      'coordinator',
      'settings',
      'errors',
      'zdevice-raw',
      'zdevice-name',
      'zgp-device-raw',
      'zgroups',
      'battery-state'
    );
    this.apiService.getLog().subscribe(logFile => (this.logFile = logFile?.URL ? logFile : null));
    // No Green Power device data to look at on a coordinator that cannot pair them (ZiGate); the bundle keeps it
    this.apiService.getPlugin().subscribe(plugin => {
      if (!greenPowerSupported(plugin)) {
        this.groups.forEach(group => (group.sources = group.sources.filter(item => item.key !== 'zgp-device-raw')));
      }
    });
  }

  view(source: Source) {
    this.viewed = source;
    this.json = null;
    this.loading = true;
    // On a phone the viewer comes after the whole list: bring it into sight
    setTimeout(() => {
      const viewer = this.viewerRef?.nativeElement;
      if (viewer && viewer.getBoundingClientRect().top > window.innerHeight) {
        viewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    source
      .load()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe(json => {
        this.json = JSON.parse(JSON.stringify(json ?? null), transformToTimestamp);
        this.readAt = new Date();
      });
  }

  refresh() {
    if (this.viewed) {
      this.view(this.viewed);
    }
  }

  close() {
    this.viewed = null;
    this.json = null;
  }

  download(source: Source) {
    source.load().subscribe(json => this.save(`z4d-${source.key}.json`, redact(json)));
  }

  copy() {
    // CDK, not navigator.clipboard: browsers offer the latter over HTTPS or localhost only
    if (this.clipboard.copy(JSON.stringify(redact(this.json), null, 2))) {
      this.toastr.success(this.translate.instant('tools.data.copied'));
    } else {
      this.toastr.error(this.translate.instant('tools.copy.failed'));
    }
  }

  toggleBundle(key: string) {
    if (this.bundleSelected.has(key)) {
      this.bundleSelected.delete(key);
    } else {
      this.bundleSelected.add(key);
    }
  }

  downloadBundle() {
    const chosen = this.bundle.filter(source => this.bundleSelected.has(source.key));
    if (!chosen.length) {
      return;
    }
    this.bundling = true;
    forkJoin(chosen.map(source => source.load().pipe(catchError(() => of({ error: 'not available' })))))
      .pipe(finalize(() => (this.bundling = false)))
      .subscribe(answers => {
        const doc: Record<string, any> = { exported: new Date().toISOString(), sources: {} };
        chosen.forEach((source, i) => (doc.sources[source.route] = redact(answers[i])));
        if (this.bundleSelected.has('errors')) {
          this.headerService.setError(false);
        }
        this.save(`z4d-support-${this.stamp()}.json`, doc);
      });
  }

  // A group of two sources fits beside another one: Groups and Coordinator share a line
  groupBasis(group: SourceGroup): number {
    return Math.min(group.sources.length, 3) * 15;
  }

  startResize(event: PointerEvent) {
    const viewer = this.viewerRef?.nativeElement;
    if (!viewer || event.button !== 0) {
      return;
    }
    (event.target as HTMLElement).setPointerCapture(event.pointerId);
    this.dragFrom = { x: event.clientX, width: viewer.getBoundingClientRect().width };
    event.preventDefault();
  }

  resize(event: PointerEvent) {
    if (this.dragFrom) {
      // The line is on the viewer's left: dragging it left widens the viewer
      this.setWidth(this.dragFrom.width - (event.clientX - this.dragFrom.x));
    }
  }

  endResize(event: PointerEvent) {
    if (this.dragFrom) {
      (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
      this.dragFrom = null;
      saveWidth(this.viewerWidth);
    }
  }

  resizeByKey(event: KeyboardEvent) {
    const step = event.key === 'ArrowLeft' ? 32 : event.key === 'ArrowRight' ? -32 : 0;
    const viewer = this.viewerRef?.nativeElement;
    if (step && viewer) {
      event.preventDefault();
      this.setWidth(viewer.getBoundingClientRect().width + step);
      saveWidth(this.viewerWidth);
    }
  }

  resetWidth() {
    this.viewerWidth = null;
    saveWidth(null);
  }

  private setWidth(width: number) {
    const total = this.layoutRef?.nativeElement.getBoundingClientRect().width ?? window.innerWidth;
    this.viewerWidth = Math.round(Math.max(VIEWER_MIN, Math.min(width, total - LIST_MIN)));
  }

  downloadLog() {
    const logFile = this.logFile;
    if (!logFile) {
      return;
    }
    this.apiService.downloadLog(logFile.URL).subscribe(file => this.fileSaverService.save(file.body, logFile.Filename));
  }

  // What the former "Non-optimized devices" button gathered: the configuration of every device not certified
  private nonOptimized(): Observable<any[]> {
    return this.apiService.getZDeviceName().pipe(
      map(devices => (devices ?? []).filter(device => !device.CertifiedDevice)),
      switchMap(devices =>
        devices.length ? forkJoin(devices.map(device => this.apiService.getNonOptimizedDevice(device._NwkId))) : of([])
      )
    );
  }

  private save(fileName: string, doc: any) {
    const blob = new Blob([JSON.stringify(doc, null, 2)], { type: this.fileSaverService.genType(fileName) });
    this.fileSaverService.save(blob, fileName);
  }

  private stamp(): string {
    const d = new Date();
    const two = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}-${two(d.getHours())}${two(d.getMinutes())}`;
  }
}

// Pixels: the viewer stays readable, and the list keeps one column of sources
const VIEWER_MIN = 280;
const LIST_MIN = 320;
const WIDTH_KEY = 'z4d.tools.viewerWidth';

function readWidth(): number | null {
  try {
    const width = parseInt(localStorage.getItem(WIDTH_KEY) ?? '', 10);
    return width > 0 ? width : null;
  } catch {
    return null;
  }
}

function saveWidth(width: number | null) {
  try {
    if (width) {
      localStorage.setItem(WIDTH_KEY, String(width));
    } else {
      localStorage.removeItem(WIDTH_KEY);
    }
  } catch {
    // Private window or blocked storage: the width lasts until the page is left
  }
}

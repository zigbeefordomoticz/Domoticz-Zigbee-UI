import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ApiService } from '@app/services/api.service';
import { TopologyScanSummary } from '@app/shared/models/topology-scan';
import { countDevices, isDisabled } from '@app/shared/utils/device-state';
import { coordinatorChannel } from '@app/shared/utils/plugin-identity';
import { coordinatorTone, devicesTone, Tone } from '@app/shared/utils/status-tone';

/**
 * Key figures and tabs on top of the Network page, as on Admin.
 *
 * The figures are read once when the page opens; the Interference tab asks for
 * its figure again when it adds or deletes a report. The footer keeps watching a
 * running topology scan; the Topology scan figure only says whether one was
 * running when the page opened.
 */
@Component({
  selector: 'app-network-tabs',
  templateUrl: './network-tabs.component.html',
  styleUrls: ['../../shared/page-tabs.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class NetworkTabsComponent implements OnInit {
  @Input({ required: true }) active!: string;

  channel: number | null = null;
  routers: number | null = null;
  endDevices: number | null = null;
  coordinatorTone: Tone = 'secondary';
  devicesTone: Tone = 'secondary';
  lastScan: TopologyScanSummary | null = null;
  scansRead = false;
  scanRunning = false;
  lastInterference: number | null = null;
  interferenceReports = 0;
  interferenceRead = false;

  readonly tabs = [
    { view: 'mesh', label: 'network.mesh' },
    { view: 'topology', label: 'network.topo' },
    { view: 'interference', label: 'network.energy' }
  ];

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.apiService.getCoordinator().subscribe(coordinator => (this.channel = coordinatorChannel(coordinator)));

    // Counted as on the Dashboard: disabled devices left out
    this.apiService.getZDevices().subscribe(devices => {
      const enabled = (devices || []).filter(device => !isDisabled(device));
      this.devicesTone = devicesTone(countDevices(enabled));
      this.routers = enabled.filter(device => device.LogicalType === 'Router').length;
      this.endDevices = enabled.length - this.routers;
    });

    this.apiService.getTopologyScans().subscribe(scans => {
      this.lastScan = (scans || []).reduce<TopologyScanSummary | null>(
        (last, scan) => (!last || scan.timestamp > last.timestamp ? scan : last),
        null
      );
      this.scansRead = true;
    });

    this.apiService.getPluginhealth().subscribe(health => {
      this.scanRunning = !!health?.Topology;
      this.coordinatorTone = coordinatorTone(health);
    });

    this.refreshInterference();
  }

  /** Read the interference figure again, after the Interference tab added or deleted a report. */
  refreshInterference(): void {
    // `/nwk-stat` lists the stored reports by their timestamp, in seconds
    this.apiService.getNwkStats().subscribe(timestamps => {
      const times = (timestamps || []).map(Number).filter(time => !isNaN(time));
      this.interferenceReports = times.length;
      this.lastInterference = times.length ? Math.max(...times) : null;
      this.interferenceRead = true;
    });
  }

  // IEEE 802.15.4, 2.4 GHz: channel 11 is 2405 MHz, then 5 MHz apart
  get megahertz(): number | null {
    return this.channel === null ? null : 2405 + 5 * (this.channel - 11);
  }
}

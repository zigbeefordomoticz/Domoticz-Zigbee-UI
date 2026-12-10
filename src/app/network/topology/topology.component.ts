import { ChangeDetectorRef, Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ApiService } from '@app/services/api.service';
import { Observable, map } from 'rxjs';

/** One saved topology report: the plugin's own key, sent back as is, and its time in seconds. */
export interface TopologyReport {
  key: string;
  seconds: number;
}

/**
 * The plugin's report keys, newest first. The key is kept verbatim: zigpy keys its report file
 * with a float string the plugin matches exactly, so it must not go through a number and back.
 */
export function newestFirst(keys: Array<number | string>): TopologyReport[] {
  return keys.map(key => ({ key: String(key), seconds: Number(key) })).sort((a, b) => b.seconds - a.seconds);
}

@Component({
  selector: 'app-topology',
  templateUrl: './topology.component.html',
  styleUrls: ['./topology.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class TopologyComponent implements OnInit {
  timeStamp?: string;
  topologies$!: Observable<TopologyReport[]>;

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.topologies$ = this.reports();
  }

  private reports(): Observable<TopologyReport[]> {
    return this.apiService.getTopologie().pipe(map(newestFirst));
  }

  topologyByDate(timeStamp: string) {
    this.timeStamp = timeStamp;
  }

  deleteTopologyByDate(timeStamp: string) {
    this.apiService.deleteTopologieByTimeStamp(timeStamp).subscribe(() => {
      this.topologies$ = this.reports();
      this.cdr.detectChanges();
    });
  }
}

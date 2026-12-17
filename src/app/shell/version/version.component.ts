import { Component, ElementRef, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { HeaderService } from '@app/services/header-service';
import { pluginLabel, pluginUpdateAvailable } from '@app/shared/utils/plugin-identity';
import { EMPTY, forkJoin, Observable, Subscription, timer } from 'rxjs';
import { catchError, exhaustMap, map, switchMap } from 'rxjs/operators';
import { ApiService } from '../../services/api.service';
import { VersionService } from '../../services/version-service';
import { UnsubscribeOnDestroyAdapter } from '../../shared/adapter/unsubscribe-adapter';

/**
 * How often the footer re-reads `/plugin-health` while a topology scan is
 * running.
 *
 * With auto-refresh off the footer refreshes only every STATUS_REFRESH (30 s,
 * HeaderService.statusTick$), slow for a scan indicator that should clear soon
 * after the scan ends. The timer exists only while a scan does.
 */
const TOPOLOGY_REFRESH = 15000;

/**
 * The height of the status bar, set on the root element for the page to keep
 * that much room under its content.
 *
 * The bar is fixed to the bottom of the window, so it takes no room in the page
 * and covers whatever ends up behind it. Its height is not a constant: the
 * items wrap onto a second line when the window is narrow or the labels long.
 */
const STATUS_BAR_HEIGHT = '--z4d-status-bar-height';

@Component({
  selector: 'app-version',
  templateUrl: './version.component.html',
  styleUrls: ['./version.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class VersionComponent extends UnsubscribeOnDestroyAdapter implements OnInit, OnDestroy {
  fork$!: Observable<any>;
  poll = false;
  fork: any;

  readonly pluginLabel = pluginLabel;
  readonly pluginUpdateAvailable = pluginUpdateAvailable;

  private topologyPoll?: Subscription;
  private statusBarSize?: ResizeObserver;

  /** The bar only exists once the plugin has answered, and follows its height from then on. */
  @ViewChild('statusBar')
  set statusBar(bar: ElementRef<HTMLElement> | undefined) {
    this.statusBarSize?.disconnect();
    this.statusBarSize = undefined;
    if (!bar) {
      document.documentElement.style.removeProperty(STATUS_BAR_HEIGHT);
      return;
    }
    this.statusBarSize = new ResizeObserver(() =>
      document.documentElement.style.setProperty(
        STATUS_BAR_HEIGHT,
        `${Math.ceil(bar.nativeElement.getBoundingClientRect().height)}px`
      )
    );
    this.statusBarSize.observe(bar.nativeElement);
  }

  constructor(
    private apiService: ApiService,
    private versionService: VersionService,
    private headerService: HeaderService
  ) {
    super();
  }

  ngOnInit(): void {
    this.fork$ = forkJoin([
      this.apiService.getPluginhealth(),
      this.apiService.getPluginStats(),
      this.apiService.getPlugin()
    ]).pipe(
      map(([pluginHealth, pluginStats, plugin]) => {
        this.headerService.setError(pluginStats.Error);
        this.fork = { pluginHealth, pluginStats, plugin };
        this.watchTopologyScan(!!pluginHealth?.Topology);
        if (plugin) {
          sessionStorage.setItem('plugin', JSON.stringify(plugin));
        }
      })
    );

    this.subs.sink = this.headerService.polling.subscribe(poll => (this.poll = poll));

    // Keep the status bar, and the error indicator with it, up to date whether
    // auto-refresh is on or not (UI #441). A failed call is already reported by
    // ApiService; it must not end the polling. exhaustMap skips a tick while the
    // previous one is still waiting for a slow plugin.
    this.subs.sink = this.headerService.statusTick$
      .pipe(exhaustMap(() => this.fork$.pipe(catchError(() => EMPTY))))
      .subscribe();

    this.subs.sink = this.versionService.reload.subscribe(() => {
      this.fork$.subscribe();
    });
  }

  override ngOnDestroy(): void {
    this.statusBarSize?.disconnect();
    document.documentElement.style.removeProperty(STATUS_BAR_HEIGHT);
    super.ngOnDestroy();
  }

  /**
   * Keep the footer honest for the length of a scan.
   *
   * A scan runs for minutes, so an indicator that cannot clear itself is worse
   * than none. This starts when one is reported and stops as soon as it is
   * not, and stands aside when auto-refresh is already doing the same work.
   */
  private watchTopologyScan(scanning: boolean): void {
    if (!scanning || this.poll) {
      this.topologyPoll?.unsubscribe();
      this.topologyPoll = undefined;
      return;
    }
    if (this.topologyPoll && !this.topologyPoll.closed) {
      return;
    }
    this.topologyPoll = timer(TOPOLOGY_REFRESH, TOPOLOGY_REFRESH)
      .pipe(switchMap(() => this.fork$))
      .subscribe();
    this.subs.add(this.topologyPoll);
  }
}

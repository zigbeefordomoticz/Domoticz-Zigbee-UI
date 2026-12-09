import { Component, HostListener, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { I18nService, Logger, ThemeService, untilDestroyed } from '@app/core';
import { Plugin } from '@app/shared/models/plugin';
import { environment } from '@env/environment';
import { TranslateService } from '@ngx-translate/core';
import { merge, Subscription, forkJoin } from 'rxjs';
import { filter, map, mergeMap } from 'rxjs/operators';
import { ApiService } from './services/api.service';
import { HeaderService } from './services/header-service';
import { UnsubscribeOnDestroyAdapter } from './shared/adapter/unsubscribe-adapter';
import { HotkeysService } from '@ngneat/hotkeys';

const log = new Logger('App');

const WIKI_LINK_SELECTOR = 'a[href^="https://zigbeefordomoticz.github.io/wiki"]';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class AppComponent extends UnsubscribeOnDestroyAdapter implements OnInit, OnDestroy {
  keysBoundActive = environment.keysBoundActive;
  activateRefresh = false;

  //keep refs to subscriptions to be able to unsubscribe later
  private statusChangeSubscription!: Subscription;
  private hasRememberedConsent!: Subscription;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private titleService: Title,
    private translateService: TranslateService,
    private apiService: ApiService,
    private i18nService: I18nService,
    private headerService: HeaderService,
    private hotkeys: HotkeysService,
    // Injected so the theme follows the system from start-up, before any screen uses it.
    private themeService: ThemeService
  ) {
    super();
  }

  ngOnInit() {
    // Setup logger
    if (environment.production) {
      Logger.enableProductionMode();
    }

    log.debug('init');

    // Setup translations
    this.i18nService.init(environment.defaultLanguage, environment.supportedLanguages);

    this.subs.sink = forkJoin([
      this.apiService.getCasiaDevices(),
      this.apiService.getZlinky(),
      this.apiService.getGammaTroniqueTicmeter(),
      this.apiService.getChameleonTicmeter()
    ]).subscribe(([devices, zlinky, gamma, chameleon]) => {
      if (devices.length > 0) {
        this.headerService.setShowManufacturerCasaia(true);
      }
      if (zlinky && zlinky.length > 0) {
        this.headerService.setShowManufacturerZlinky(true);
      }
      if (gamma && gamma.length > 0) {
        this.headerService.setShowManufacturerGamma(true);
      }
      if (chameleon && chameleon.length > 0) {
        this.headerService.setShowManufacturerChameleon(true);
      }
    });

    this.apiService.getPlugin().subscribe(plugin => {
      sessionStorage.setItem('plugin', JSON.stringify(plugin));
      this.titleService.setTitle(plugin?.Name.concat(' - ').concat(this.translateService.instant('dashboard')));
      this.setTitle();
    });

    this.keysBoundActive.forEach(key => {
      this.subs.add(
        this.hotkeys.addSequenceShortcut({ keys: key }).subscribe(() => {
          this.activateRefresh = !this.activateRefresh;
          this.headerService.setPolling(this.activateRefresh);
        })
      );
    });
  }

  /**
   * Tag links to the wiki with a Matomo campaign, so the wiki analytics can
   * tell visits coming from the WebUI apart, and from which screen.
   * Rewrites the href just before the browser follows it, so it also covers
   * links rendered from translations through [innerHTML].
   * mousedown: left, middle and right click (open in a new tab).
   * click: keyboard activation.
   */
  @HostListener('document:mousedown', ['$event'])
  @HostListener('document:click', ['$event'])
  tagWikiLink(event: Event) {
    const target = event.target as Element | null;
    const anchor = target?.closest?.(WIKI_LINK_SELECTOR) as HTMLAnchorElement | null;
    if (!anchor) {
      return;
    }
    const url = new URL(anchor.href);
    if (url.searchParams.has('mtm_campaign')) {
      return;
    }
    url.searchParams.set('mtm_campaign', 'webui');
    url.searchParams.set('mtm_kwd', this.router.url.split(/[?#]/)[0] || '/');
    anchor.href = url.toString();
  }

  private setTitle() {
    const onNavigationEnd = this.router.events.pipe(filter(event => event instanceof NavigationEnd));

    // Change page title on navigation or language change, based on route data
    merge(this.translateService.onLangChange, onNavigationEnd)
      .pipe(
        map(() => {
          let route = this.activatedRoute;
          while (route.firstChild) {
            route = route.firstChild;
          }
          return route;
        }),
        filter(route => route.outlet === 'primary'),
        mergeMap(route => route.data),
        untilDestroyed(this)
      )
      .subscribe(event => {
        const title = event['title'];
        if (title) {
          const plugin: Plugin = JSON.parse(sessionStorage.getItem('plugin'));
          this.titleService.setTitle(plugin?.Name.concat(' - ').concat(this.translateService.instant(title)));
        }
      });
  }

  ngOnDestroy() {
    this.i18nService.destroy();
    this.statusChangeSubscription.unsubscribe();
    this.hasRememberedConsent.unsubscribe();
  }
}

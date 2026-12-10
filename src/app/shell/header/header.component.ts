import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { I18nService, Language, THEME_PREFERENCES, ThemePreference, ThemeService } from '@app/core';
import { HeaderService, STATUS_REFRESH } from '@app/services/header-service';
import { Plugin } from '@app/shared/models/plugin';
import { storedPlugin } from '@app/shared/utils/plugin-identity';
import { Settings } from '@app/shared/models/setting';
import { TranslateService } from '@ngx-translate/core';
import { ToastService } from '@app/core/toast.service';
import { EMPTY, Observable } from 'rxjs';
import { catchError, exhaustMap, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { ApiService } from '../../services/api.service';
import { UnsubscribeOnDestroyAdapter } from '../../shared/adapter/unsubscribe-adapter';
import { Setting } from '../../shared/models/setting';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class HeaderComponent extends UnsubscribeOnDestroyAdapter implements OnInit {
  menuHidden = true;
  permitToJoin: any;
  permitChecked = false;
  restart = false;
  showManufacturerCasaia = false;
  showManufacturerZlinky = false;
  showManufacturerGamma = false;
  showManufacturerChameleon = false;
  logError = false;
  settings?: Array<Settings>;
  settingsToSave: Array<Setting> = [];
  plugin: Plugin | null = null;
  poll = false;
  readonly themePreferences = THEME_PREFERENCES;
  /** Seconds between two refreshes, for the auto-refresh toggle's title. */
  readonly fastRefreshSeconds = environment.refresh / 1000;
  readonly statusRefreshSeconds = STATUS_REFRESH / 1000;

  constructor(
    private headerService: HeaderService,
    private toastr: ToastService,
    private i18nService: I18nService,
    private apiService: ApiService,
    private translate: TranslateService,
    private router: Router,
    readonly themeService: ThemeService
  ) {
    super();
  }

  themeIcon(preference: ThemePreference): string {
    return { system: 'fa-circle-half-stroke', light: 'fa-sun', dark: 'fa-moon' }[preference];
  }

  /** Management opens Devices; it stays marked on both of its tabs, Devices and Groups & Scenes. */
  get managementActive(): boolean {
    const path = this.router.url.split(/[?#]/)[0];
    return ['/device', '/group'].some(page => path === page || path.startsWith(page + '/'));
  }

  ngOnInit() {
    setTimeout(() => {
      this.plugin = storedPlugin();
    }, 500);

    this.subs.add(
      this.headerService.restart.subscribe(restart => {
        this.restart = restart;
      })
    );

    this.subs.add(
      this.headerService.showManufacturerCasaia.subscribe(showManufacturer => {
        this.showManufacturerCasaia = showManufacturer;
      })
    );

    this.subs.add(
      this.headerService.showManufacturerZlinky.subscribe(showManufacturer => {
        this.showManufacturerZlinky = showManufacturer;
      })
    );

    this.subs.add(
      this.headerService.showManufacturerGamma.subscribe(showManufacturer => {
        this.showManufacturerGamma = showManufacturer;
      })
    );

    this.subs.add(
      this.headerService.showManufacturerChameleon.subscribe(showManufacturer => {
        this.showManufacturerChameleon = showManufacturer;
      })
    );

    this.subs.add(this.headerService.logError.subscribe(logError => (this.logError = logError)));

    this.subs.add(this.headerService.polling.subscribe(poll => (this.poll = poll)));

    // Permit-to-join is read at start, then with the status bar: every
    // environment.refresh with auto-refresh on, every STATUS_REFRESH with it
    // off, not while the tab is hidden (UI #441).
    this.getPermitToJoin().subscribe();
    this.subs.add(
      this.headerService.statusTick$
        .pipe(exhaustMap(() => this.getPermitToJoin().pipe(catchError(() => EMPTY))))
        .subscribe()
    );

    this.apiService.getSettings().subscribe(res => {
      this.settings = res;
      this.settings.forEach(setting => {
        this.settingsToSave = this.settingsToSave.concat(setting.ListOfSettings);
      });
    });
  }

  permit(event: any) {
    if (event.currentTarget.checked) {
      this.permitToJoin.PermitToJoin = 240;
    } else {
      this.permitToJoin.PermitToJoin = 0;
    }
    this.startStopPermitToJoin(this.permitToJoin);
  }

  private startStopPermitToJoin(permitToJoin: any) {
    this.apiService.putPermitToJoin(permitToJoin).subscribe(() => {
      if (permitToJoin.PermitToJoin === 240) {
        permitToJoin.PermitToJoin = 0;
        setTimeout(() => this.startStopPermitToJoin(permitToJoin), 240000);
        this.toastr.success(this.translate.instant('admin.permittojoin.on.notify'));
      } else {
        this.getPermitToJoin().subscribe();
        this.toastr.success(this.translate.instant('admin.permittojoin.off.notify'));
      }
    });
  }

  toggleAutoRefresh() {
    this.headerService.togglePolling();
  }

  toggleMenu() {
    this.menuHidden = !this.menuHidden;
  }

  setLanguage(language: Language) {
    this.i18nService.language = language.code;
    this.updateSettings(language.code);
  }

  get currentLanguage(): string {
    return this.i18nService.language;
  }

  get currentFlag(): string {
    return this.languages.find(language => language.code === this.currentLanguage)?.flag ?? '';
  }

  get languages(): Language[] {
    return this.i18nService.supportedLanguages;
  }

  updateSettings(language: string) {
    const settingsToSend: any = {};
    this.settingsToSave.forEach(setting => {
      const name = setting.Name;
      let value = setting.current_value;
      if (name === 'Lang') {
        value = language;
      }
      settingsToSend[name] = { current: value };
    });
    this.apiService.putSettings(settingsToSend).subscribe();
  }

  private getPermitToJoin(): Observable<any> {
    return this.apiService.getPermitToJoin().pipe(
      map(result => {
        this.permitToJoin = result;
        this.permitChecked = result.PermitToJoin !== 0;
      })
    );
  }
}

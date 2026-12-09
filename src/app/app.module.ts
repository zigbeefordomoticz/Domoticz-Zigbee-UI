import { ClipboardModule } from '@angular/cdk/clipboard';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CoreModule, configureHighchartsExporting } from '@app/core';
import { SharedModule } from '@app/shared';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { provideTranslateService } from '@ngx-translate/core';
import Lara from '@openng/optimus-ui-themes/lara';
import { provideOptimus } from '@openng/optimus-ui/config';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardModule } from './dashboard/dashboard.module';
import { ShellModule } from './shell/shell.module';

// Highcharts' "Download ..." menu items stop working the moment they have to
// reach export.highcharts.com from this http origin. See the file for why.
configureHighchartsExporting();

@NgModule({
  declarations: [AppComponent],
  bootstrap: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ClipboardModule,
    NgbModule,
    CoreModule,
    SharedModule,
    ShellModule,
    DashboardModule,
    AppRoutingModule
  ],
  providers: [
    // ngx-translate 16+ replaced TranslateModule.forRoot() with this provider.
    provideTranslateService(),
    // Deliberately no provideHttpClient() here. CoreModule provides it, ahead
    // of its HttpClient -> HttpService override; calling it again in this
    // module would be flattened afterwards and silently win, dropping the API
    // prefix interceptor. See the comment in core.module.ts.
    // Optimus UI is the MIT-licensed community fork of PrimeNG 21 (PrimeNG 22
    // is no longer MIT, UI #420): same components and `p-*` selectors, same
    // styled-mode theming. Its 1.x line follows Angular 21, 2.x Angular 22.
    // Lara is the same family as the earlier lara-light-blue theme.
    // cssLayer keeps the `@layer bootstrap, optimus` ordering main.scss
    // declares, so Bootstrap cannot override the components.
    provideOptimus({
      ripple: true,
      theme: {
        preset: Lara,
        options: {
          // Styled mode defaults darkModeSelector to 'system', which
          // emits every dark token under @media (prefers-color-scheme: dark).
          // The page's theme is not always the system's: the user can force
          // light or dark (core/theme.service.ts), and that choice is
          // Bootstrap's `data-bs-theme` on <html>. Keying the dark tokens
          // on the same attribute keeps the tables, inputs and slider in the
          // theme of the rest of the page.
          darkModeSelector: '[data-bs-theme="dark"]',
          cssLayer: { name: 'optimus', order: 'bootstrap, optimus' }
        }
      }
    })
  ]
})
export class AppModule {}

import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedModule } from '@app/shared';
import { ChartModule, registerHighchartsModules } from '@app/shared/chart';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import * as more from 'highcharts/highcharts-more.src';
import * as exporting from 'highcharts/modules/exporting.src';
import * as offlineExporting from 'highcharts/modules/offline-exporting.src';
import { DeviceDetailsModule } from '@app/device/device-details/device-details.module';
import { DashboardSummaryComponent } from './dashboard-summary/dashboard-summary.component';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { PluginStatsComponent } from './plugin-stats/plugin-stats.component';

@NgModule({
  imports: [
    BrowserAnimationsModule,
    DashboardRoutingModule,
    CommonModule,
    ReactiveFormsModule,
    TranslatePipe,
    TranslateDirective,
    ChartModule,
    SharedModule,
    DeviceDetailsModule
  ],
  declarations: [DashboardComponent, DashboardSummaryComponent, PluginStatsComponent]
})
export class DashboardModule {
  constructor() {
    registerHighchartsModules(more, exporting, offlineExporting);
  }
}

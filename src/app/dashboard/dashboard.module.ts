import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedModule } from '@app/shared';
import { ChartModule } from '@app/shared/chart';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import './highcharts-modules';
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
export class DashboardModule {}

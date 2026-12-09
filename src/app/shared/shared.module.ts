import { CommonModule, DatePipe } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { TranslateModule } from '@ngx-translate/core';
import { NgxSpinnerModule } from 'ngx-spinner';
import { CustomIconComponent } from './components/custom-icon.component';
import { ManagementTabsComponent } from './components/management-tabs.component';
import { WifiOverlapComponent } from './components/wifi-overlap.component';
import { nl2brPipe } from './utils/nl2br.pipe';
import { HealthLabelPipe } from './utils/health-label.pipe';
import { TableModule } from '@openng/optimus-ui/table';
import { ButtonModule } from '@openng/optimus-ui/button';
import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { DialogModule } from '@openng/optimus-ui/dialog';
import { SliderModule } from '@openng/optimus-ui/slider';

@NgModule({
  imports: [CommonModule, FormsModule, NgSelectModule, TranslateModule, RouterModule],
  declarations: [nl2brPipe, HealthLabelPipe, CustomIconComponent, ManagementTabsComponent, WifiOverlapComponent],
  providers: [DatePipe],
  exports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    NgbModule,
    NgSelectModule,
    TranslateModule,
    TableModule,
    DialogModule,
    SliderModule,
    InputTextModule,
    ButtonModule,
    DatePipe,
    CustomIconComponent,
    ManagementTabsComponent,
    WifiOverlapComponent,
    NgxSpinnerModule,
    nl2brPipe,
    HealthLabelPipe
  ]
})
export class SharedModule {}

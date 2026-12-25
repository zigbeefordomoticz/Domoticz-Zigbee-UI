import { ZlinkyComponent } from './zlinky/zlinky.component';
import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared';
import { ManufacturerRoutingModule } from './manufacturer-routing.module';
import { CasaiaComponent } from './casaia/casaia.component';
import { CasaiaIrComponent } from './casaia/casaia-ir/casaia-ir.component';
import { GammaComponent } from './gamma/gamma.component';
import { ChameleonComponent } from './chameleontechnology/chameleon.component';
import { TicMeterComponent } from './tic-meter/tic-meter.component';

@NgModule({
  imports: [ManufacturerRoutingModule, SharedModule],
  declarations: [
    CasaiaComponent,
    CasaiaIrComponent,
    ZlinkyComponent,
    GammaComponent,
    ChameleonComponent,
    TicMeterComponent
  ]
})
export class ManufacturerModule {}

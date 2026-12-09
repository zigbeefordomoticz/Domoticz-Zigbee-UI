import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared';
import { ChartModule } from '@app/shared/chart';
import './highcharts-modules';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { DetailTopologyComponent } from './detail-topology/detail-topology.component';
import { MeshGraphComponent } from './mesh/mesh-graph/mesh-graph.component';
import { MeshComponent } from './mesh/mesh.component';
import { NetworkInterferenceComponent } from './network-interference/network-interference.component';
import { NetworkTabsComponent } from './network-tabs/network-tabs.component';
import { NetworkComponent } from './network.component';
import { NetworkRoutingModule } from './network-routing.module';
import { ReqTopologyComponent } from './req-topology/req-topology.component';
import { TopologyComponent } from './topology/topology.component';

@NgModule({
  imports: [NetworkRoutingModule, SharedModule, ChartModule, NgScrollbarModule],
  declarations: [
    NetworkComponent,
    NetworkTabsComponent,
    TopologyComponent,
    DetailTopologyComponent,
    MeshComponent,
    MeshGraphComponent,
    ReqTopologyComponent,
    NetworkInterferenceComponent
  ]
})
export class NetworkModule {}

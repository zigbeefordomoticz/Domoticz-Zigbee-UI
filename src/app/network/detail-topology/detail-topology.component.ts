import { Component, Input, OnChanges, OnInit, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from '@app/services/api.service';
import { UnsubscribeOnDestroyAdapter } from '@app/shared/adapter/unsubscribe-adapter';
import { DeviceByName } from '@app/shared/models/device-by-name';
import { Relation } from '@app/shared/models/relation';
import { TranslateService } from '@ngx-translate/core';
import { Chart } from '@app/shared/chart';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-detail-topology',
  templateUrl: './detail-topology.component.html',
  styleUrls: ['./detail-topology.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class DetailTopologyComponent extends UnsubscribeOnDestroyAdapter implements OnInit, OnChanges {
  @Input({ required: true }) timeStamp!: string;
  chart1?: Chart;
  chart2?: Chart;
  form!: FormGroup;
  datas: Relation[] = [];
  devices: DeviceByName[] = [];
  showDetail = false;
  device?: DeviceByName;
  data?: Relation;
  relationsSelected: any[] = [];
  selectedPoint: any;

  constructor(
    private apiService: ApiService,
    private translate: TranslateService,
    private formBuilder: FormBuilder
  ) {
    super();
  }

  ngOnInit() {
    const nodeToFilter = this.formBuilder.control<string | null>(null);
    const detail = this.formBuilder.control(null);
    this.form = this.formBuilder.group({ nodeToFilter, detail });

    this.apiService.getZDeviceName().subscribe(result => {
      this.devices = result;
      const coordinator = {
        IEEE: '',
        MacCapa: [''],
        Model: '',
        Health: '',
        Status: '',
        WidgetList: [''],
        ZDeviceName: 'Zigbee Coordinator',
        _NwkId: ''
      };
      this.devices.unshift(coordinator);
    });

    this.subs.sink = nodeToFilter.valueChanges.subscribe(value => {
      this.createChart2(value ?? undefined);
    });

    this.subs.add(
      detail.valueChanges.subscribe(() => {
        const selected: any[] = [];
        this.selectedPoint = this.chart2?.ref?.hoverPoint;
        if (!this.selectedPoint) {
          return;
        }
        const toSelected = this.selectedPoint.linksFrom.map((point: any) => point.options) as any[];
        toSelected.map(relation => {
          const to = this.devices.find(device => device.ZDeviceName === relation.to || device._NwkId === relation.to);
          selected.push({
            to: relation.to,
            from: relation.from,
            weight: relation.weight,
            Model: to?.Model,
            Status: to?.Status,
            Health: to?.Health,
            Battery: to?.Battery
          });
        });
        const fromSelected = this.selectedPoint.linksTo.map((point: any) => point.options) as any[];

        fromSelected.map(relation => {
          if (!selected.some(to => to.to === relation.from)) {
            const from = this.devices.find(
              device => device.ZDeviceName === relation.from || device._NwkId === relation.from
            );
            selected.push({
              to: relation.from,
              from: relation.from,
              weight: from?.LQI,
              Model: from?.Model,
              Status: from?.Status,
              Health: from?.Health,
              Battery: from?.Battery
            });
          } else {
          }
        });
        this.relationsSelected = selected;
      })
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.timeStamp.currentValue !== changes.timeStamp.previousValue) {
      this.apiService.getTopologieByTimeStamp(this.timeStamp).subscribe(result => {
        this.datas = result;
        this.createChart1();
        this.createChart2();
      });
    }
  }

  createChart1() {
    const series = this.datas.map(element => this.toSeriesRow(element));

    const chart = new Chart({
      chart: {
        type: 'dependencywheel',
        height: '80%'
      },
      title: {
        text: this.translate.instant('network.topo.device.visu.chart.title')
      },
      credits: {
        enabled: false
      },
      series: [
        {
          type: undefined,
          keys: ['to', 'from', 'weight'],
          data: series
        }
      ]
    });
    this.chart1 = chart;
  }

  createChart2(nodeToFilter?: string) {
    let datas = this.datas.map(element => this.toSeriesRow(element));

    if (nodeToFilter) {
      datas = datas.filter(
        element =>
          element[0].toLowerCase() === nodeToFilter.toLowerCase() ||
          element[1].toLowerCase() === nodeToFilter.toLowerCase()
      );
    }

    const series1: any = [
      {
        nodes: undefined,
        type: undefined,
        keys: ['to', 'from', 'weight'],
        dataLabels: {
          enabled: true,
          linkFormat: ''
        },
        data: datas
      }
    ];

    this.test(series1);

    const chart = new Chart({
      chart: {
        type: 'networkgraph',
        height: '80%'
      },
      title: {
        text: this.translate.instant('network.topo.device.visu.network.chart.title')
      },
      credits: {
        enabled: false
      },
      plotOptions: {
        networkgraph: {
          keys: ['to', 'from', 'weight'],
          layoutAlgorithm: {
            enableSimulation: true,
            integration: 'verlet'
          }
        },
        series: {
          point: {
            events: {
              click: function () {
                const el = document.getElementById('detail') as HTMLInputElement;
                el.dispatchEvent(new Event('input', { bubbles: true }));
              }
            }
          }
        }
      },
      series: series1
    });
    this.chart2 = chart;
  }

  /**
   * One [to, from, weight] row for the Highcharts series.
   *
   * This used to be Object.values(element) with index 1 spliced out, which
   * only worked because the plugin sends the report through
   * json.dumps(sort_keys=True) and 'DeviceType' happens to sort second. Any
   * field added to the payload (issue #167 wants _relationship and Route)
   * would have silently shifted the columns, so read the fields by name.
   */
  private toSeriesRow(element: Relation): [string, string, number] {
    return [element.Child, element.Father, element._lnkqty];
  }

  test(series: any) {
    const colors = Highcharts.getOptions().colors ?? [];
    let i = 0;
    const nodes: Record<string, any> = {};

    nodes['Zigbee Coordinator'] = {
      id: 'Zigbee Coordinator',
      marker: {
        radius: 20
      }
    };
    const level1 = this.datas.filter(level => level.Child === 'Zigbee Coordinator');
    const nextLevel: string[] = [];
    level1.forEach(level => {
      nodes[level.Father] = {
        id: level.Father,
        marker: {
          radius: 10
        },
        color: colors[i++]
      };
      nextLevel.push(level.Father);
    });

    this.colorNode(nodes, nextLevel);

    series[0].nodes = Object.keys(nodes).map(function (id: any) {
      return nodes[id];
    });
  }

  private colorNode(nodes: any, levels: string[]) {
    levels.forEach(level => {
      const nextLevel: string[] = [];
      const children = this.datas.filter(data => data.Child === level);
      children.forEach(child => {
        if (!nodes[child.Father]) {
          nodes[child.Father] = {
            id: child.Father,
            color: nodes[child.Child].color
          };
          nextLevel.push(child.Father);
        }
      });
      if (nextLevel.length > 0) {
        this.colorNode(nodes, nextLevel);
      }
    });
  }
}

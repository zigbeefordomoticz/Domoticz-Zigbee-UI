import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ApiService } from '@app/services/api.service';
import { TicDevice } from '../tic-meter/tic-meter';
import { gammaToTicDevice } from '../tic-meter/tic-devices';

@Component({
  selector: 'app-manufacturer-gamma',
  templateUrl: './gamma.component.html',
  styleUrls: ['./gamma.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class GammaComponent implements OnInit {
  devices: TicDevice[] | null = null;
  loading = false;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.apiService.getGammaTroniqueTicmeter().subscribe({
      next: gammas => {
        this.devices = (gammas ?? []).map(gammaToTicDevice);
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }
}

import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ApiService } from '@app/services/api.service';
import { TicDevice } from '../tic-meter/tic-meter';
import { chameleonToTicDevice } from '../tic-meter/tic-devices';

@Component({
  selector: 'app-manufacturer-chameleon',
  templateUrl: './chameleon.component.html',
  styleUrls: ['./chameleon.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ChameleonComponent implements OnInit {
  devices: TicDevice[] | null = null;
  loading = false;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.apiService.getChameleonTicmeter().subscribe({
      next: chameleons => {
        this.devices = (chameleons ?? []).map(chameleonToTicDevice);
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }
}

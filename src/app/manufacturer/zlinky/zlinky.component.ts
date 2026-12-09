import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ApiService } from '@app/services/api.service';
import { TicDevice } from '../tic-meter/tic-meter';
import { zlinkyToTicDevice } from '../tic-meter/tic-devices';

@Component({
  selector: 'app-manufacturer-zlinky',
  templateUrl: './zlinky.component.html',
  styleUrls: ['./zlinky.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ZlinkyComponent implements OnInit {
  devices: TicDevice[] | null = null;
  loading = false;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.apiService.getZlinky().subscribe({
      next: zlinkys => {
        this.devices = (zlinkys ?? []).map(zlinkyToTicDevice);
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }
}

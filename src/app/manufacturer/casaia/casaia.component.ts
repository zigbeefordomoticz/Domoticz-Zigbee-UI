import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ApiService } from '@app/services/api.service';
import { TranslateService } from '@ngx-translate/core';
import { ToastService } from '@app/core/toast.service';
import { CasaiaCode } from './casaia-ir/casaia-ir.component';
import { CasaiaRow, casaiaUpdate, isModified, isValidIRCode, toCasaiaRows } from './casaia-rows';

@Component({
  selector: 'app-manufacturer-casaia',
  templateUrl: './casaia.component.html',
  styleUrls: ['./casaia.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class CasaiaComponent implements OnInit {
  rows: CasaiaRow[] = [];
  saving = false;

  readonly isModified = isModified;
  readonly isValidIRCode = isValidIRCode;

  constructor(
    private apiService: ApiService,
    private toastr: ToastService,
    private translate: TranslateService
  ) {}

  ngOnInit() {
    this.getCasaiaDevices();
  }

  get modifiedCount(): number {
    return this.rows.filter(isModified).length;
  }

  get canSave(): boolean {
    return !this.saving && casaiaUpdate(this.rows) !== null;
  }

  discard(): void {
    this.rows.forEach(row => (row.IRCode = row.savedIRCode));
  }

  updateCasaiaDevices(): void {
    const update = casaiaUpdate(this.rows);
    if (!update) {
      return;
    }
    this.saving = true;
    this.apiService.putCasiaIrcode(update).subscribe({
      next: () => {
        this.saving = false;
        this.getCasaiaDevices();
        this.toastr.success(this.translate.instant('api.global.succes.saved.notify'));
      },
      error: () => (this.saving = false)
    });
  }

  // Validate then sends it, as a code typed in the table
  useCode(found: CasaiaCode): void {
    const row = this.rows.find(item => item.IEEE === found.ieee);
    if (row) {
      row.IRCode = found.code;
    }
  }

  codeSaved(found: CasaiaCode): void {
    const row = this.rows.find(item => item.IEEE === found.ieee);
    if (row) {
      row.IRCode = row.savedIRCode = found.code;
    }
  }

  private getCasaiaDevices(): void {
    this.apiService.getCasiaDevices().subscribe(devices => (this.rows = toCasaiaRows(devices)));
  }
}

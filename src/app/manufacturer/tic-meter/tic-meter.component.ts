import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ChangeDetectionStrategy
} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import {
  TicDevice,
  TicGroup,
  TicRow,
  filterTicRows,
  formatTicValue,
  groupTicRows,
  ticValueEntries,
  toTicRows
} from './tic-meter';

const HIDE_EMPTY_KEY = 'z4d.tic.hideEmpty';

/**
 * TIC values of one meter: device picker, summary, and the values grouped by section with a search
 * and a "hide empty / zero" switch. The page fetches the devices and refreshes them on (refresh).
 * The switch is on until the user turns it off; that choice is kept in localStorage.
 */
@Component({
  selector: 'app-tic-meter',
  templateUrl: './tic-meter.component.html',
  styleUrls: ['./tic-meter.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class TicMeterComponent implements OnInit, OnChanges, OnDestroy {
  /** null while the first answer is awaited. */
  @Input() devices: TicDevice[] | null = null;
  /** Translation prefix of the page: 'manufacturer.chameleon', 'manufacturer.zlinky', … */
  @Input() prefix = '';
  @Input() loading = false;
  @Output() refresh = new EventEmitter<void>();

  selected: TicDevice | null = null;
  search = '';
  hideEmpty = localStorage.getItem(HIDE_EMPTY_KEY) !== '0';
  sections: { group: TicGroup; rows: TicRow[] }[] = [];
  shown = 0;
  total = 0;

  private rows: TicRow[] = [];
  private langChange!: Subscription;

  constructor(private translate: TranslateService) {}

  ngOnInit(): void {
    this.langChange = this.translate.onLangChange.subscribe(() => this.buildRows());
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['devices']) {
      // Keep the device across a refresh; pick it when there is only one.
      const devices = this.devices ?? [];
      this.selected =
        devices.find(device => device.nwkid === this.selected?.nwkid) ?? (devices.length === 1 ? devices[0] : null);
      this.buildRows();
    }
  }

  ngOnDestroy(): void {
    this.langChange?.unsubscribe();
  }

  searchDevice = (term: string, device: TicDevice): boolean =>
    `${device.name} ${device.nwkid}`.toLowerCase().includes(term.toLowerCase());

  select(device: TicDevice | null): void {
    this.selected = device;
    this.buildRows();
  }

  setHideEmpty(hide: boolean): void {
    this.hideEmpty = hide;
    localStorage.setItem(HIDE_EMPTY_KEY, hide ? '1' : '0');
    this.applyFilter();
  }

  applyFilter(): void {
    const rows = filterTicRows(this.rows, this.search, this.hideEmpty);
    this.sections = groupTicRows(rows);
    this.shown = rows.length;
    this.total = this.rows.length;
  }

  label(key: string): string {
    return this.translate.instant(key).replace(/\s*:\s*$/, '');
  }

  format(value: unknown, group: TicGroup = 'other'): string {
    return formatTicValue(value, group, this.locale);
  }

  entries(value: unknown): [string, unknown][] | null {
    return ticValueEntries(value);
  }

  private get locale(): string {
    return this.translate.getCurrentLang() || 'en-US';
  }

  private buildRows(): void {
    const prefix = `${this.prefix}.`;
    this.rows = toTicRows(
      this.selected?.parameters ?? [],
      key => {
        const translated = this.translate.instant(prefix + key);
        return translated === prefix + key ? null : translated;
      },
      this.locale
    );
    this.applyFilter();
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild
} from '@angular/core';
import { ApiService } from '@app/services/api.service';
import { UnsubscribeOnDestroyAdapter } from '@app/shared/adapter/unsubscribe-adapter';
import {
  CasaiaIrDevice,
  CasaiaIrEvent,
  CasaiaIrFeed,
  CasaiaPairingAction,
  CasaiaSearchAction
} from '@app/shared/models/casaia-ir';
import { Observable, timer } from 'rxjs';
import { concatMap, filter } from 'rxjs/operators';
import {
  canSearch,
  codeList,
  eventKeys,
  isPairing,
  PairingPhase,
  pairingPhase,
  SearchPhase,
  searchPhase,
  startCode
} from '../casaia-ir';
import { CasaiaRow } from '../casaia-rows';

// Every 2 s while a controller is pairing or searching, every 10 s otherwise
const POLL_PERIOD = 2000;
const IDLE_TICKS = 5;
const LOG_LINES = 200;

export interface CasaiaCode {
  ieee: string;
  code: string;
}

/**
 * Manufacturer → CASA.ia: find the infrared code of the air conditioner.
 *
 * Key pairing: the controller listens to the remote and answers with the codes that match. Search: it
 * sends its codes one after the other until the user stops it and saves. /casaia-ir-feed/<seq> gives
 * the state of each controller and the commands and responses after <seq>, shown as a log.
 */
@Component({
  selector: 'app-casaia-ir',
  templateUrl: './casaia-ir.component.html',
  // The cards and the terminal of the Green Power page
  styleUrls: [
    '../../../admin/admin-provisioning/admin-provisioning.component.scss',
    '../../../admin/admin-green-power/admin-green-power.component.scss',
    './casaia-ir.component.scss'
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class CasaiaIrComponent extends UnsubscribeOnDestroyAdapter implements OnInit {
  @Input({ required: true }) rows: CasaiaRow[] = [];
  // A code found by key pairing, to put in the table
  @Output() readonly useCode = new EventEmitter<CasaiaCode>();
  // A code the controller has saved: the plugin has already taken it
  @Output() readonly saved = new EventEmitter<CasaiaCode>();

  @ViewChild('terminal') terminal?: ElementRef<HTMLElement>;

  readonly searchActions: CasaiaSearchAction[] = ['start', 'stop', 'resume', 'previous', 'next', 'save', 'cancel'];
  readonly eventKeys = eventKeys;

  feed: CasaiaIrFeed | null = null;
  // Oldest first, as a terminal
  log: CasaiaIrEvent[] = [];
  picked: string | null = null;
  from = '';
  only = '';
  sending = false;

  private since = 0;
  private ticks = 0;

  constructor(private apiService: ApiService) {
    super();
  }

  ngOnInit() {
    const polling = timer(0, POLL_PERIOD)
      .pipe(
        filter(() => this.busy || this.ticks++ % IDLE_TICKS === 0),
        concatMap(() => this.apiService.getCasaiaIrFeed(this.since))
      )
      .subscribe(answer => {
        if (answer) {
          this.receive(answer);
        } else if (!this.feed) {
          // A plugin without the feed: each request would add an error to its log
          polling.unsubscribe();
        }
      });
    this.subs.sink = polling;
  }

  // The controllers of the table that have at least one of the tools
  get controllers(): CasaiaRow[] {
    return this.rows.filter(row => this.feed?.Devices[row.IEEE]);
  }

  get controller(): CasaiaRow | undefined {
    return this.controllers.find(row => row.IEEE === this.picked) ?? this.controllers[0];
  }

  get device(): CasaiaIrDevice | undefined {
    return this.controller && this.feed?.Devices[this.controller.IEEE];
  }

  get pairing(): PairingPhase {
    return pairingPhase(this.device?.Pairing, this.feed?.Now ?? 0);
  }

  get search(): SearchPhase {
    return searchPhase(this.device?.Search, this.feed?.Now ?? 0);
  }

  get listening(): boolean {
    return isPairing(this.pairing);
  }

  get searching(): boolean {
    return ['waiting', 'running', 'paused'].includes(this.search);
  }

  get validFrom(): boolean {
    return !this.device?.StartCode || startCode(this.from) !== null;
  }

  /** The code being tried is on the display of the controller. */
  get showsCode(): boolean {
    return this.controller?.Model === 'AC201A';
  }

  get validOnly(): boolean {
    return !this.device?.CodeList || codeList(this.only, this.device.CodeList) !== null;
  }

  // One tool at a time: both use the infrared of the controller
  enabled(action: CasaiaSearchAction): boolean {
    return (
      !this.sending &&
      !this.listening &&
      canSearch(this.search, action) &&
      (action !== 'start' || (this.validFrom && this.validOnly))
    );
  }

  pair(action: CasaiaPairingAction) {
    if (this.controller) {
      this.send(this.apiService.putCasaiaPairing(this.controller.NwkId, action));
    }
  }

  runSearch(action: CasaiaSearchAction) {
    if (!this.controller || !this.enabled(action)) {
      return;
    }
    const code = action === 'start' && this.device?.StartCode ? startCode(this.from) : undefined;
    const codes = action === 'start' ? codeList(this.only, this.device?.CodeList ?? 0) : undefined;
    this.send(
      this.apiService.putCasaiaSearch(this.controller.NwkId, action, {
        // A list says where to start
        code: codes ? undefined : (code ?? undefined),
        codes: codes ?? undefined
      })
    );
  }

  use(code: string) {
    if (this.controller) {
      this.useCode.emit({ ieee: this.controller.IEEE, code });
    }
  }

  private get busy(): boolean {
    return Object.values(this.feed?.Devices ?? {}).some(
      device =>
        isPairing(pairingPhase(device.Pairing, this.feed?.Now ?? 0)) ||
        ['waiting', 'running', 'paused'].includes(searchPhase(device.Search, this.feed?.Now ?? 0))
    );
  }

  private send(request: Observable<unknown>) {
    this.sending = true;
    this.subs.sink = request.pipe(concatMap(() => this.apiService.getCasaiaIrFeed(this.since))).subscribe({
      next: answer => {
        this.sending = false;
        if (answer) {
          this.receive(answer);
        }
      },
      error: () => (this.sending = false)
    });
  }

  private receive(answer: CasaiaIrFeed) {
    const first = this.feed === null;
    // A restarted plugin counts from 0 again: start over
    if (answer.Seq < this.since) {
      this.since = 0;
      this.log = [];
    }
    this.feed = answer;
    // The poll and a button may both have asked for the same lines
    const events = answer.Events.filter(event => event.Seq > this.since);
    if (!events.length) {
      return;
    }
    this.since = events[events.length - 1].Seq;
    this.log = [...this.log, ...events].slice(-LOG_LINES);
    if (!first) {
      events
        .filter(event => event.Event === 'saved' && event.Code)
        .forEach(event => this.saved.emit({ ieee: event.IEEE, code: event.Code ?? '' }));
    }
    // Keep the newest line in sight, as a terminal does
    setTimeout(() => {
      const element = this.terminal?.nativeElement;
      if (element) {
        element.scrollTop = element.scrollHeight;
      }
    });
  }
}

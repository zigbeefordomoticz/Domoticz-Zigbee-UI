import * as Highcharts from 'highcharts';
import { AsyncSubject, Observable } from 'rxjs';

/**
 * A Highcharts chart waiting for its element.
 *
 * Same surface as the `Chart` class of angular-highcharts, which this replaces
 * (UI #408): components build one from options, bind it with `[appChart]`, and
 * read the live `Highcharts.Chart` from `ref` or `ref$` once it is drawn.
 *
 * angular-highcharts imported Highcharts, Highstock, Highmaps and Gantt and ran
 * every module on all four, which put the three unused libraries in main.js.
 * This class only knows the core `highcharts` package.
 */
export class Chart {
  ref?: Highcharts.Chart;
  ref$!: Observable<Highcharts.Chart>;

  private refSubject!: AsyncSubject<Highcharts.Chart>;

  constructor(public options: Highcharts.Options = { series: [] }) {
    this.resetRef();
  }

  /** Draws the chart into `element`; a no-op when it is already drawn. */
  init(element: HTMLElement): void {
    if (this.ref) {
      return;
    }
    Highcharts.chart(element, this.options, chart => {
      // The exporting module can call this back twice for one chart.
      if (!this.ref) {
        this.ref = chart;
        this.refSubject.next(chart);
        this.refSubject.complete();
      }
    });
  }

  /**
   * Destroys the drawn chart. `init` draws it again from the options it was
   * built with, so a redraw picks up the current theme defaults.
   */
  destroy(): void {
    if (!this.ref) {
      return;
    }
    this.ref.destroy();
    this.ref = undefined;
    this.resetRef();
  }

  private resetRef(): void {
    this.refSubject = new AsyncSubject<Highcharts.Chart>();
    this.ref$ = this.refSubject.asObservable();
  }
}

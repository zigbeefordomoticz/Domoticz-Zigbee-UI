import { Directive, ElementRef, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, effect } from '@angular/core';
import { Theme, ThemeService } from '@app/core/theme.service';
import { Chart } from './chart';
import { applyChartTheme } from './chart-theme';

/**
 * `<div [appChart]="chart">`: draws a {@link Chart} into the element, redraws it
 * when the input is replaced or the light / dark theme changes, and destroys it
 * with the element.
 */
@Directive({
  selector: '[appChart]',
  standalone: false
})
export class ChartDirective implements OnInit, OnChanges, OnDestroy {
  @Input('appChart') chart?: Chart;

  /** Theme the chart was last drawn in. */
  private drawnIn?: Theme;

  constructor(
    private el: ElementRef<HTMLElement>,
    private themeService: ThemeService
  ) {
    effect(() => {
      const theme = this.themeService.theme();
      if (this.chart?.ref && this.drawnIn !== theme) {
        this.chart.destroy();
        this.draw();
      }
    });
  }

  ngOnInit(): void {
    this.draw();
  }

  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['chart'];
    if (change && !change.isFirstChange()) {
      (change.previousValue as Chart | undefined)?.destroy();
      this.draw();
    }
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  private draw(): void {
    if (!this.chart) {
      return;
    }
    this.drawnIn = this.themeService.theme();
    applyChartTheme();
    this.chart.init(this.el.nativeElement);
  }
}

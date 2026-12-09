import { Directive, ElementRef, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { Chart } from './chart';

/**
 * `<div [appChart]="chart">`: draws a {@link Chart} into the element, redraws it
 * when the input is replaced, and destroys it with the element.
 */
@Directive({
  selector: '[appChart]',
  standalone: false
})
export class ChartDirective implements OnInit, OnChanges, OnDestroy {
  @Input('appChart') chart?: Chart;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    this.chart?.init(this.el.nativeElement);
  }

  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['chart'];
    if (change && !change.isFirstChange()) {
      (change.previousValue as Chart | undefined)?.destroy();
      this.chart?.init(this.el.nativeElement);
    }
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}

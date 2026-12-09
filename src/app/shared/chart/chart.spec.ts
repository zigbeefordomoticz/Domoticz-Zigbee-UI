import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import * as Highcharts from 'highcharts';
import { describe, expect, it, vi } from 'vitest';
import { Chart } from './chart';
import { ChartModule, registerHighchartsModules } from './chart.module';

const lineOptions = (): Highcharts.Options => ({
  chart: { type: 'line', width: 400, height: 200 },
  title: { text: 'test' },
  series: [{ type: 'line', data: [1, 2, 3] }]
});

describe('Chart', () => {
  it('draws into the element and publishes the chart on ref and ref$', () => {
    const chart = new Chart(lineOptions());
    const element = document.createElement('div');
    let published: Highcharts.Chart | undefined;
    chart.ref$.subscribe(ref => (published = ref));

    chart.init(element);

    expect(chart.ref).toBeDefined();
    expect(published).toBe(chart.ref);
    expect(element.querySelector('svg')).not.toBeNull();
    chart.destroy();
  });

  it('does not draw twice', () => {
    const chart = new Chart(lineOptions());
    const element = document.createElement('div');
    chart.init(element);
    const first = chart.ref;

    chart.init(element);

    expect(chart.ref).toBe(first);
    chart.destroy();
  });

  it('destroy() frees the chart and lets init() draw it again', () => {
    const chart = new Chart(lineOptions());
    const element = document.createElement('div');
    chart.init(element);
    const first = chart.ref;

    chart.destroy();
    expect(chart.ref).toBeUndefined();
    expect(Highcharts.charts).not.toContain(first);

    let published: Highcharts.Chart | undefined;
    chart.ref$.subscribe(ref => (published = ref));
    chart.init(element);
    expect(published).toBe(chart.ref);
    expect(chart.ref).not.toBe(first);
    chart.destroy();
  });
});

describe('ChartDirective', () => {
  const fakeChart = () => ({ init: vi.fn(), destroy: vi.fn() }) as unknown as Chart;

  @Component({
    template: '<div [appChart]="chart()"></div>',
    imports: [ChartModule]
  })
  class HostComponent {
    chart = signal(fakeChart());
  }

  it('draws on init, swaps charts on change and destroys with the element', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const first = fixture.componentInstance.chart();
    const element = fixture.nativeElement.querySelector('div');
    expect(first.init).toHaveBeenCalledWith(element);

    const second = fakeChart();
    fixture.componentInstance.chart.set(second);
    fixture.detectChanges();
    expect(first.destroy).toHaveBeenCalledTimes(1);
    expect(second.init).toHaveBeenCalledWith(element);

    fixture.destroy();
    expect(second.destroy).toHaveBeenCalledTimes(1);
  });
});

describe('registerHighchartsModules', () => {
  it('hands the core Highcharts namespace to every module', () => {
    const one = vi.fn();
    const two = vi.fn();

    registerHighchartsModules(one, two);

    expect(one).toHaveBeenCalledWith(Highcharts);
    expect(two).toHaveBeenCalledWith(Highcharts);
  });
});

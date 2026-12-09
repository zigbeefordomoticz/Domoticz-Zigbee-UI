import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import * as Highcharts from 'highcharts';
import { describe, expect, it, vi } from 'vitest';
import { ThemeService } from '@app/core/theme.service';
import { Chart } from './chart';
import { chartThemeOptions } from './chart-theme';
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

  it('redraws a drawn chart when the theme changes', () => {
    const theme = TestBed.inject(ThemeService);
    theme.setPreference('light');
    const fixture = TestBed.createComponent(HostComponent);
    const chart = fixture.componentInstance.chart() as unknown as { init: ReturnType<typeof vi.fn>; ref?: object };
    chart.init.mockImplementation(() => (chart.ref = {}));
    fixture.detectChanges();
    expect(chart.init).toHaveBeenCalledTimes(1);

    theme.setPreference('dark');
    fixture.detectChanges();

    expect(fixture.componentInstance.chart().destroy).toHaveBeenCalledTimes(1);
    expect(chart.init).toHaveBeenCalledTimes(2);

    theme.setPreference('system');
    localStorage.clear();
    fixture.destroy();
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

describe('chartThemeOptions', () => {
  const style = (values: Record<string, string>) =>
    ({ getPropertyValue: (name: string) => values[name] ?? '' }) as unknown as CSSStyleDeclaration;

  it('takes its colours from the Bootstrap variables', () => {
    const options = chartThemeOptions(
      style({ '--bs-body-color': '#dee2e6', '--bs-body-bg': '#212529', '--bs-border-color': '#495057' })
    );

    expect(options.chart.backgroundColor).toBe('#212529');
    expect(options.title.style.color).toBe('#dee2e6');
    expect((options.xAxis as Highcharts.XAxisOptions).gridLineColor).toBe('#495057');
    expect(options.navigation.menuItemStyle.color).toBe('#dee2e6');
  });

  it('falls back to Bootstrap light values when a variable is missing', () => {
    const options = chartThemeOptions(style({}));

    expect(options.chart.backgroundColor).toBe('#ffffff');
    expect(options.title.style.color).toBe('#212529');
  });
});

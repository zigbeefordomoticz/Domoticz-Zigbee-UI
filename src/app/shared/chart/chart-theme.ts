import * as Highcharts from 'highcharts';

/**
 * Highcharts colours taken from Bootstrap's `--bs-*` variables, so a chart
 * matches the light or dark theme the page is in (core/theme.service.ts).
 *
 * Highcharts 11 writes colours as SVG attributes, where `var(--x)` does not
 * work, so the values are read once per drawing. They are set as global
 * defaults: axis options apply to every axis, whatever shape a chart gives
 * its own xAxis / yAxis. Colours a chart sets itself (series colours) win.
 */
export function chartThemeOptions(
  style: CSSStyleDeclaration = getComputedStyle(document.documentElement)
): Highcharts.Options {
  const read = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  const text = read('--bs-body-color', '#212529');
  const muted = read('--bs-secondary-color', 'rgba(33, 37, 41, 0.75)');
  const background = read('--bs-body-bg', '#ffffff');
  const surface = read('--bs-tertiary-bg', '#f8f9fa');
  const border = read('--bs-border-color', '#dee2e6');
  const primary = read('--bs-primary', '#0073dd');

  const axis: Highcharts.XAxisOptions & Highcharts.YAxisOptions = {
    labels: { style: { color: muted } },
    title: { style: { color: muted } },
    lineColor: border,
    tickColor: border,
    gridLineColor: border,
    minorGridLineColor: border
  };

  return {
    chart: { backgroundColor: background, plotBorderColor: border },
    title: { style: { color: text } },
    subtitle: { style: { color: muted } },
    legend: {
      itemStyle: { color: text },
      itemHoverStyle: { color: primary },
      itemHiddenStyle: { color: border },
      title: { style: { color: text } }
    },
    xAxis: axis,
    yAxis: axis,
    tooltip: { backgroundColor: surface, style: { color: text } },
    credits: { style: { color: muted } },
    plotOptions: {
      // Node names sit on the chart background, not on the node.
      networkgraph: { dataLabels: { style: { color: text, textOutline: 'none' } } }
    },
    navigation: {
      buttonOptions: {
        symbolStroke: muted,
        theme: { fill: background }
      },
      menuStyle: { background: surface, border: `1px solid ${border}` },
      menuItemStyle: { color: text },
      menuItemHoverStyle: { background: primary, color: '#ffffff' }
    }
  };
}

/** Makes the current theme the default of every chart drawn from now on. */
export function applyChartTheme(): void {
  Highcharts.setOptions(chartThemeOptions());
}

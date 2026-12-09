import * as Highcharts from 'highcharts';
import { describe, expect, it, vi } from 'vitest';
import { configureHighchartsExporting } from '@app/core/highcharts-exporting';
// What DashboardModule and NetworkModule import: these side-effect imports
// are what attach the Highcharts modules to the core.
import '@app/dashboard/highcharts-modules';
import '@app/network/highcharts-modules';

describe('Highcharts modules', () => {
  it('are attached to the core Highcharts the charts use', () => {
    const seriesTypes = (Highcharts as unknown as { seriesTypes: Record<string, unknown> }).seriesTypes;

    // highcharts-more, sankey, dependency-wheel, networkgraph
    for (const type of ['arearange', 'sankey', 'dependencywheel', 'networkgraph']) {
      expect(seriesTypes[type], type).toBeDefined();
    }
    // exporting and offline-exporting
    expect((Highcharts as unknown as { Exporting?: unknown }).Exporting).toBeDefined();
    expect(Highcharts.getOptions().exporting?.buttons).toBeDefined();
  });

  it('get jsPDF and svg2pdf on window for the PDF export', async () => {
    const win = window as unknown as { jspdf?: { jsPDF: unknown }; svg2pdf?: unknown };

    configureHighchartsExporting();

    await vi.waitFor(() => expect(win.svg2pdf).toBeTypeOf('function'), { timeout: 5000 });
    expect(win.jspdf?.jsPDF).toBeTypeOf('function');
    expect(Highcharts.getOptions().exporting?.fallbackToExportServer).toBe(false);
  });
});

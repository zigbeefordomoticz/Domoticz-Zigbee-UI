import { NgModule } from '@angular/core';
import * as Highcharts from 'highcharts';
import { ChartDirective } from './chart.directive';

/** A Highcharts module file (`highcharts/modules/*.src`): a function that extends the namespace it is given. */
type HighchartsModuleFactory = (highcharts: typeof Highcharts) => void;

/**
 * Adds Highcharts modules (exporting, sankey, networkgraph, ...) to the core
 * `highcharts` namespace.
 *
 * Each feature module calls this with the modules its charts need, so the
 * network-only modules stay in the lazy network chunk. Calling it twice with
 * the same module is harmless: Highcharts registers each part of a module once.
 *
 * The module files are imported with `import * as x from '...src'`, as
 * angular-highcharts' HIGHCHARTS_MODULES were: at run time the import is the
 * factory function itself, which the typings do not express.
 */
export function registerHighchartsModules(...modules: unknown[]): void {
  modules.forEach(module => (module as HighchartsModuleFactory)(Highcharts));
}

@NgModule({
  declarations: [ChartDirective],
  exports: [ChartDirective]
})
export class ChartModule {}

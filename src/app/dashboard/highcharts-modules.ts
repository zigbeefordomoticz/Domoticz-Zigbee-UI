/**
 * The Highcharts modules the dashboard charts need, in this lazy chunk.
 *
 * Highcharts 12+ module files are not factories any more: each one attaches
 * itself, when it runs, to the core Highcharts it finds (window._Highcharts,
 * set by the core). So the core is imported first, then the modules, for
 * their effect only. The dashboard and network chunks share some of them;
 * webpack runs each module file once.
 */
import 'highcharts';
import 'highcharts/highcharts-more.src';
import 'highcharts/modules/exporting.src';
import 'highcharts/modules/offline-exporting.src';

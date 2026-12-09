import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ExtraOptions,
  provideRouter,
  RouteReuseStrategy,
  RouterOutlet,
  Routes,
  withRouterConfig
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { describe, expect, it } from 'vitest';
import { routerOptions } from '@app/app-routing.module';
import { Shell } from '@app/shell/shell.service';
import { RouteReusableStrategy } from './route-reusable-strategy';

// Stand-ins for the Shell frame and two pages under it.
@Component({
  selector: 'app-test-frame',
  imports: [RouterOutlet],
  template: '<router-outlet />',
  changeDetection: ChangeDetectionStrategy.Eager
})
class FrameComponent {}

@Component({ selector: 'app-test-a', template: 'page A', changeDetection: ChangeDetectionStrategy.Eager })
class PageAComponent {}

@Component({ selector: 'app-test-b', template: 'page B', changeDetection: ChangeDetectionStrategy.Eager })
class PageBComponent {}

// Shell.childRoutes() as the app uses it (its data: { reuse: true }), with a light frame instead of ShellComponent.
const routes: Routes = [
  {
    ...Shell.childRoutes([
      { path: 'a', component: PageAComponent },
      { path: 'b', component: PageBComponent }
    ]),
    component: FrameComponent
  }
];

async function setup(paramsInheritanceStrategy: ExtraOptions['paramsInheritanceStrategy']) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter(routes, withRouterConfig({ paramsInheritanceStrategy })),
      { provide: RouteReuseStrategy, useClass: RouteReusableStrategy }
    ]
  });
  return RouterTestingHarness.create();
}

describe('RouteReusableStrategy under the Shell route', () => {
  it('the app keeps the Angular 21 inheritance (Angular 22 defaults to always)', () => {
    expect(routerOptions.paramsInheritanceStrategy).toBe('emptyOnly');
  });

  it('Shell.childRoutes marks only the Shell route for reuse', () => {
    expect(Shell.childRoutes([]).data).toEqual({ reuse: true });
  });

  for (const strategy of ['emptyOnly', 'always'] as const) {
    it(`a menu click shows the new page (paramsInheritanceStrategy ${strategy})`, async () => {
      const harness = await setup(strategy);
      await harness.navigateByUrl('/a');
      expect(harness.routeNativeElement?.textContent).toContain('page A');
      const frame = harness.fixture.nativeElement.querySelector('app-test-frame');

      await harness.navigateByUrl('/b');
      expect(harness.routeNativeElement?.textContent).toContain('page B');
      expect(harness.fixture.nativeElement.querySelector('app-test-a')).toBeNull();
      // The frame (Shell) itself is kept, which is what `reuse: true` is for.
      expect(harness.fixture.nativeElement.querySelector('app-test-frame')).toBe(frame);
    });
  }
});

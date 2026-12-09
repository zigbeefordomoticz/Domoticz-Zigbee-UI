import { NgModule } from '@angular/core';
import { ExtraOptions, Routes, RouterModule, PreloadAllModules } from '@angular/router';
import { Shell } from '@app/shell/shell.service';

const routes: Routes = [
  Shell.childRoutes([
    { path: 'about', loadChildren: () => import('@app/about/about.module').then(m => m.AboutModule) },
    { path: 'device', loadChildren: () => import('@app/device/device.module').then(m => m.DeviceModule) },
    { path: 'group', loadChildren: () => import('@app/group/group.module').then(m => m.GroupModule) },
    { path: 'network', loadChildren: () => import('@app/network/network.module').then(m => m.NetworkModule) },
    { path: 'admin', loadChildren: () => import('@app/admin/admin.module').then(m => m.AdminModule) },
    { path: 'settings', loadChildren: () => import('@app/settings/settings.module').then(m => m.SettingsModule) },
    {
      path: 'manufacturer',
      loadChildren: () => import('@app/manufacturer/manufacturer.module').then(m => m.ManufacturerModule)
    },
    { path: 'tools', loadChildren: () => import('@app/tools/tools.module').then(m => m.ToolsModule) }
  ]),
  // Fallback when no prior route is matched
  { path: '**', redirectTo: '', pathMatch: 'full' }
];

export const routerOptions: ExtraOptions = {
  preloadingStrategy: PreloadAllModules,
  // Angular 22 changed the default to 'always': every route then inherits
  // its parents' data, so each page inherited the Shell route's
  // `reuse: true` and RouteReusableStrategy kept the current page on every
  // menu click (the URL changed, the page did not). 'emptyOnly' is the
  // Angular 21 behaviour: only componentless and empty-path routes inherit.
  paramsInheritanceStrategy: 'emptyOnly'
};

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule],
  providers: []
})
export class AppRoutingModule {}

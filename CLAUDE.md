# CLAUDE.md

Technical reference for working in this repository.

**`AGENTS.md` holds the mandatory rules.** It is imported here, so it loads
with this file in every session. This file is the detail behind them: how the
app is wired, where things live, and how to carry out the tasks that come up
most often.

@AGENTS.md

---

## Project Overview

`Domoticz-Zigbee-UI` is the Angular 22 web interface for the
[Zigbee for Domoticz](https://github.com/zigbeefordomoticz/Domoticz-Zigbee)
plugin. It is a pure client: every piece of data comes from the plugin's REST
API, and the repository contains no Zigbee, Domoticz or device logic.

- Served by the plugin at `/z4d/` (hence `--base-href /z4d/` in the build).
- Built to `dist/`, published to the `gh-pages` branch by CI.
- Default branch: `beta`. **Merging to `beta` deploys.**

---

## Architecture Overview

```
src/
├── app/
│   ├── core/
│   │   ├── http/
│   │   │   ├── api-prefix.interceptor.ts   prepends environment.api_url
│   │   │   ├── cache.interceptor.ts        opt-in GET caching
│   │   │   ├── error-handler.interceptor.ts
│   │   │   ├── http-cache.service.ts
│   │   │   └── http.service.ts             extends HttpClient with
│   │   │                                   disableApiPrefix() / cache()
│   │   ├── i18n.service.ts                 registers all six languages
│   │   ├── language.ts
│   │   ├── logger.service.ts               Logger('Context')
│   │   ├── route-reusable-strategy.ts
│   │   └── until-destroyed.ts
│   ├── shell/                              frame (nav/header) wrapping routes
│   ├── services/
│   │   ├── api.service.ts                  routes map + one method per endpoint
│   │   ├── header-service.ts               cross-component header state
│   │   └── version-service.ts
│   ├── shared/
│   │   ├── models/                         response/request interfaces
│   │   └── shared.module.ts
│   └── <feature>/                          lazy-loaded NgModule per area
├── translations/                           en-US, fr-FR, de-DE, it-IT, nl-NL, es-ES
└── environments/                           environment.ts, environment.prod.ts, .env.ts
```

### Key Design Patterns

- **Module-based, not standalone.** Every feature is an `NgModule` with its own
  routing module, lazy-loaded through `Shell.childRoutes()` in
  `app-routing.module.ts`, with `PreloadAllModules`. Keep to this; do not
  convert parts of the app to standalone components piecemeal.
- **One API surface.** Components inject `ApiService`; they never touch
  `HttpClient`. The `routes` constant at the top of `api.service.ts` is the
  single list of endpoints (58).
- **Interceptor-applied base path.** `environment.api_url` is `/rest-z4d/1`.
  `api-prefix.interceptor.ts` prepends it to every request. Absolute URLs (for
  example log downloads) opt out with `httpClient.disableApiPrefix()`.
- **Compiled-in translations.** See the translations section; this is not the
  usual ngx-translate HTTP loader setup.
- **Light / dark theme.** `core/theme.service.ts` sets Bootstrap 5.3's
  `data-bs-theme` on `<html>` (System, Light or Dark from the header menu,
  kept in localStorage `z4d.theme`; an inline script in `index.html` applies
  it before the first paint). Use Bootstrap's `--bs-*` variables or
  `bg-body-*` / `text-body-*` classes, not fixed colours such as `bg-light`
  or `#fff`. Optimus UI's dark tokens key on the same attribute; charts read the
  variables when drawn (`shared/chart/chart-theme.ts`) and redraw on a switch;
  dark overrides for `btn-light` and ng-select are at the end of
  `theme/theme.scss`.
- **Colour coding of data values.** Raw plugin data (the Tools JSON
  viewer, and any new display of it) uses one colour per kind of value,
  from the `--z4d-code-*` variables of `theme/theme.scss`: key blue,
  string green, number teal, boolean purple, null / punctuation / summaries
  muted grey. Each is at least 4.5:1 on the page background in both themes.
  Red means an error in this UI, so it is not used for a value. Do not use
  fixed colours for data, and map a library's own colours to these
  variables (as `tools.component.scss` does for `ngx-json-viewer`).

### Feature areas

| Route           | Module         | Purpose                                             |
| --------------- | -------------- | --------------------------------------------------- |
| `/`             | `dashboard`    | Traffic, health, battery, optimisation summary      |
| `/device`       | `device`       | Device list, detail, per-device parameters          |
| `/group`        | `group`        | Zigbee group creation and membership                |
| `/network`      | `network`      | Topology, mesh graph, interference reports          |
| `/admin`        | `admin`        | Coordinator, OTA firmware, commands, binding        |
| `/settings`     | `settings`     | Plugin settings editor                              |
| `/manufacturer` | `manufacturer` | Vendor panels: CASA.iA, ZLinky, TICmeter, Chameleon |
| `/tools`        | `tools`        | Plugin data, debug settings, errors                 |
| `/about`        | `about`        | About pages                                         |

---

## Development Workflow

### Initial setup

```bash
npm install
```

**Node.js 22.** Angular 22 requires `^22.22.3 || ^24.15.0 || >=26.0.0`, and CI
builds on 22. Node 20 reached end of life on 2026-04-30; do not use it.

> **A local build's output is not comparable to CI's.** On a newer Node the
> toolchain still builds, but it emits different `main.js` and `runtime.js` than
> CI does. Lint and compile errors are reproduced faithfully; the emitted
> bundle is not.
>
> So never answer a question about _deployed_ output by diffing a local `dist/`
> against the `gh-pages` branch — the Node version alone will make the hashes
> differ, and it looks exactly like a real change. This mistake was made in
> #246: a Node 24 local build was compared against the live CI output, the
> differing `main.js`/`runtime.js` hashes were attributed to the dependency
> bump, and the pull request shipped a confident warning that the change was
> "not deployment-neutral". The deploy then reported `There is nothing to
commit` — CI's output was byte-identical and nothing reached users. See the
> correction comment on #246.
>
> The authoritative check is the `Deploy` step's own log on a push to `beta`:
> `There is nothing to commit` means the bundle did not change, and a new
> `gh-pages` commit means it did.

### Point the dev proxy at a plugin

`npm start` will not return useful data until `proxy.conf.js` targets a running
plugin. Both contexts must point at the plugin's web server (default port
9440):

```js
const proxyConfig = [
  { context: '/rest-z4d/', target: 'http://<host>:9440', secure: false },
  { context: '/download/', target: 'http://<host>:9440', secure: false }
];
```

The committed value is someone's LAN address. Change it locally and **do not
commit yours back**.

### Everyday commands

```bash
npm start                # dev server on :4200 with the proxy
npm run lint             # ng lint + stylelint over src/**/*.scss
npm test                 # unit tests (Vitest), watch mode in a terminal
npm run test:ci          # unit tests, one run (CI)
npm run build            # production build to dist/ with --base-href /z4d/
npm run prettier         # format src/**/*.{ts,js,html,scss}
npm run prettier:check   # list files that would change
npm run serve:sw         # build, then serve dist/ statically on :4200
```

A Husky `pre-commit` hook runs `npm run lint` and `pretty-quick --staged`.

### Testing

Unit tests use **Vitest** through `@angular/build:unit-test` (`ng test`), in
Node with jsdom; no browser is needed. Specs are `src/**/*.spec.ts` next to the
file under test, compiled with `tsconfig.spec.json`; import `describe` / `it` /
`expect` from `vitest` (no globals). A component that is not standalone is
tested through a standalone host component that imports its module (see
`shared/utils/health-label.pipe.spec.ts`).

The `test` target builds through a separate `test-build` target: the same
`@angular/build:application` builder as `build`, with `tsconfig.spec.json`.

Coverage is still small: a green `test:ci` says nothing about code no spec
exercises. Name the specs that cover a change, or say that none do. For
behavioural changes, state what needs manual verification against a running
plugin and how to do it.

### CI/CD

`.github/workflows/build.yml`, Node 22:

- **On `pull_request` against `beta`:** `npm ci --ignore-scripts`,
  `npm run lint`, `npm run test:ci`, `npm run build`. The `Deploy` step is
  skipped.
- **On `push` to `beta`:** the same, then `Deploy` publishes `dist/` to the
  `gh-pages` branch via `JamesIves/github-pages-deploy-action` with
  `clean: true`.

The `Deploy` step is gated on
`github.event_name == 'push' && github.ref == 'refs/heads/beta'`, so a pull
request cannot publish. **A merge to `beta` is a release.**

The deploy action rsyncs `dist/` over the branch and excludes `CNAME`,
`.nojekyll`, `.ssh`, `.git` and `.github`, so those survive a deploy. If the
build output is byte-identical to what is live, the action reports
`There is nothing to commit` and exits early — that is success, not a failure.

---

## Talking to the Plugin

The contract is owned by the plugin, in `Classes/WebServer/WebServer.py`. The
UI follows it.

To add a call:

1. Add the path to the `routes` constant in `api.service.ts`.
2. Add a model under `src/app/shared/models/` matching the response.
3. Add a method returning `Observable<T>`, with
   `.pipe(map(...), catchError(error => this.handleError(error)))` as the
   existing methods do.
4. Add its row to `CALLS` in `services/api.service.spec.ts` (verb, URL,
   body); the spec fails on a method without one. The row is also checked
   against `services/fixtures/plugin-help.stable9.json`, the plugin's
   `/help` answer: a route the released plugin does not serve yet goes in
   `NOT_ON_STABLE9` there, with the release that brings it.

If the plugin does not expose the data, that is a **two-repository change**: the
plugin side ships first, or the UI calls a 404. Say so explicitly rather than
writing speculative client code.

---

## Translations

Six languages: `en-US`, `fr-FR`, `de-DE`, `it-IT`, `nl-NL`, `es-ES`, in
`src/translations/`.

### How they load

Not over HTTP. Each file is a static import in `core/i18n.service.ts`:

```ts
import enUS from '../../translations/en-US.json';
...
translateService.setTranslation('en-US', enUS);
```

So translations are **compiled into the bundle**. Adding a _language_ means
editing three files: `core/i18n.service.ts`, `environment.ts` and
`environment.prod.ts` (the `supportedLanguages` array, which also names the flag
image under `src/assets/`).

### Adding keys

- Add to **all six** files. ngx-translate prints the key itself on a miss, so a
  key present only in `en-US.json` shows users a raw identifier.
- **Append**; do not reorder or reformat. `fr-FR.json` contains blank lines and
  trailing whitespace in its `manufacturer.*` region; a `json.load` →
  `json.dump` round-trip silently rewrites roughly a dozen unrelated lines. Edit
  as text.
- The files are not covered by the prettier script, which only matches
  `*.{ts,js,html,scss}`, so nothing will reformat them for you.
- `src/translations/translations.spec.ts` fails on a key missing from one
  file, a key present twice, a changed `{{ placeholder }}`, a value empty in
  one language only, and a key named literally in the source (`'key' |
  translate`, `translate="key"`, `translate.instant('key')`) that no file has.
  Keys built at run time (`'prefix.' + x`) are not checked.

### The plugin-settings convention

This is the easiest thing to get wrong.

The settings screens use **the raw plugin parameter name as the translation
key**. `settings/settings.component.ts` and
`tools/debug-settings/debug-settings.component.ts` both label a setting with:

```ts
this.translate.instant(setting.Name);
```

where `setting.Name` is the parameter name from the plugin's
`Classes/PluginConf.py` `SETTINGS` dictionary. So a parameter
`enablegroupmanagement` needs a top-level `"enablegroupmanagement"` key. Theme
cards use `setting.header.<Theme>` and `setting.subtitle.<Theme>`.

Which parameters reach the UI is decided by the plugin in
`WebServer.rest_Settings`: the `Reserved` and `PluginTransport` themes are never
sent, `VerboseLogging` goes only to the Tools debug page, everything else to the
Settings page, and any parameter marked `hidden: True` is dropped.

Two consequences:

- **The key namespace is flat and shared.** A parameter name used by two themes
  shares one label across both screens. `Livolo` and `Orvibo`, for example,
  exist in both the `Zigpy` theme and `VerboseLogging`, so one string serves a
  Zigpy endpoint toggle and a logging toggle. Check for collisions before
  wording a label.
- **A missing key renders as the parameter name.**
  `src/translations/translations.spec.ts` checks every Settings-page parameter
  of `fixtures/settings.stable9.json` (built from `PluginConf.py` on `stable9`)
  against `en-US.json`. A parameter the plugin adds after that fixture is not
  covered: compare `PluginConf.py` against the translation files, and refresh
  the fixture when a release adds settings.

### `.lingua`

`.lingua` configures the `chr33z.lingua-vscode` editor extension (recommended in
`.devcontainer/devcontainer.json`, configured in `.vscode/settings.json`). It is
not read by the build or by CI.

It lists only four languages (`fr`, `en`, `es`, `nl`) and predates the German
and Italian additions, so the extension's coverage view is incomplete. Adding
`de-DE` and `it-IT` entries would fix that; it has no effect on the application.

---

## Common Tasks

### Add a settings translation

1. Read the parameter out of the plugin's `Classes/PluginConf.py` `SETTINGS`.
2. Check it is actually reachable: not `hidden`, and not in a theme
   `rest_Settings` skips.
3. Work out what it does from the plugin call site, not from its name.
4. Append the key to all six translation files.
5. Check the name is not also a `VerboseLogging` parameter, or the label will
   appear on the debug page too.

### Add a feature screen

1. Create a lazy-loaded `NgModule` plus routing module under `src/app/<area>/`.
2. Register it in `app-routing.module.ts` inside `Shell.childRoutes()`.
3. Add the endpoint to `routes` and a method to `api.service.ts`.
4. Add a model under `shared/models/`.
5. Add every label to all six translation files.

### Debugging

- `Logger('Context')` from `@app/core` for scoped logging.
- `error-handler.interceptor.ts` centralises HTTP error handling; `ApiService`
  surfaces failures through `ToastService` (`core/toast.service.ts`).
- The browser Network tab against `/rest-z4d/1/...` is usually the fastest way
  to tell a UI bug from a plugin bug.

---

## Dependency State

Read this before touching `package.json`.

- **Angular 22.3, on Node 22 and TypeScript 6.0.** The 17 → 21 upgrade landed
  in October 2026 as five pull requests (#259, #260, #261, #262 and the merge
  to `beta`); 21 → 22 in December 2026, one manual `ng update` prepared by the
  Step 1 pull requests of #420 (see below).
- **There are no open advisories against `@angular/core`, `common`, `compiler`
  or `router`.** That was the point of the upgrade, and it worked. Before it
  there were 23.
- **Most new advisories can be fixed within the current Angular major.** On
  2026-10-31, all 26 open Dependabot alerts were cleared on Angular 21,
  without Angular 22, as follows:
  - `@angular/cli` and `@angular-devkit/build-angular` 21.2.26 → 21.2.29
    brought `vite` 7.3.7, `undici` 7.30.1 and `@modelcontextprotocol/sdk`
    1.32.1.
  - `jspdf` went 3 → 4. Its only breaking change is in the Node build, and PDF
    export was checked in a browser.
  - `npm update fast-uri serialize-javascript undici` covered the rest that
    stayed in range.
  - `uuid` needed an override (below).

  Dependabot's grouped security PR could not do this: it reached for `vite` 8.
  Treat its PR as a list of advisories, not as the fix.
- **No `overrides` any more.** The `sockjs` → `uuid` and
  `http-proxy-middleware` entries were for `webpack-dev-server` and
  `@angular-devkit/build-angular`, both gone with the move to the application
  builder (below). That move also cleared the last `npm audit` findings, which
  were all in the webpack tool chain.
- **Highcharts 13** (from 11.4.8, whose four advisories needed 12). Charts go
  through our own `[appChart]` directive (`shared/chart/`, #408), so no
  Angular wrapper constrains it. Three things the bump changed:
  - Module files (`highcharts-more`, `exporting`, `sankey`, ...) are no longer
    factories: each attaches itself to the core it finds on
    `window._Highcharts` when it runs. They are side-effect imports in
    `dashboard/highcharts-modules.ts` and `network/highcharts-modules.ts`,
    after `import 'highcharts'`, and `highcharts-modules.spec.ts` checks the
    series types and the export feature they add.
  - Highcharts 13's own `exporting` typings use an `Exporting` class only the
    `export-data` typings declare (`TS2304: Cannot find name 'Exporting'`).
    `core/highcharts-exporting.ts` pulls those typings in with
    `import type {} from 'highcharts/modules/export-data.src'`, which loads no
    code. Remove it once Highcharts fixes its typings.
  - The offline PDF export looks for `window.svg2pdf` as well as
    `window.jspdf.jsPDF`; `core/highcharts-exporting.ts` publishes both.
- `npm audit fix` without `--force` rewrites the lockfile well beyond the
  advisory, so update the named package instead.
- **`.github/dependabot.yml` no longer pins Angular.** The Angular `ignore`
  block and the group's `exclude-patterns` both existed only because Angular was
  stuck at 17.3, and both were removed with the upgrade. Do not reintroduce them
  without a reason that will still be true in six months; the history of why
  they were a trap is in the closing comments on #247, #250 and #255. The one
  `ignore` entry left keeps `@types/node` majors out: the typings follow the
  Node version CI builds with (22). Remove it when CI moves to Node 24.
- **Version updates are split Angular-coupled / other × minor+patch / major.**
  The `angular`, `npm-development` and `npm-production` groups take minor and
  patch updates and should be mergeable. `angular-major` and `npm-major` take
  the majors. The version-update groups use `exclude-patterns` for the
  Angular-coupled set; this is not the old suppression: without it a group with
  no `patterns` outranks the `angular` pattern group, which then receives
  nothing. The reasons are in the comment block of `.github/dependabot.yml`.
- **Security updates are grouped** into one pull request via the `npm-security`
  group rather than one per advisory.
- **Never move an Angular-coupled package on its own.** Angular,
  `@angular-devkit`, `@angular-eslint` / `angular-eslint`, `@openng/*`,
  `ng-bootstrap`, `ng-select`, `ngx-*` and `zone.js` move together or not at
  all.
- **PrimeNG became Optimus UI.** PrimeNG 22 is no longer MIT (PrimeUI licence
  key, invalid-licence banner), so the components come from
  [Optimus UI](https://github.com/openng-org/optimus-ui) (`@openng/optimus-ui`,
  `@openng/optimus-ui-themes`, `@openng/icons`), the MIT community fork of
  PrimeNG 21: same `p-*` selectors and `.p-*` classes, `provideOptimus()`
  instead of `providePrimeNG()`. Its 1.x line peers Angular 21 and 2.x Angular
  22, so it moves with Angular like PrimeNG did. Do not reinstall `primeng`.

### Angular 22: what the move changed (#420)

Done as one `ng update` with every Angular-coupled package pinned on the
command line (`@angular/core`, `cli`, `cdk`, `@angular-eslint/schematics`,
`ng-bootstrap`, `ng-select`, `@openng/optimus-ui`), after the Step 1 pull
requests had removed what had no Angular 22 release (ngx-toastr,
`angular-highcharts`, `@swimlane/ngx-charts`, PrimeNG's licence change). What
it left in the code, all on purpose:

- **`changeDetection: ChangeDetectionStrategy.Eager` on every component.**
  Angular 22 made OnPush the default; the migration pinned the old behaviour.
  The components assign fields in subscriptions and rely on zone.js, so do not
  remove it, and keep it on new components until a component is converted to
  OnPush (signals or `markForCheck`) on purpose. angular-eslint 22's
  `prefer-on-push-component-change-detection` is off in `eslint.config.js`
  for that reason.
- **The device list (`DeviceByNameComponent`) is OnPush.** It is checked
  when its inputs change (the parent replaces the arrays), on an event in its
  own template, and where an answer changes it: removal, rename,
  `refreshRow()` (also reached from the parameters offcanvas, outside its
  view) and the language change call `markForCheck()`. A new asynchronous
  path that changes the list must do the same, or the table stays as it was.
- **The dashboard (`DashboardComponent`, `DashboardSummaryComponent`) is
  OnPush.** The Dashboard calls `markForCheck()` where a plugin answer
  changes it: the end of `getStats()` (the first load, the auto-refresh timer
  and the Refresh button all go through it), the settings, coordinator and
  firmware answers, and the auto-refresh switch. The summary builds
  everything in `ngOnChanges` from its inputs, so it needs none. The device
  list window is an `ng-template` NgbModal attaches to the application, so it
  is checked on its own.
- **`$safeNavigationMigration(...)` in three templates** (device-by-name,
  group, version). Angular 22's `?.` yields `undefined` where 21 yielded
  `null`; the wrapper keeps `null` where it reaches a pipe or arithmetic.
- **`provideHttpClient(withXhr(), withInterceptorsFromDi())`** in
  `core.module.ts`: Angular 22 defaults to the fetch backend; `withXhr()`
  keeps XHR. The provider is still listed before the `HttpClient` override
  (see the #265 lesson below).
- **`tsconfig.app.json`:** the Angular 22 move set `"strictTemplates": false`
  (Angular 22 turned it on by default) and `"strict": false` (TypeScript 6.0
  turned it on by default) to keep the Angular 21 / TypeScript 5.9 checking.
  Both are now on, in steps (December 2026):
  1. `"strict": true` and `"strictTemplates": true`, with `strictNullChecks`
     and `strictPropertyInitialization` still `false`. Measured on `beta`:
     `noImplicitThis` 3 errors, the five other `strict` flags 0,
     `strictTemplates` 3 (the Topology list).
  2. Null safety area by area: `strictNullChecks` alone was 204 errors in
     the app (+ 11 in specs). Each pull request fixed one area and showed it
     at 0 with `npx tsc -p tsconfig.app.json --noEmit --strictNullChecks`;
     the last one turned the flag on and fixed the 24 template errors
     `tsc` cannot see (only `ng build` checks templates). It is now on.
  3. `strictPropertyInitialization`: 185 errors. 98 were REST model
     classes, now interfaces (`shared/models/`; only `UpdateCasaiaDevice`
     is still a class, for its constructor). The 87 component fields were
     then sorted one by one, and the override removed: `tsconfig.app.json`
     is plain `"strict": true`. The rules that came out of it:
     - a field the plugin's answer fills is optional (`plugin?: Plugin`),
       or gets the value the code already fell back to (`= []`, `= ''`,
       `= false`, a default view);
     - `!` only where the value is set before first use: a `@ViewChild` of
       a template outside any `@if`, a form or observable built in
       `ngOnInit`, an input set right after a modal opens;
     - a `@ViewChild` inside an `@if`, already read with `?.`, is optional;
     - a template input without which the component makes no sense is
       `@Input({ required: true })`, so `ng build` checks every binding.
- **`baseUrl` is gone** (deprecated in
  TypeScript 6.0, removed in 7): `paths` are relative to the file, and
  imports use `@app/...`, never a bare `app/...`. `tsconfig.spec.json` lists
  `"types": ["node"]`, because TypeScript 6.0 no longer loads every
  `@types/*` package.
- **`@ng-select/ng-select` 24 came after, on its own.** #455 kept
  `^23.11.0`, ng-select's "safe" 23 line for Angular 22. 24 renders every
  dropdown panel in a CDK overlay under `<body>` (top layer, above Bootstrap
  modals), so `theme/theme.scss` styles `.ng-dropdown-panel` directly: at
  least `--ng-select-width` (the select's width, set by ng-select) and wider
  for long options. A rule scoped through an ancestor of the select
  (`ng-select .ng-dropdown-panel`, `.card .ng-dropdown-panel`) no longer
  matches; use the select's `class` / `panelClass`, which the panel
  receives. The dark-theme panel rules hang off `[data-bs-theme]` on
  `<html>`, so they still apply. `appendTo="body"` was removed: the overlay
  is already in `<body>`.
- **`ngx-color-picker` was removed.** It was imported but never used, and 16.x
  calls `ComponentFactoryResolver`, which Angular 22 removed.
- **The build moved from webpack to `@angular/build:application` (esbuild)**,
  with `ng update @angular/cli --name use-application-builder`, as its own
  change after the Angular 22 move. What it changed:
  - `outputPath` is `{ "base": "dist", "browser": "" }`. Without `browser: ""`
    the files would land in `dist/browser/`, and the plugin serves `www/z4d/`
    flat, `index.html` at the root.
  - File names: `main-XXXXXXXX.js`, `polyfills-…`, `styles-…`, lazy chunks
    `chunk-…js` (mixed-case hashes); fonts go to `dist/media/`. The plugin's
    `HASHED_FILENAME` (`Classes/WebServer/onMessage.py`) matches the
    upper-case names; the mixed-case chunk names are revalidated rather than
    cached for good.
  - The inline scripts of `index.html` are unchanged, so the plugin's CSP
    hashes still apply.
  - `ng serve` is Vite-based; `proxy.conf.js` keeps working as it is.
  - `@angular-devkit/build-angular` was replaced by `@angular/build`;
    webpack 5.112's kept-interface-import failure
    (angular/angular-cli#34580) no longer applies, though `import type` for
    interfaces is still the clearer form.

### What the 17 → 21 upgrade taught, for next time

Worth reading before the next Angular major (they held for 22):

- **Pin every `@angular/*` package to an exact version** on the `ng update`
  command line. Pinning only `core` and `cli` let the others resolve to the
  newest major and aborted the migration in a wall of peer conflicts; pinning by
  major still picked odd older patches for `animations` and
  `platform-browser-dynamic`.
- **`@angular-eslint` must move in the same command.** It pins `@angular/cli` to
  a version range, and the whole migration aborts before doing anything if it is
  left behind.
- **Check which dependencies actually block the target** rather than moving
  everything. At each step only three did, and `primeng` was able to skip
  Angular 18 entirely because its 17.x peers `^17 || ^18`.
- **PrimeNG theming moved twice.** `primeng/resources` (prebuilt CSS, gone in 18) → `@primeng/themes` (19) → `@primeuix/themes` (20+). The repository now
  uses styled mode, now through Optimus UI: the `Lara` preset via
  `provideOptimus()` in `app.module.ts`, with `cssLayer` set to
  `{ name: 'optimus', order: 'bootstrap, optimus' }` so the
  `@layer bootstrap, optimus` declaration in `main.scss` keeps working.
  Bootstrap will start winning cascade fights if that is lost.
- **Check how a migration interacts with anything this repository overrides.**
  The v18 migration replaced `HttpClientModule` with
  `provideHttpClient(withInterceptorsFromDi())` and appended it to the
  `providers` arrays of `AppModule` and `CoreModule`. That shipped a build in
  which **every REST call lost its `/rest-z4d/1` prefix**, hit the plugin's SPA
  fallback and failed with `Http failure during parsing` on a status 200 that
  was really `index.html`. Nothing rendered any data. See #265.

  The cause was provider ordering. `HttpClientModule` used to sit in `imports`,
  and an NgModule's imported providers are flattened **before** its own
  `providers`, so `CoreModule`'s `{ provide: HttpClient, useClass: HttpService }`
  came last and won. Moved into `providers` _after_ that override,
  `provideHttpClient` supplies its own `HttpClient` and wins instead —
  bypassing `HttpService`, which is what chains `ApiPrefixInterceptor`.

  **So: `provideHttpClient()` must be listed before the `HttpClient` override in
  `core.module.ts`, and `app.module.ts` must not call it at all.** Nothing in
  the type system or the build enforces this and the failure is silent, so both
  files carry a comment saying so. If you are ever debugging requests that 200
  with HTML, check this first.

- **`npm install` triggers the `postinstall` prettier script**, which reformats
  unrelated files that have drifted — `src/app/about/*.html` in particular.
  Use `npm install --ignore-scripts`, as CI does, or the diff fills with noise. Reverting a whole directory to clean it up
  will also throw away that directory's legitimate migration, which happened
  twice during this upgrade.

### Three angular-eslint rules are switched off on purpose

All three are recorded with their reasons in `eslint.config.js`. Do not run
`eslint --fix` expecting them to be harmless:

- **`prefer-standalone`** (arrived in angular-eslint 19) reports all 59
  `standalone: false` flags. `--fix` would strip them and break the build. This
  application is module-based by design; see `AGENTS.md`.
- **`prefer-inject`** (arrived in angular-eslint 20) reports 181 constructor
  injection sites across 52 files. Converting them is a codebase-wide style
  refactor, not a version bump. The schematic is
  `ng generate @angular/core:inject` if it is ever taken on deliberately.
- **`prefer-on-push-component-change-detection`** (angular-eslint 22) reports
  the `ChangeDetectionStrategy.Eager` the Angular 22 migration set on all 55
  components to keep zone.js-driven change detection. See "Angular 22: what
  the move changed" above.

ESLint is **10 with a flat config** (`eslint.config.js`, UI #420 Step 1c),
through the `angular-eslint` meta-package and `typescript-eslint` 8. The
`.eslintrc.json` / `.eslintignore` files are gone; do not add them back. The
rule sets are the same as before; `typescript-eslint` 8 renamed some rules
(`ban-types` became `no-empty-object-type`, `no-unsafe-function-type` and
`no-wrapper-object-types`), so an `eslint-disable` comment must use the new
name. `angular-eslint` moves with Angular (it pins `@angular/cli`); ESLint and
`typescript-eslint` do not.

### Deprecated packages still in use

It blocks nothing and is its own small change:

- **`@angular/animations`** — deprecated in favour of `animate.enter` /
  `animate.leave`. Still required by `BrowserAnimationsModule`, which
  `app.module.ts` imports, so this one waits for an Angular release that does
  not need it.

---

## Guidelines

- Follow `AGENTS.md`, imported at the top of this file (mandatory).
- One logical change per pull request.
- `npm run lint`, `npm run test:ci` and `npm run build` must pass before you
  propose a change.
- Match the surrounding code: module-based Angular, `ApiService` for all calls,
  translations in all six files.
- Remember that merging to `beta` publishes to `gh-pages`.
- Be explicit about what you have verified and what you have not. The unit
  tests cover little yet, so that distinction is still most of what a reviewer
  has.

---

## Useful References

- Plugin (REST API, settings): <https://github.com/zigbeefordomoticz/Domoticz-Zigbee>
- Plugin `AGENTS.md`: <https://github.com/zigbeefordomoticz/Domoticz-Zigbee/blob/stable9/AGENTS.md>
- Wiki: <https://zigbeefordomoticz.github.io/wiki/>
- Settings wiki page: <https://zigbeefordomoticz.github.io/wiki/en-eng/WebUI_Settings>

## Version & Branch Info

- Default / integration branch: `beta` (deploys on push)
- Published branch: `gh-pages`
- Angular: 22.3
- Node: 22
- Languages: en-US, fr-FR, de-DE, it-IT, nl-NL, es-ES

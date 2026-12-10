# AGENTS.md — Zigbee for Domoticz Web UI (Domoticz-Zigbee-UI)

## 🎯 Purpose of this File

This file provides **mandatory guidance for AI coding agents** working on the
**Domoticz-Zigbee-UI** repository, the Angular front end for the
[Zigbee for Domoticz](https://github.com/zigbeefordomoticz/Domoticz-Zigbee)
plugin.

Its goals:

- Provide architecture and runtime context
- Prevent changes that cannot build or that break the published UI
- Keep the front end aligned with the plugin's REST API
- Preserve the translation contract across six languages

Agents **must read and follow this file before proposing changes**.

Its sibling in the plugin repository is
[`AGENTS.md` in Domoticz-Zigbee](https://github.com/zigbeefordomoticz/Domoticz-Zigbee/blob/stable9/AGENTS.md).
`CLAUDE.md` in this repository is the deeper technical reference; this file is
the set of rules.

---

## ✅ Agent Quick Checklist (Read First)

Before writing or proposing any code change, verify ALL of the following:

### Environment

- [ ] Node.js **22** (Angular 22 needs `^22.22.3 || ^24.15.0 || >=26.0.0`; CI builds on 22; Node 20 is end-of-life)
- [ ] Target branch is `beta`
- [ ] `npm run lint` passes
- [ ] `npm run test:ci` passes
- [ ] `npm run build` passes

### Architecture

- [ ] Feature areas stay lazy-loaded `NgModule`s registered via `Shell.childRoutes()`
- [ ] All REST calls go through `src/app/services/api.service.ts` — never
      `HttpClient` directly from a component
- [ ] No back-end or Zigbee logic here; that belongs in the plugin repository

### Translations

- [ ] Every new user-visible string has a key in **all six** translation files
- [ ] Plugin settings use the **raw parameter name** as the key
- [ ] No key added to only `en-US.json`

### Dependencies

- [ ] No Angular major upgrade as a side effect of another change
- [ ] `package.json` and `package-lock.json` stay consistent
- [ ] No new runtime dependency without a clear need

### Deployment awareness

- [ ] You understand that **merging to `beta` publishes to `gh-pages`**

---

## 📌 Project Overview

- **What it is:** an Angular 22 single-page application, served by the plugin at
  `/z4d/`.
- **What it is not:** it contains no Zigbee logic, no Domoticz integration and
  no device handling. It is a client of the plugin's REST API.
- **Published artefact:** `dist/`, pushed to the `gh-pages` branch by CI.

The UI is useless without a running plugin. Any feature that needs data the
plugin does not already expose is a **two-repository change**.

---

## 🧠 High-Level Architecture (Actual Layout)

```
src/app/
├── core/          HTTP interceptors, i18n service, logger, route reuse strategy
├── shell/         Application frame wrapping all routes
├── services/      api.service.ts (every endpoint), header-service, version-service
├── shared/        Shared components, directives, models/
└── <feature>/     dashboard, device, group, network, admin, settings,
                   manufacturer, tools, about — each a lazy-loaded NgModule
```

- Routing: `src/app/app-routing.module.ts`, `PreloadAllModules`.
- API base path `/rest-z4d/1` comes from `environment.api_url` and is prepended
  by `core/http/api-prefix.interceptor.ts`. Opt out with
  `httpClient.disableApiPrefix()`.
- This is a **module-based** Angular app, not standalone components. Follow the
  existing pattern; do not convert parts of it to standalone piecemeal.

---

## 🌐 Relationship to the Plugin

The REST contract is defined by the plugin, in
`Classes/WebServer/WebServer.py`. The UI must follow it, not the other way
round.

- Endpoints are listed in the `routes` constant at the top of `api.service.ts`.
- If a response shape changes in the plugin, the model in
  `src/app/shared/models/` must change with it.
- **Do not invent endpoints.** If the data is not exposed, say so and propose
  the plugin-side change explicitly, rather than writing UI against an API that
  does not exist.
- When a change spans both repositories, state the ordering: the plugin side
  must ship first, or the UI will call a 404.

---

## 🗣️ Translation Discipline

Six languages ship: `en-US`, `fr-FR`, `de-DE`, `it-IT`, `nl-NL`, `es-ES`.

Rules:

1. **All six files or none.** A key added to `en-US.json` alone is a bug. ngx-translate
   falls back to printing the key itself, so the UI shows a raw identifier.
2. **Translations are compiled in, not loaded at runtime.** They are imported in
   `core/i18n.service.ts` and registered with `setTranslation`. Adding a
   _language_ requires editing `i18n.service.ts`, `environment.ts` and
   `environment.prod.ts`.
3. **Plugin settings are keyed by their raw parameter name.** The settings
   screens pass the parameter name from the plugin's `Classes/PluginConf.py`
   straight to `translate`, so a parameter `enablegroupmanagement` needs a
   top-level `"enablegroupmanagement"` key. Theme cards use
   `setting.header.<Theme>` and `setting.subtitle.<Theme>`.
4. **The key namespace is flat and shared.** A parameter name appearing in two
   plugin themes shares one label across both screens. Check for collisions
   before wording a label.
5. Keys are added by **appending**; do not reorder or reformat the existing
   files. `fr-FR.json` in particular contains blank lines and trailing
   whitespace that a naive JSON round-trip will silently rewrite, producing a
   large unreviewable diff. Insert text; do not re-serialise.

---

## 📦 Dependency Discipline

Angular was upgraded 17 → 21 in October 2026 and 21 → 22 in December 2026.
The state below is current; do not treat the dependency set as free to move.

- Angular is at **22.3** on **Node 22**, with TypeScript **6.0**. There are
  **no open advisories against `@angular/core`, `common`, `compiler` or
  `router`**.
- **Most new advisories can be fixed without an Angular major.** Check each one: an
  Angular **patch** release (`@angular/cli`, `@angular/build`)
  or an in-range `npm update <pkg>` usually clears it. Dependabot's grouped
  security PR often cannot install, because it reaches for a major
  (`vite` 8, for example). Close it and do the in-range update by hand
  instead. `npm audit fix` without `--force` is still not the tool: it rewrites
  the lockfile far beyond the advisory.
- **The build is `@angular/build:application` (esbuild), not webpack.** There
  is no `@angular-devkit/build-angular`, webpack or `webpack-dev-server` in the
  tree any more, and with them went both `overrides` entries (`sockjs` →
  `uuid`, `http-proxy-middleware`). Do not bring webpack back.
  `outputPath.browser` is `""` so `dist/` stays flat, with `index.html` at its
  root, as the plugin serves `www/z4d/`.
- `.github/dependabot.yml` **no longer pins Angular.** The Angular `ignore`
  block existed only because Angular was stuck at 17.3 and was removed with the
  upgrade. Do not reintroduce it without a reason that will still hold in six
  months. The one `ignore` entry left keeps `@types/node` on the Node major CI
  builds with (22); remove it when CI moves to Node 24. The `exclude-patterns`
  on the version-update groups are not a suppression: they route the
  Angular-coupled set to `angular` / `angular-major` (see the comment block in
  the file).
- **Never bump an Angular package on its own.** Angular, `@angular-devkit`,
  `@angular-eslint` / `angular-eslint`, `@openng/*`, `ng-bootstrap`,
  `ng-select`, `ngx-*` and `zone.js` move together or not at all. A PR that
  moves part of the set fails `npm ci` with `ERESOLVE`.
- **The table, slider and dialog components come from Optimus UI**
  (`@openng/optimus-ui`), the MIT-licensed community fork of PrimeNG 21. Do
  not bring `primeng` back: from 22 on it is no longer MIT (UI #420). Optimus
  UI 2.x peers Angular 22.
- **`@ng-select/ng-select` is on 24**, which renders every dropdown panel in
  a CDK overlay under `<body>`, not inside `<ng-select>`. Style the panel on
  its own (`.ng-dropdown-panel`, or a `panelClass`), never through an
  ancestor of the select: such a rule no longer matches. `appendTo` is not
  needed.
- **Angular majors are manual `ng update` branches**, every coupled package
  pinned on the command line (see `CLAUDE.md`). Dependabot cannot do them; its
  red `angular-major` pull request is the reminder, not something to suppress.
- **Keep `ChangeDetectionStrategy.Eager`** on components (Angular 22 defaults
  to OnPush, and these components depend on zone.js). OnPush is only for the
  heavy screens: the device list and the dashboard are (see `CLAUDE.md`).
  Moving any other component is its own change.
- **`tsconfig.app.json` is `"strict": true` and `"strictTemplates": true`,
  with no override.** Do not switch a strict flag off again. A field the
  plugin's answer fills is optional (`plugin?: Plugin`) and read with a
  guard; `!` is only for what is set before first use (`@ViewChild` of a
  template outside any `@if`, a form built in `ngOnInit`, an input set right
  after a modal opens). A mandatory template input is
  `@Input({ required: true })`. See `CLAUDE.md`.
- **Three angular-eslint rules are off on purpose** — `prefer-standalone`,
  `prefer-inject` and `prefer-on-push-component-change-detection`, with
  reasons recorded in `eslint.config.js`. Running
  `eslint --fix` on the first would strip `standalone: false` from all 59
  components and break the build.

See the Dependency State section of `CLAUDE.md` for the detail, including what
the five-step upgrade taught about `ng update`.

---

## 🌿 `beta` Branch Discipline

- `beta` is the default and integration branch.
- **A push to `beta` deploys to `gh-pages`.** There is no staging step. Treat a
  merge as a release.
- Never commit directly to `beta`; always use a branch and a pull request.
- CI runs `npm ci`, `npm run lint`, `npm run test:ci` and `npm run build` on
  every pull request.
  A red pull request does not get merged.

---

## 🔀 Pull Request Discipline — One PR, One Change

- One logical change per pull request.
- A dependency bump, a refactor and a feature are three pull requests.
- Translation additions for one feature belong with that feature; a sweeping
  translation audit is its own pull request.
- Describe the change, the reasoning, and anything you did **not** do.
- If you discover an unrelated defect while working, report it; do not fold a
  silent drive-by fix into an unrelated pull request. The one exception is a
  pre-existing lint error that your change makes CI fail on — fix it and say so.

---

## 🧪 Testing Reality

Unit tests run with **Vitest** through Angular's `@angular/build:unit-test`
builder (`ng test`), in Node with jsdom. Coverage is still small.

- `npm test` watches in a terminal; `npm run test:ci` runs once (CI).
- Specs are `src/**/*.spec.ts`, next to the file they test, compiled with
  `tsconfig.spec.json`. Import `describe` / `it` / `expect` from `vitest`;
  there are no globals.
- The `test-build` target in `angular.json` exists only for the test builder:
  the same `@angular/build:application` builder as `build`, with
  `tsconfig.spec.json`.
- `tsconfig.app.json` excludes `*.spec.ts` and the `worklog` symlink, so
  neither is compiled into the app.

Consequences for agents:

- A passing `test:ci` covers only what the specs cover. Say which specs
  exercise the change, or that none do.
- For anything behavioural, say plainly that it needs manual verification
  against a running plugin, and say how.
- A bug fix in pure logic (parsers, decoders, `shared/utils`) comes with a
  spec.

---

## 🚨 What NOT To Do (Summary)

- ❌ Do not bump Angular, or any Angular-coupled package, outside a dedicated
  upgrade pull request
- ❌ Do not add a translation key to only one language file
- ❌ Do not re-serialise the translation JSON files; append text instead
- ❌ Do not call `HttpClient` from a component; go through `api.service.ts`
- ❌ Do not invent REST endpoints the plugin does not expose
- ❌ Do not add Zigbee, Domoticz or device logic to this repository
- ❌ Do not commit your local `proxy.conf.js` target address
- ❌ Do not commit directly to `beta` — it publishes
- ❌ Do not claim a change is tested when no spec exercises it
- ❌ Do not bundle unrelated changes into one pull request
- ❌ Do not reintroduce `ignore` entries for Angular-coupled packages in
  `.github/dependabot.yml`
- ❌ Do not run `eslint --fix` for `prefer-standalone`; it breaks the build

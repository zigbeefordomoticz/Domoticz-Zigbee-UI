// @ts-check
// ESLint flat config (ESLint 9+), replacing .eslintrc.json and .eslintignore
// (UI #420 Step 1c). Same rule sets as before: angular-eslint recommended,
// typescript-eslint recommended, prettier last, and the template rules.
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const prettier = require('eslint-config-prettier/flat');

module.exports = defineConfig([
  {
    ignores: ['dist/**', '.angular/**', 'coverage/**']
  },
  {
    files: ['**/*.ts'],
    extends: [tseslint.configs.recommended, angular.configs.tsRecommended, prettier],
    // Lints the inline templates of components as HTML (the old
    // process-inline-templates override on *.component.ts).
    processor: angular.processInlineTemplates,
    rules: {
      // typescript-eslint 8 dropped its no-loss-of-precision from
      // `recommended` (ESLint core handles TypeScript now); 7 had it on.
      'no-loss-of-precision': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
      // This application is deliberately module-based: every feature is an
      // NgModule lazy-loaded through Shell.childRoutes(). angular-eslint 19
      // turns prefer-standalone on by default, which errors on all the
      // `standalone: false` flags the v19 migration added. Running --fix
      // would strip them and break the build. Converting to standalone is a
      // separate project; see AGENTS.md.
      '@angular-eslint/prefer-standalone': 'off',
      // Off for the same reason as prefer-standalone above: angular-eslint 20
      // turns this on by default and it reports every constructor injection
      // site. Converting them to inject() is a codebase-wide style refactor
      // with its own review burden, not part of an Angular version bump. The
      // schematic to do it is `ng generate @angular/core:inject` if it is
      // ever taken on as its own change.
      '@angular-eslint/prefer-inject': 'off',
      // Angular 22 made OnPush the default change detection. The v22
      // migration therefore set `ChangeDetectionStrategy.Eager` on every
      // component, which keeps Angular 21's behaviour, and angular-eslint 22
      // reports each of them. The components assign fields inside
      // subscriptions and rely on zone.js to redraw: under OnPush those
      // screens would silently stop updating. Moving to OnPush (with signals
      // or markForCheck) is a project of its own, component by component.
      '@angular-eslint/prefer-on-push-component-change-detection': 'off',
      '@angular-eslint/component-class-suffix': [
        'error',
        {
          suffixes: ['Component', 'Page']
        }
      ],
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase'
        }
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case'
        }
      ]
    }
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended]
  }
]);

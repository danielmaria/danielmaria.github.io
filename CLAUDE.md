# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Git commands

Prefix **every** git command with the proxy unset, in the same shell invocation:

```bash
unset http_proxy && unset https_proxy && unset HTTP_PROXY && unset HTTPS_PROXY && git status
```

## Commands

```bash
npm ci                    # install (CI uses Node 18); CYPRESS_INSTALL_BINARY=0 skips the Cypress download
npm start                 # dev server on http://localhost:4200
npm run build             # production build into dist/danielmaria.github.io
npm test                  # Karma/Jasmine, headless Chrome, single run
npm test -- --include='src/app/shared/pipe/**/*.spec.ts'   # single spec
npm run e2e               # starts the dev server, then runs Cypress
npm run cypress:run -- --spec cypress/e2e/header.cy.ts     # single e2e spec (needs npm start running)
```

There is no linter configured.

**Unit tests are currently broken:** `npm test` executes 0 specs and fails with `__webpack_require__(...).context is not a function`, because `src/test.ts` still uses the `require.context` discovery that newer Angular CLI versions dropped. Removing that block (and its `declare const require`) lets specs run and makes `--include` work, but exposes 3 failing specs (`CoursesComponent` ×2, `ExperienceComponent should show project`), so a failure there is not necessarily caused by your change.

The production build warns about the 500 kB initial bundle budget but fails at 1 MB; it is already at about 947 kB, so be careful when adding dependencies.

## Deployment

A push to `master` triggers `.github/workflows/build-deploy.yml`, which builds and publishes `dist/` to the `page` branch (GitHub Pages, https://danielmaria.github.io/). The unit test and Cypress steps are commented out there, so nothing but the build guards a deploy. Never edit `page` by hand.

## Architecture

Single-page Angular 17 résumé site: NgModule-based (everything is declared in `src/app/app.module.ts`), with no router and no backend.

**The content lives in the translation files, not in the components.** `src/assets/i18n/uk.json` (English, default) and `br.json` (Portuguese) hold plain strings and also whole objects and arrays. `HomeComponent`'s template passes them through the `translate` pipe straight into component inputs, e.g. `[experience]="'experience_swisscom' | translate"` and `[courses]="'courses' | translate"`. The shapes are in `src/app/interfaces/`. Consequently:

- Make every content change in both JSON files, keeping their keys in sync.
- A new job needs an `experience_*` object in both files, a logo in `src/assets/img/company/`, and an `<app-experience>` in `home.component.html`.
- Project `description` (large screens) and `shortDescription` (small screens) are HTML rendered with `innerHTML`; fill in both.
- Courses: `date` is `MM/DD/YYYY` and is sorted newest first by `CoursesComponent`; `duration` is in minutes, shown as hours by the `hoursAvg` pipe; `certification` is the PDF's name in `src/assets/courses/` without `.pdf`.
- The `*Degree` strings are split on `-` by the header, which shows only the first two parts, so use exactly one hyphen.
- Language codes (`uk`, `br`) double as JSON file names and flag image names in `src/assets/img/flags/`.

**Layouts are duplicated by breakpoint.** The header template has separate mobile (`d-lg-none`) and desktop (`d-none d-lg-block`) markup, so changes usually go in both. Cypress counts elements across both copies (e.g. 6 social buttons). The courses section is hidden below `lg`.

Icons from `ngx-bootstrap-icons` must be added to the `icons` object in `app.module.ts` before `<i-bs name="...">` can render them.

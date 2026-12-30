# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Git commands

Prefix **every** git command with the proxy unset, in the same shell invocation:

```bash
unset http_proxy && unset https_proxy && unset HTTP_PROXY && unset HTTPS_PROXY && git status
```

Never add Claude as a co-author: no `Co-Authored-By: Claude` line in any commit message.

## Commands

```bash
npm ci                    # install (CI uses Node 24; 24.15 or newer is needed); CYPRESS_INSTALL_BINARY=0 skips the Cypress download
npm start                 # dev server on http://localhost:4200
npm run build             # production build into dist/danielmaria.github.io
npm test                  # Karma/Jasmine, headless Chrome, single run
npm test -- --include='src/app/shared/pipe/**/*.spec.ts'   # single spec
npm run e2e               # starts the dev server, then runs Cypress
npm run cypress:run -- --spec cypress/e2e/header.cy.ts     # single e2e spec (needs npm start running)
```

There is no linter configured.

The production build warns about the 500 kB initial bundle budget but fails at 1 MB; it is at about 583 kB. pdf.js is loaded on demand: `app-pdf-viewer` wraps `app-pdf-frame` in `@defer`, so keep `PdfViewerModule` imported only there.

Keep `@ngx-translate/core` at 15: from 16 on, numbers and booleans inside translated objects come out `undefined`, which breaks course durations and project `speed`/`draft`. Keep `ng2-pdf-viewer` at 10: 11 ships a pdf.js that needs very new browsers.

## Deployment

A push to `master` triggers `.github/workflows/build-deploy.yml`, which builds and publishes `dist/` to the `page` branch (GitHub Pages, https://danielmaria.github.io/). The unit test and Cypress steps are commented out there, so nothing but the build guards a deploy. Never edit `page` by hand.

## Architecture

Single-page Angular 22 résumé site: NgModule-based (everything is declared in `src/app/app.module.ts`), with no router and no backend.

**The content lives in the translation files, not in the components.** `src/assets/i18n/uk.json` (English, default) and `br.json` (Portuguese) hold plain strings and also whole objects and arrays. `HomeComponent`'s template passes them through the `translate` pipe straight into component inputs, e.g. `[courses]="'courses' | translate"`; until the file loads, those inputs are not arrays. Interface labels are under `ui`. The shapes are in `src/app/interfaces/`. Consequently:

- Make every content change in both JSON files, keeping their keys in sync.
- A new job needs an `experience_*` object in both files, a logo in `src/assets/img/company/`, and its key in `HomeComponent.experiences`.
- Project `description` (large screens) and `shortDescription` (small screens) are HTML rendered with `innerHTML`; fill in both. `description` is split on `<br>`: the first paragraph always shows, the rest open with "Read more".
- Own projects are the `projects` array (`src/app/interfaces/project.ts`). `media` is a file in `src/assets/projects/`: `.mp4`/`.webm` autoplays muted in the phone frame (`app-phone`) while on screen, `.gif`/`.webp` shows as an image. `speed` slows a video down (0.6 = 60%). `credit` prints an attribution under the card. Entries with `"draft": true` show on the dev server only; with nothing but drafts, a production build leaves out the section and its menu link.
- Courses: `date` is `MM/DD/YYYY` and is sorted newest first by `CoursesComponent`; `duration` is in minutes, shown as hours by the `hoursAvg` pipe; `certification` is the PDF's name in `src/assets/courses/` without `.pdf`.
- The `*Degree` strings are split on `-` by the header, which shows only the first two parts, so use exactly one hyphen.
- Language codes (`uk`, `br`) are the JSON file names; the header maps them to EN/PT.

**Styling.** Colours, chips, buttons and the `.wrap` container are global in `src/styles.css`; the rest is per component, where the build fails above 4 kB of CSS per component. Scroll reveals are `data-aos` attributes, initialised once in `HomeComponent`. All motion must stop under `prefers-reduced-motion`.

Icons from `ngx-bootstrap-icons` must be added to the `icons` object in `app.module.ts` before `<i-bs name="...">` can render them.

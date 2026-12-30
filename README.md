# Daniel Maria da Silva: portfolio

[![Test, Build and Deploy](https://github.com/danielmaria/danielmaria.github.io/actions/workflows/build-deploy.yml/badge.svg)](https://github.com/danielmaria/danielmaria.github.io/actions/workflows/build-deploy.yml)
[![Angular 22](https://img.shields.io/badge/Angular-22-dd0031?logo=angular)](https://angular.dev/)

My résumé and portfolio in a single page: who I am, the projects I build and support, my work experience and my certificates, in English and Portuguese.

**See it live: [danielmaria.github.io](https://danielmaria.github.io/)**

[![Top of the page, with my photo and the technologies I use orbiting around it](docs/home.jpg)](https://danielmaria.github.io/)

## What's on the page

- **Projects**, each with a recording of the app playing inside a phone.
- **Work**, from my current role back to 2016.
- **Certificates**, with a search field and the PDF of each course that has one.
- **English and Portuguese**, switched without reloading the page.
- **Animations** that turn off for visitors who prefer reduced motion.

![Projects section, with phone recordings of Purezza Sorvetão and Your Virtual Trainer](docs/projects.jpg)

## Projects shown

| Project | What it is | Link |
|---|---|---|
| Purezza Sorvetão | Website and online ordering for a protein ice cream maker | [Open](https://purezzasorvetao.web.app/) |
| Your Virtual Trainer | Workout plans and progress tracking for coaches and their clients | [Open](https://yourvirtualtrainer.web.app/) |
| Farol da Bruxa | Website and private client area for a therapeutic tarot service | [Open](https://faroldabruxa.web.app) |
| Agile Team Poker | Real-time card game to assess the health of agile teams | [Code](https://github.com/danielmaria/agile-team-poker) |

## Built with

Angular 22, TypeScript, Bootstrap 5, ngx-translate and AOS. Tested with Jasmine, Karma and Cypress. Hosted on GitHub Pages.

## Run it locally

You need Node.js 24.15 or newer.

```bash
git clone https://github.com/danielmaria/danielmaria.github.io.git
cd danielmaria.github.io
npm ci
npm start
```

Then open http://localhost:4200.

| Command | What it does |
|---|---|
| `npm start` | Starts the development server |
| `npm test` | Runs the unit tests once, in headless Chrome |
| `npm run e2e` | Starts the site and runs the Cypress tests |
| `npm run build` | Creates the production build in `dist/` |

## Update the content

The texts are not in the components. They are in two files, one per language, and every change goes in both:

- `src/assets/i18n/uk.json` (English)
- `src/assets/i18n/br.json` (Portuguese)

| To change | Edit | Files go in |
|---|---|---|
| Presentation | `apresentation` | |
| Projects | `projects` | `src/assets/projects/` (video and first frame) |
| Work | `experience_*`; list a new job in `HomeComponent` too | `src/assets/img/company/` (logo) |
| Certificates | `courses` | `src/assets/courses/` (PDF) |

[CLAUDE.md](CLAUDE.md) explains the format of each field and the architecture in more detail.

## Deployment

Every push to `master` starts a [GitHub Actions workflow](.github/workflows/build-deploy.yml) that builds the site and publishes it to the `page` branch, which GitHub Pages serves. The workflow doesn't run the tests, so run `npm test` before pushing.

## Contact

[LinkedIn](https://www.linkedin.com/in/danielmariadasilva) · [GitHub](https://github.com/danielmaria)

Exercise images in the Your Virtual Trainer recording © [Gym visual](https://gymvisual.com/).

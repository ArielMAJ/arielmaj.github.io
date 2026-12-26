# arielmaj.github.io

My portfolio website: https://ariel.artadevs.tech

Next.js (App Router), React, TypeScript and Tailwind CSS.

```bash
yarn install
yarn dev      # http://localhost:3000
yarn lint
yarn compile  # checks the types
yarn build
yarn check:all # what every pull request checks, without changing the files
yarn e2e       # browser tests, on a computer and a phone
```

The first time, `npx playwright install chromium` downloads the browser of the tests.

How the parts fit together: [docs/architecture.md](docs/architecture.md).

## Languages

English (`/`), Brazilian Portuguese (`/pt`) and Spanish (`/es`), with [next-intl](https://next-intl.dev). The site
opens in the first of these that it supports: the language chosen before, the languages of the browser, the language of
the visitor's country, and English.

- The texts are in `src/messages`, one file per language.
- What doesn't change with the language (dates, links, images, technologies) is in `src/data/content.ts`.

To add a language, add it to `src/i18n/routing.ts` and `src/i18n/messages.ts`, create its file in `src/messages`, and
pick its flag in `src/components/LanguageMenu.tsx`. A missing text or flag fails the build.

## Resume

The download button gives the resume in the language of the page. The three PDFs in `public/` are made from
`resume/*.tex`, with XeLaTeX and the font Liberation Sans Narrow:

```bash
resume/build.sh
```

It fails if one of them doesn't fit in one page.

## Light and dark modes

[next-themes](https://github.com/pacocoursey/next-themes) follows the system until the visitor picks a mode. The colors
of both modes are variables in `src/globalStyles.css`, used as Tailwind classes such as `bg-surface` and `text-body`.

## Security

- `next.config.ts` has the security headers. A new app in the portfolio needs its address there too, or the browser
  won't open it inside the page.
- Every pull request, and once a week, looks for known vulnerabilities, dangerous code and secrets.
- Dependabot proposes updates to `dev` every month.

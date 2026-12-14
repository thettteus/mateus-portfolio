# mattbuilds.io

Portfolio of Matt P. S., product engineer. Live at [mattbuilds.io](https://mattbuilds.io).

## Stack

- Next.js 15 (App Router, static pages), React 19, TypeScript
- SCSS: one token file, light and dark themes, no CSS framework
- Diagrams and canvas drawings are hand-written SVG and Canvas 2D

## Languages

English lives at `/`; Portuguese, Spanish, French, German and Chinese at `/pt`, `/es`, `/fr`, `/de` and `/zh`.
Copy is in `i18n/dictionaries/*.ts`, typed against `en.ts`, so a missing key fails the type check.
`middleware.ts` picks the locale from the `NEXT_LOCALE` cookie or `Accept-Language`. Essays are English only.

## Layout

```
app/[locale]/          page, layout, essays
app/sitemap.ts         sitemap with hreflang alternates
components/sections/   one folder per page section
i18n/                  locales, dictionaries, path helpers
styles/base/           globals.scss
public/llms.txt        plain-text summary for LLM crawlers
```

## Run

```bash
npm install
npm run dev
```

`GITHUB_TOKEN` (optional) raises the GitHub API limit for the "updated" dates on project cards.

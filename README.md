# mattbuilds.io

Portfolio of Matt P. S., product engineer. Live at [mattbuilds.io](https://mattbuilds.io).

## Stack

- Next.js 15 (App Router, static pages), React 19, TypeScript
- SCSS: one token file, light and dark themes, no CSS framework
- Diagrams and canvas drawings are hand-written SVG and Canvas 2D

## Languages

English lives at `/`; Portuguese, Spanish, French, German and Chinese at `/pt`, `/es`, `/fr`, `/de` and `/zh`.
Copy is in `i18n/dictionaries/*.ts`, typed against `en.ts`, so a missing key fails the type check.
The site defaults to English at `/`. The `NEXT_LOCALE` cookie preserves an explicitly selected language; browser `Accept-Language` does not change the default. Essays live in `content/essays/<slug>/<locale>.tsx`, one file per language; code samples are shared in `code.ts`.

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

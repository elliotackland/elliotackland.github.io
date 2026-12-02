# elliotackland.com

Portfolio site built with [Astro](https://astro.build). It runs on its own design tokens: JSON in `tokens/`, turned into CSS by Style Dictionary (`scripts/build-tokens.mjs`). Base tokens are used for resolution only and never published to the CSS.

## Run locally

```bash
npm install
npm run dev        # builds tokens, then starts http://localhost:4321
```

## Edit content

- Case studies: `src/content/work/en/*.md` and `src/content/work/es/*.md` (same file names; frontmatter = the facts table at the top of each page)
- Interface text in both languages: `src/i18n/ui.ts`
- Page layouts shared by both languages: `src/views/`
- Email, LinkedIn: `src/site.config.ts` (replace the placeholders before publishing)
- Lab items: `src/views/Lab.astro`
- About: `src/views/About.astro`
- Summary for AI assistants: `public/llms.txt`
- Images: `public/images/`

## Tokens

| File | Becomes |
| --- | --- |
| `tokens/base/*.json` | Not published (resolution only) |
| `tokens/semantic/light.json`, `dark.json` | `--ea-color-*` per theme |
| `tokens/semantic/comfortable.json`, `compact.json` | `--ea-space-*`, `--ea-font-*` per density |

Run `npm run tokens` after editing any token file.

## Languages

English lives at `/`, Spanish at `/es/`. The EN / ES switch in the header links each page to its translation.

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. In Vercel, choose **Add New → Project**, import the repository. Vercel detects Astro; keep the defaults (build `npm run build`, output `dist`).
3. Add your domain under **Settings → Domains**, and update `site` in `astro.config.mjs` to match.

## Deploy to GitHub Pages instead

Use the official Astro action (`withastro/action`) and set `site` (and `base` if it isn't a user site) in `astro.config.mjs`.

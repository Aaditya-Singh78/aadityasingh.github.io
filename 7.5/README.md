# aadityasingh.org

Portfolio site, built with [Astro](https://astro.build). It's designed from the point of view of the person
reading it: a hiring manager with a stack of applications. The requirements live in
[`../docs/hiringManagerRequirements.md`](../docs/hiringManagerRequirements.md).

## Run it

Astro 7 needs **Node 22.23.4 or newer**. This repo pins Node 24 in `.nvmrc`.

```sh
nvm use          # picks Node 24 from .nvmrc
npm install
npm run dev      # http://localhost:4321
```

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Build to `dist/` |
| `npm run check` | Build, then audit (see below). **CI runs this.** |
| `npm run audit` | Audit an existing `dist/` |
| `npm run assets` | Regenerate favicon, touch icon and social preview from `src/data/profile.ts` |

## Where to edit content

Everything on the site comes from typed data files, so a page can't drift from the structure a reader expects.

| To change | Edit |
| :-- | :-- |
| Name, headline, one-line pitch, availability, links | `src/data/profile.ts` |
| Case studies and "more work" | `src/data/projects.ts` |
| Experience, education, certifications, leadership | `src/data/experience.ts` |
| Skills (and which work proves each one) | `src/data/skills.ts` |
| Resume | replace `public/Aaditya-Singh-Resume.pdf` |
| Colours, type, spacing | tokens at the top of `src/styles/global.css` |

Each case study has optional fields (`team`, `decisions`, `reflection`, `artifacts`, `links`). A section with no
data isn't rendered. Fill them in, since they're what separates a case study from a list of screenshots.
Screenshots go in `public/work/<slug>/`.

## The audit

`npm run check` fails (exit 1) on:

- **Template leftovers or placeholders** in the built pages (`Astro Basics`, `TODO`, `[X]`, `lorem ipsum`, …)
- **Broken internal links or anchors**
- **Performance-budget overruns** (budgets are at the top of `scripts/audit.mjs`)

It also checks SEO basics (titles, descriptions, canonicals, one `h1`, JSON-LD) and PWA files (manifest, icons, service worker, offline page).

It also prints external links to verify by hand, and **warnings** for content only the owner can supply.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.
One-time setup: repo **Settings → Pages → Source: GitHub Actions**, and set the custom domain there.

## Contact form delivery

Follow [the Apps Script setup guide](apps-script/README.md) to enable both Submit buttons on GitHub Pages.

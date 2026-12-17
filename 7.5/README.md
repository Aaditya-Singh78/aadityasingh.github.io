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

## Publish to GitHub Pages

The [Pages workflow](../.github/workflows/deploy.yml) runs on pull requests, pushes to
`main` and manual runs. Only pushes and manual runs on `main` can deploy.
The workflow uses Node from `.nvmrc`, installs from the lockfile, tests the Apps Script
receiver with stubbed services, builds Astro and audits the output. It publishes only
`7.5/dist/`. Keep generated files out of Git.

### First publication

1. In [Settings → Pages](https://github.com/Aaditya-Singh78/aadityasingh.github.io/settings/pages),
   choose **GitHub Actions** under **Build and deployment → Source**.
2. Set the custom domain to **www.aadityasingh.org**. The DNS CNAME for `www` should point
   to `aaditya-singh78.github.io`. Enable **Enforce HTTPS** when the certificate is ready.
   The root [CNAME](../CNAME) records the intended hostname for the build checks.
   Configure the domain in Pages settings as well.
3. If the contact receiver is deployed, set the repository Actions variable
   `PUBLIC_CONTACT_ENDPOINT` to the public Apps Script web app URL. Omit it to keep
   submissions disabled. Changing this variable requires a new build.
4. Merge the workflow into `main`. Watch the [Pages workflow](https://github.com/Aaditya-Singh78/aadityasingh.github.io/actions/workflows/deploy.yml).
   To republish the current site, choose **Run workflow** and select **main**.
5. Open [the homepage](https://www.aadityasingh.org/), [a case study](https://www.aadityasingh.org/work/triply/)
   and [the sitemap](https://www.aadityasingh.org/sitemap.xml). Check a fresh browser session
   so the service worker cannot mask a failed deployment.

### Troubleshooting

- A successful demo job does not deploy anything. Check that the **Publish to GitHub Pages**
  job completed and that the `github-pages` environment accepts deployments from `main`.
- If the domain check fails, align `CNAME`, `astro.config.mjs` and `src/data/profile.ts`.
  The site uses root-relative URLs and needs the custom domain. The repository name differs
  from the account's default Pages hostname, so the project subpath is not interchangeable.
- To roll back, revert the faulty change on `main` through the usual review process.
  The resulting push builds and publishes the reverted site.

## Contact form delivery

Follow [the Apps Script setup guide](apps-script/README.md) to enable both Submit buttons on GitHub Pages.

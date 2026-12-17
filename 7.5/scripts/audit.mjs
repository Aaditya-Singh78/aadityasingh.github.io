// Post-build audit: turns the hiring-manager requirements into checks.
// Run after a build:  npm run check   (or `npm run audit` if dist/ exists)
//
// FAILS the run (exit 1) on things a hiring manager treats as instant rejects:
//   RF01  template leftovers or placeholder text in the built pages
//   RF02  broken internal links or anchors
//   UI-10 performance budget overruns
// WARNS (does not fail) about content only the owner can supply.
//
// Needs Node >= 22.18 (runs the .ts data files directly).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { experience } from '../src/data/experience.ts';
import { profile } from '../src/data/profile.ts';
import { projects } from '../src/data/projects.ts';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
if (!existsSync(dist)) {
  console.error('dist/ not found. Run `npm run build` first (or use `npm run check`).');
  process.exit(1);
}

// Budgets are uncompressed bytes. Tune them here, in one place.
const BUDGET = {
  htmlPerPage: 30 * 1024,
  firstLoadPerPage: 60 * 1024, // html + css + js a page needs, excluding images and the PDF
  totalCss: 25 * 1024,
  totalJs: 10 * 1024,
  perImage: 150 * 1024,
  pdf: 500 * 1024,
};

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
const files = walk(dist);
const pages = files.filter((f) => f.endsWith('.html'));
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
const rel = (f) => '/' + relative(dist, f);
const sizeOf = (f) => statSync(f).size;

let failures = 0;
const fail = (msg) => {
  failures++;
  console.log(`  ✗ ${msg}`);
};
const pass = (msg) => console.log(`  ✓ ${msg}`);
const warn = (msg) => console.log(`  ! ${msg}`);
const heading = (t) => console.log(`\n${t}`);

// ---------------------------------------------------------------- RF01
heading('Template leftovers and placeholders (RF01)');
const banned = [
  /astro basics/i,
  /lorem ipsum/i,
  /\[X\]/,
  /\bTODO\b/,
  /to get started, open the/i,
  /what['’]s new in astro/i,
  /example\.com/i,
];
let leftovers = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const re of banned) {
    if (re.test(html)) {
      fail(`${rel(page)} matches ${re}`);
      leftovers++;
    }
  }
}
if (!leftovers) pass(`none found in ${pages.length} pages`);

// ---------------------------------------------------------------- RF02
heading('Internal links and anchors (RF02)');
const resolveTarget = (path) => {
  const clean = decodeURI(path);
  const candidates = clean.endsWith('/')
    ? [join(dist, clean, 'index.html')]
    : extname(clean)
      ? [join(dist, clean)]
      : [join(dist, clean, 'index.html'), join(dist, `${clean}.html`)];
  return candidates.find(existsSync);
};
const idCache = new Map();
const idsOf = (file) => {
  if (!idCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
};

const external = new Map(); // url -> pages that use it
let checked = 0;
let broken = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, attr, raw] of html.matchAll(/\s(href|src|content)="([^"]*)"/g)) {
    let value = raw.trim();
    if (!value || /^(mailto:|tel:|data:|javascript:)/.test(value)) continue;
    if (value.startsWith(profile.siteUrl)) value = value.slice(profile.siteUrl.length) || '/';
    if (/^https?:\/\//.test(value)) {
      if (attr === 'href') (external.get(value) ?? external.set(value, new Set()).get(value)).add(rel(page));
      continue;
    }
    if (attr === 'content' && !value.startsWith('/')) continue; // ordinary meta text
    const [pathPart, hash] = value.split('#');
    const target = pathPart ? resolveTarget(pathPart) : page;
    checked++;
    if (!target) {
      fail(`${rel(page)} -> ${value} (no such file)`);
      broken++;
    } else if (hash && !idsOf(target).has(hash)) {
      fail(`${rel(page)} -> ${value} (no element with id "${hash}")`);
      broken++;
    }
  }
}
if (!broken) pass(`${checked} internal links, files and anchors resolve`);

// --------------------------------------------------------------- UI-10
heading('Performance budget (UI-10)');
const css = files.filter((f) => f.endsWith('.css'));
const js = files.filter((f) => f.endsWith('.js'));
const sum = (list) => list.reduce((n, f) => n + sizeOf(f), 0);

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const linked = [...html.matchAll(/\s(?:href|src)="(\/_astro\/[^"]+\.(?:css|js))"/g)].map((m) =>
    join(dist, m[1]),
  );
  const own = sizeOf(page);
  const firstLoad = own + linked.filter(existsSync).reduce((n, f) => n + sizeOf(f), 0);
  if (own > BUDGET.htmlPerPage) fail(`${rel(page)} HTML is ${kb(own)} (budget ${kb(BUDGET.htmlPerPage)})`);
  if (firstLoad > BUDGET.firstLoadPerPage)
    fail(`${rel(page)} first load is ${kb(firstLoad)} (budget ${kb(BUDGET.firstLoadPerPage)})`);
}
if (sum(css) > BUDGET.totalCss) fail(`CSS files total ${kb(sum(css))} (budget ${kb(BUDGET.totalCss)})`);
if (sum(js) > BUDGET.totalJs) fail(`JS files total ${kb(sum(js))} (budget ${kb(BUDGET.totalJs)})`);
for (const f of files.filter((f) => /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(f))) {
  if (sizeOf(f) > BUDGET.perImage) fail(`${rel(f)} is ${kb(sizeOf(f))} (budget ${kb(BUDGET.perImage)})`);
}
for (const f of files.filter((f) => f.endsWith('.pdf'))) {
  if (sizeOf(f) > BUDGET.pdf) fail(`${rel(f)} is ${kb(sizeOf(f))} (budget ${kb(BUDGET.pdf)})`);
}
const biggest = Math.max(...pages.map((p) => sizeOf(p)));
console.log(
  `    pages: ${pages.length}, largest HTML ${kb(biggest)}, CSS files ${kb(sum(css))}, JS files ${kb(sum(js))}`,
);
if (!failures) pass('all budgets met');

// ------------------------------------------------------------ SEO and a11y
heading('SEO and accessibility basics');
let seoIssues = 0;
const seoFail = (m) => {
  seoIssues++;
  fail(m);
};
const titles = new Map();
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const name = rel(page);
  const noindex = /name="robots" content="noindex"/.test(html);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (!title) seoFail(`${name} has no <title>`);
  if (title.length > 70) seoFail(`${name} title is ${title.length} chars (keep under 70)`);
  if (!desc) seoFail(`${name} has no meta description`);
  if (desc.length > 160) seoFail(`${name} description is ${desc.length} chars (keep under 160)`);
  if (!noindex) {
    if (titles.has(title)) seoFail(`${name} shares its title with ${titles.get(title)}`);
    titles.set(title, name);
    if (!/<link rel="canonical"/.test(html)) seoFail(`${name} has no canonical link`);
  }
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) seoFail(`${name} must have exactly one <h1>`);
  if (!/<html lang="/.test(html)) seoFail(`${name} has no lang attribute`);
  for (const img of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(img[0])) seoFail(`${name} has an <img> without alt`);
  for (const [, body] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(body);
    } catch {
      seoFail(`${name} has invalid JSON-LD`);
    }
  }
}
for (const f of ['sitemap.xml', 'robots.txt']) if (!existsSync(join(dist, f))) seoFail(`/${f} is missing`);
if (!seoIssues) pass(`${pages.length} pages: titles, descriptions, canonicals, one h1, alt text, JSON-LD`);

heading('PWA');
let pwaIssues = 0;
const pwaFail = (m) => {
  pwaIssues++;
  fail(m);
};
if (!existsSync(join(dist, 'sw.js'))) pwaFail('/sw.js is missing');
if (!existsSync(join(dist, 'offline/index.html'))) pwaFail('/offline/ page is missing');
try {
  const manifest = JSON.parse(readFileSync(join(dist, 'manifest.webmanifest'), 'utf8'));
  for (const k of ['name', 'short_name', 'start_url', 'display', 'theme_color', 'background_color']) if (!manifest[k]) pwaFail(`manifest is missing "${k}"`);
  const sizes = new Set();
  for (const icon of manifest.icons ?? []) {
    if (!existsSync(join(dist, icon.src))) pwaFail(`manifest icon ${icon.src} does not exist`);
    sizes.add(icon.sizes);
  }
  if (!sizes.has('192x192') || !sizes.has('512x512')) pwaFail('manifest needs 192x192 and 512x512 icons');
  if (!(manifest.icons ?? []).some((i) => i.purpose === 'maskable')) pwaFail('manifest needs a maskable icon');
} catch {
  pwaFail('manifest.webmanifest is missing or invalid JSON');
}
if (!pwaIssues) pass('manifest, icons (incl. maskable), service worker and offline page present');

// ------------------------------------------------------- external links
heading(`External links to verify by hand before launch (${external.size})`);
for (const [url, from] of [...external].sort()) console.log(`    ${url}  (${[...from].length} page${from.size > 1 ? 's' : ''})`);

// --------------------------------------------------------- content gaps
heading('Content only you can supply (warnings, not failures)');
const gaps = [];
for (const p of projects) {
  const missing = [];
  if (!p.team) missing.push('team (solo or team size)');
  if (!p.decisions?.length) missing.push('decisions and trade-offs');
  if (!p.reflection?.length) missing.push('reflection (what you would change)');
  if (!p.artifacts?.length) missing.push('artifacts (screenshots, PRD excerpt)');
  if (!p.links?.length) missing.push('links (demo, repo, PRD)');
  if (missing.length) gaps.push(`${p.slug}: ${missing.join('; ')}`);
}
for (const r of experience) if (!r.points.length) gaps.push(`experience "${r.id}": no bullets yet`);
if (!profile.location) gaps.push('profile.location is not set (hiring managers look for it)');
if (!profile.availableFrom) gaps.push('profile.availableFrom is not set (start date)');
if (gaps.length) for (const g of gaps) warn(g);
else pass('nothing missing');

console.log(failures ? `\n${failures} failure(s). Fix before launch.\n` : '\nAudit passed.\n');
process.exit(failures ? 1 : 0);

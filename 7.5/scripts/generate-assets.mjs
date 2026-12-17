// Run npm run assets after changing the monogram or profile.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { profile } from '../src/data/profile.ts';

const out = name => fileURLToPath(new URL('../public/' + name, import.meta.url));
const mark = fileURLToPath(new URL('../src/assets/monogram.png', import.meta.url));
const pine = '#093633';
const png = size => sharp(mark).resize(size).png({palette:true}).toBuffer();
const data = (await png(96)).toString('base64');
writeFileSync(out('favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><image width="96" height="96" href="data:image/png;base64,${data}"/></svg>`);
for (const [size, name, scale] of [
  [32, 'favicon-32', 1], [96, 'signature', 1], [180, 'apple-touch-icon', .8],
  [192, 'icon-192', .8], [512, 'icon-512', .8], [512, 'icon-maskable-512', .62],
]) {
  await sharp({create:{width:size,height:size,channels:4,background:scale === 1 ? 'transparent' : pine}})
    .composite([{input:await png(Math.round(size * scale))}])
    .png({palette:true}).toFile(out(name + '.png'));
}

const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const title = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <text x="70" y="260" fill="#093633" font-family="Georgia,serif" font-size="96">${escape(profile.name)}</text>
  <text x="74" y="335" fill="#455b91" font-family="sans-serif" font-size="32">${escape(profile.headline)}</text>
  <text x="74" y="550" fill="#093633" font-family="sans-serif" font-size="27">${new URL(profile.siteUrl).hostname}</text>
</svg>`;
const ridge = await sharp(out('dawn-820.avif')).resize(665).png().toBuffer();
await sharp({create:{width:1200,height:630,channels:3,background:"#fdfbf7"}})
  .composite([{input:ridge,gravity:'southeast'},{input:await png(96),left:70,top:55},{input:Buffer.from(title)}])
  .png({palette:true,colours:96,dither:0}).toFile(out('og.png'));

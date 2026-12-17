import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';

// Include the generated filenames and invalidate cached resources on content changes.
export default {
  name: 'portfolio-offline',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const files = (await readdir(dir, { recursive: true })).filter(file =>
        /(^|\/)index\.html$|^_astro\/.*\.(css|js)$|^icons\/.*\.png$|^(signature\.png|manifest\.webmanifest)$/.test(file)
      ).sort();
      const worker = new URL('sw.js', dir);
      const source = await readFile(worker, 'utf8');
      const hash = createHash('sha256').update(source);
      for (const file of files) hash.update(file).update(await readFile(new URL(file, dir)));
      const paths = files.map(file => '/' + file.replace(/index\.html$/, ''));
      await writeFile(worker, source.replace('__VERSION__', hash.digest('hex').slice(0, 16))
        .replace('/* __FILES__ */', JSON.stringify(paths).slice(1, -1)));
    },
  },
};

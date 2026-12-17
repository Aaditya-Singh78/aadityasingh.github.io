// @ts-check
import { defineConfig } from 'astro/config';
import offline from './scripts/offline.mjs';

// `site` is used for canonical URLs, the sitemap and social-preview links.
// Prefetch on hover/focus makes internal navigation feel instant for ~1 KB of JS.
export default defineConfig({
  integrations: [offline],
  site: 'https://www.aadityasingh.org',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});

import { profile } from '../data/profile';
import { projects } from '../data/projects';

const paths = ['/', '/about/', '/certifications/', '/resume/', '/contact/', ...projects.map((p) => `/work/${p.slug}/`)];

export function GET() {
  const urls = paths
    .map((p) => `  <url><loc>${profile.siteUrl}${p}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

import { profile } from '../data/profile';

export function GET() {
  const body = `User-agent: *\nAllow: /\nDisallow: /offline/\n\nSitemap: ${profile.siteUrl}/sitemap.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

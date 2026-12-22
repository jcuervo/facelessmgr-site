import type { APIRoute } from 'astro';

/** Every page in this folder except the not-found page, at the address its canonical link names. */
const files = Object.keys(import.meta.glob('./*.astro'));
const paths = files.map((f) => f.slice(2, -'.astro'.length)).filter((n) => n !== '404').map((n) => (n === 'index' ? '' : n)).sort();

export const GET: APIRoute = ({ site }) => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });

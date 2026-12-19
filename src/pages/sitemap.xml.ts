import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_URL } from '../lib/github';

export const GET: APIRoute = async () => {
  const docs = await getCollection('docs');
  const urls = [
    `${SITE_URL}/`,
    `${SITE_URL}/download`,
    `${SITE_URL}/docs`,
    ...docs.sort((a, b) => a.data.order - b.data.order).map((d) => `${SITE_URL}/docs/${d.id}`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

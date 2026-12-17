import generateSitemap from '@/lib/sitemap-generator';

export const revalidate = 300;
export const dynamic = 'force-static';

function escapeXml(value: unknown): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const entries = await generateSitemap();

  const urls = entries.map((entry) => {
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(entry.url)}</loc>`,
    ];

    const languages = entry.alternates?.languages ?? {};

    for (const [language, href] of Object.entries(languages)) {
      if (!href) continue;

      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(language)}" href="${escapeXml(href)}" />`
      );
    }

    if (entry.lastModified) {
      const date = new Date(entry.lastModified);

      if (Number.isFinite(date.getTime())) {
        lines.push(
          `    <lastmod>${date.toISOString()}</lastmod>`
        );
      }
    }

    if (entry.changeFrequency) {
      lines.push(
        `    <changefreq>${escapeXml(entry.changeFrequency)}</changefreq>`
      );
    }

    if (entry.priority !== undefined) {
      lines.push(
        `    <priority>${entry.priority.toFixed(1)}</priority>`
      );
    }

    lines.push('  </url>');

    return lines.join('\n');
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
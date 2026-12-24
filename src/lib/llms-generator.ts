import generateSitemap from '@/lib/sitemap-generator';
import { shortTemplate, fullTemplate } from '@/lib/llms-content';
import { getSiteUrl } from '@/lib/site-metadata';

function titleFromPath(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 1) return 'Home';

  const slug = decodeURIComponent(parts[parts.length - 1]);

  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function generateLlms(full = false): Promise<string> {
  const entries = await generateSitemap();
  const base = getSiteUrl();
  const urls = new Set(entries.map(entry => entry.url));

  const template = (full ? fullTemplate : shortTemplate)
    .replaceAll('https://www.almahy.com', base)
    .replace(/^\s*- Content reviewed:.*$/gm, '')
    .replace(
      'The selected articles are examples from the public archive, not a complete or automatically updated list.',
      'The public URL directory below is generated from the current sitemap.'
    );

  const content = template
    .split('\n')
    .filter(line => {
      const links = Array.from(line.matchAll(/\]\((https?:\/\/[^)]+)\)/g));
      return links.every(match => {
        const url = match[1];

        if (!url.startsWith(base + '/')) return true;

        if (/\/(llms(?:-full)?\.txt|sitemap\.xml)$/.test(url)) {
          return true;
        }

        return urls.has(url);
      });
    })
    .join('\n');

  const directory: string[] = [];

  for (const locale of ['en', 'ar']) {
    directory.push(
      locale === 'en'
        ? '### English public pages'
        : '### Arabic public pages',
      ''
    );

    for (const entry of entries) {
      const pathname = new URL(entry.url).pathname;

      if (
        pathname !== '/' + locale &&
        !pathname.startsWith('/' + locale + '/')
      ) continue;

      if (
        !full &&
        /\/(blogs|legal-news)\/[^/]+$/.test(pathname)
      ) continue;

      directory.push(
        '- [' + titleFromPath(pathname) + '](' + entry.url + ')'
      );
    }

    directory.push('');
  }

  return [
    content.trim(),
    '',
    '## Automatically generated public URL directory',
    '',
    ...directory
  ].join('\n') + '\n';
}

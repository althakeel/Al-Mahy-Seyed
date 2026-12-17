import { newsImageFields, newsTextFields, type LegalNews } from './legal-news-data';

// Never derive this origin from the incoming request or the local app URL.
const publicApi = 'https://www.almahy.com/api/legal-news';
const validSlug = (slug: string) => slug.length <= 160 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);

async function readPublicNews(slug?: string): Promise<unknown> {
  if (process.env.NODE_ENV !== 'development') throw new Error('Development only');
  const response = await fetch(slug === undefined ? publicApi : `${publicApi}/slug/${encodeURIComponent(slug)}`, {
    method: 'GET',
    credentials: 'omit',
    redirect: 'error',
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  });
  const result = await response.json();
  if (slug && response.status === 404 && result?.success === false && result.message === 'Article not found.') {
    return null;
  }
  if (!response.ok || result?.success !== true || result.data == null) throw new Error('Public news unavailable');
  return result.data;
}

function publishedItem(value: unknown, detail: boolean): LegalNews {
  const item = value as Partial<LegalNews> | null;
  if (item?.status !== 'published' || typeof item.slug !== 'string' || !validSlug(item.slug)
    || typeof item.id !== 'string' || typeof item.date !== 'string'
    || typeof item.createdAt !== 'number' || typeof item.updatedAt !== 'number') {
    throw new Error('Invalid public news record');
  }
  // Project only public fields, even if the remote response gains new keys.
  const fields = Object.fromEntries([...newsTextFields, ...newsImageFields].map(key => {
    if (!detail && (key === 'content' || key === 'contentAr')) return [key, ''];
    const field = item[key];
    if (typeof field !== 'string') throw new Error('Invalid public news field');
    return [key, field];
  })) as Pick<LegalNews, typeof newsTextFields[number] | typeof newsImageFields[number]>;
  return {
    ...fields, id: item.id, slug: item.slug, date: item.date, status: 'published',
    createdAt: item.createdAt, updatedAt: item.updatedAt,
  };
}

export async function publicNewsList(limit?: number, oldest = false) {
  const data = await readPublicNews();
  if (!Array.isArray(data)) throw new Error('Invalid public news list');
  const news = data.map(item => publishedItem(item, false));
  // The public listing already uses the database's newest-first sort.
  if (oldest) news.reverse();
  return limit ? news.slice(0, limit) : news;
}

export async function publicNewsArticle(slug: string) {
  if (!validSlug(slug)) return null;
  const data = await readPublicNews(slug);
  if (data === null) return null;
  const item = publishedItem(data, true);
  if (item.slug !== slug) throw new Error('Unexpected public news slug');
  return item;
}

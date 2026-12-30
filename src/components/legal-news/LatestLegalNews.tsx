'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { newsUnavailableMessage, type LegalNews } from '@/lib/legal-news-data';
import type { Locale } from '@/lib/translations';

// News is fetched after mount. Keep the card's rich-text editor and jsdom out of homepage SSR.
const NewsCard = dynamic(() => import('@/components/legal-news/NewsCard'), { ssr: false });

export default function LatestLegalNews({ locale }: { locale: Locale }) {
  const [news, setNews] = useState<LegalNews[]>([]);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const response = await fetch('/api/legal-news?latest=1', { signal: controller.signal });
      if (!response.ok) throw new Error('News unavailable');
      const result = await response.json();
      if (!controller.signal.aborted && Array.isArray(result.data)) setNews(result.data);
    }
    void load().catch(() => {
      if (!controller.signal.aborted) setUnavailable(true);
    });
    return () => controller.abort();
  }, []);
  if (unavailable) return (
    <p role="status" className="bg-[#F1EFF0] px-4 py-6 text-center">{newsUnavailableMessage(locale)}</p>
  );
  if (!news.length) return null;
  const ar = locale === 'ar';
  return (
    <section dir={ar ? 'rtl' : 'ltr'} className="border-t border-[#B38D42]/10 bg-[#F1EFF0]">
      <div className="mx-auto max-w-[1250px] px-4 py-12 md:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-[#160A0A] md:text-3xl">{ar ? 'آخر الأخبار القانونية' : 'Latest Legal News'}</h2>
          <Link href={`/${locale}/legal-news`} className="font-semibold text-[#9A7635] hover:underline">
            {ar ? 'عرض جميع الأخبار' : 'View All News'}
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => <NewsCard key={item.id} news={item} lang={locale} />)}
        </div>
      </div>
    </section>
  );
}


export const dynamic = 'force-dynamic';

import BlogsArticleGrid from '@/components/blogs/BlogsArticleGrid';
import BlogsExploreCard from '@/components/blogs/BlogsExploreCard';
import BlogsHero from '@/components/blogs/BlogsHero';


import { Locale } from '@/lib/translations';
import {
  listBlogSummariesFromMongo,
  loadBlogsPageBannerConfigFromMongo,
} from '@/lib/blogs-server';

/** Static hero image — same on first paint and after data load (no API swap flash). */
const BLOGS_HERO_BANNER = '/assets/banner/blogs-hero.webp';

export default async function BlogsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang: Locale = locale === 'ar' ? 'ar' : 'en';
  const isRTL = lang === 'ar';

  const [blogs, bannerConfig] = await Promise.all([
    listBlogSummariesFromMongo(),
    loadBlogsPageBannerConfigFromMongo().catch(() => ({
      bannerUrl: '',
      card: { titleEn: '', titleAr: '', subEn: '', subAr: '' },
    })),
  ]);

  const isLoading = false;
  const bannerCardTitle = lang === 'ar'
    ? bannerConfig.card.titleAr
    : bannerConfig.card.titleEn;
  const bannerCardSub = lang === 'ar'
    ? bannerConfig.card.subAr
    : bannerConfig.card.subEn;

  const tx = {
      label: lang === 'ar' ? 'رؤى قانونية' : 'Legal Insights',
      exploreTitle: lang === 'ar' ? 'استكشف المقالات' : 'Explore Articles',
      exploreSub:
        lang === 'ar'
          ? 'اطلع على أحدث المقالات القانونية والتحديثات التنظيمية في الإمارات.'
          : 'Browse expert legal articles, UAE updates, and practical guidance from our team.',
      articlesCount: lang === 'ar' ? 'مقال' : 'Articles',
      noBlogs: lang === 'ar' ? 'لا توجد مقالات منشورة بعد.' : 'No articles published yet.',
      readMore: lang === 'ar' ? 'اقرأ المزيد' : 'Read more',
      bannerTitle: lang === 'ar' ? 'المدونة القانونية' : 'Legal Insights & Updates',
      bannerSub:
        lang === 'ar'
          ? 'مقالات قانونية حديثة من فريقنا.'
          : 'Stay informed with expert legal articles, UAE regulatory updates, court decisions, and practical guidance for individuals, businesses, and investors.',
      viewAll: lang === 'ar' ? 'عرض الكل' : 'View All',
  };

  const orderedBlogs = [...blogs].sort((first, second) =>
    second.date.localeCompare(first.date) || second.createdAt - first.createdAt
  );

  return (
    <main className="min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
      <BlogsHero
        isRTL={isRTL}
        bannerUrl={BLOGS_HERO_BANNER}
        bannerAlt={bannerCardTitle || tx.bannerTitle}
        eyebrow={tx.label}
        title={bannerCardTitle || tx.bannerTitle}
        subtitle={bannerCardSub || tx.bannerSub}
      />

      <section className="border-t border-[#B38D42]/10 bg-[#F1EFF0]">
        <div className="mx-auto max-w-[1250px] px-4 pb-20 pt-10 md:px-8 md:pb-24 md:pt-12">
        {!isLoading && blogs.length > 0 ? (
          <BlogsExploreCard
            isRTL={isRTL}
            eyebrow={tx.label}
            title={tx.exploreTitle}
            description={tx.exploreSub}
            articleCount={blogs.length}
            articlesCountLabel={tx.articlesCount}
            viewAllLabel={tx.viewAll}
          />
        ) : null}

        {!isLoading && blogs.length === 0 ? (
          <p className={`text-sm text-[#160A0A]/50 ${isRTL ? 'text-right' : 'text-left'}`}>{tx.noBlogs}</p>
        ) : null}

        <BlogsArticleGrid
          blogs={orderedBlogs}
          locale={locale}
          lang={lang}
          isRTL={isRTL}
          readMoreLabel={tx.readMore}
          isLoading={isLoading}
        />
        </div>
      </section>
    </main>
  );
}

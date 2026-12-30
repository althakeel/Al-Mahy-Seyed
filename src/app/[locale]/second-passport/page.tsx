import { passportContent } from '@/lib/second-passport-seo-content';
import { PassportGoldenVisa, PassportApproach } from '@/components/second-passport/PassportSupplement';
import { SeoDocumentsSection } from '@/components/ServiceSeoSupplement';
import type { Metadata } from 'next';
import JsonLd from '@/components/structured-data/JsonLd';
import { buildPageMetadata, PAGE_SEO } from '@/lib/site-metadata';
import { buildFaqSchema } from '@/lib/structured-data-builders';
import { ServicePageSeo } from '@/lib/with-service-seo';
import { Locale } from '@/lib/translations';
import { isValidLocale } from '@/lib/utils';
import SecondPassportHero from '@/components/second-passport/SecondPassportHero';
import SecondPassportCountriesSection from '@/components/second-passport/SecondPassportCountriesSection';
import SecondPassportWhySection from '@/components/second-passport/SecondPassportWhySection';
import SecondPassportProcessSection from '@/components/second-passport/SecondPassportProcessSection';
import SecondPassportFaqSection from '@/components/second-passport/SecondPassportFaqSection';
import SecondPassportNewsSection from '@/components/second-passport/SecondPassportNewsSection';
import SecondPassportCtaSection from '@/components/second-passport/SecondPassportCtaSection';

const countries = [
  {
    slug: 'antigua-barbuda',
    name: 'Antigua & Barbuda',
    enSummary: 'Family-focused route with donation and real-estate options.',
    arSummary: 'مسار مناسب للعائلات مع خيارات التبرع والعقار.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop',
    metaEn: 'Donation · Real estate',
    metaAr: 'تبرع · عقار',
  },
  {
    slug: 'st-kitts-nevis',
    name: 'St. Kitts & Nevis',
    enSummary: 'Long-established premium program with fast-track options.',
    arSummary: 'برنامج راسخ ومميز مع خيارات مسار سريع.',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=500&fit=crop',
    metaEn: 'Premium · Fast-track',
    metaAr: 'مميز · مسار سريع',
  },
  {
    slug: 'saint-lucia',
    name: 'Saint Lucia',
    enSummary: 'Flexible options including contribution, real estate, and bonds.',
    arSummary: 'خيارات مرنة تشمل المساهمة والعقار والسندات.',
    image: 'https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?w=800&h=500&fit=crop',
    metaEn: 'Contribution · Bonds',
    metaAr: 'مساهمة · سندات',
  },
  {
    slug: 'dominica',
    name: 'Dominica',
    enSummary: 'Cost-efficient option with streamlined processing timelines.',
    arSummary: 'خيار اقتصادي مع فترات معالجة سريعة نسبيًا.',
    image: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=800&h=500&fit=crop',
    metaEn: 'Efficient · Streamlined',
    metaAr: 'اقتصادي · مبسّط',
  },
  {
    slug: 'turkiye',
    name: 'Türkiye',
    enSummary: 'Popular route with real-estate based eligibility and strong regional access.',
    arSummary: 'مسار شائع يعتمد على الاستثمار العقاري مع وصول إقليمي قوي.',
    image: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&h=500&fit=crop',
    metaEn: 'Real estate · Regional access',
    metaAr: 'عقار · وصول إقليمي',
  },
];

type NewsItem = {
  title: string;
  image: string;
  url?: string;
};

async function fetchLatestNews(isArabic: boolean, fallbackItems: NewsItem[]): Promise<NewsItem[]> {
  const newsApiKey = process.env.NEWS_API_KEY;

  if (!newsApiKey) {
    return fallbackItems;
  }

  const query = isArabic
    ? 'الجنسية عبر الاستثمار OR التأشيرة الذهبية OR هجرة الاستثمار'
    : 'citizenship by investment OR golden visa OR investment migration';

  const apiUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=${isArabic ? 'ar' : 'en'}&sortBy=publishedAt&pageSize=6`;

  try {
    const response = await fetch(apiUrl, {
      headers: {
        'X-Api-Key': newsApiKey,
      },
      next: { revalidate: 21600 },
    });

    if (!response.ok) {
      return fallbackItems;
    }

    const payload = (await response.json()) as {
      articles?: Array<{
        title?: string;
        urlToImage?: string;
        url?: string;
      }>;
    };

    const parsed = (payload.articles ?? [])
      .filter((article) => article.title && article.urlToImage)
      .slice(0, 6)
      .map((article) => ({
        title: article.title as string,
        image: article.urlToImage as string,
        url: article.url,
      }));

    return parsed.length ? parsed : fallbackItems;
  } catch {
    return fallbackItems;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  return buildPageMetadata(lang, '/second-passport', PAGE_SEO.secondPassport);
}

export default async function SecondPassportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isValidLoc = locale === 'en' || locale === 'ar';
  const lang = isValidLoc ? (locale as Locale) : 'en';
  const isArabic = lang === 'ar';

  const copy = passportContent[lang];
  const faqItems = copy.faqs;
  const localizedCountries = countries.map((country, index) => ({
    ...country,
    enSummary: passportContent.en.countrySummaries[index],
    arSummary: passportContent.ar.countrySummaries[index],
    ...(country.slug === 'st-kitts-nevis' ? { metaEn: 'Contribution · Real estate', metaAr: 'مساهمة · عقار' } : {}),
    ...(country.slug === 'dominica' ? { metaEn: 'Contribution · Real estate', metaAr: 'مساهمة · عقار' } : {}),
  }));

  const fallbackNewsItems: NewsItem[] = isArabic
    ? [
        {
          title: 'تصنيف جواز سانت كيتس ونيفيس',
          image: 'https://images.unsplash.com/photo-1534996858221-380b92700493?w=900&h=600&fit=crop',
        },
        {
          title: 'دول الدخول بدون تأشيرة لجواز دومينيكا',
          image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=900&h=600&fit=crop',
        },
        {
          title: 'تحديثات برامج الإقامة عبر الاستثمار',
          image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900&h=600&fit=crop',
        },
      ]
    : [
        {
          title: 'St Kitts and Nevis Passport Rank',
          image: 'https://images.unsplash.com/photo-1534996858221-380b92700493?w=900&h=600&fit=crop',
        },
        {
          title: 'Dominica Passport Visa Free Countries',
          image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=900&h=600&fit=crop',
        },
        {
          title: 'Updates in residency-by-investment programs',
          image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900&h=600&fit=crop',
        },
      ];

  const newsItems = await fetchLatestNews(isArabic, fallbackNewsItems);


  return (
    <>
      <JsonLd
        id="second-passport-faq-schema"
        data={buildFaqSchema(faqItems.map((item) => ({ question: item.q, answer: item.a })))}
      />
      <ServicePageSeo locale={lang} path="/second-passport" copy={PAGE_SEO.secondPassport} />
    <main
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#F1EFF0] text-[#160A0A] ${isArabic ? 'text-right' : 'text-left'}`}
    >
      <SecondPassportHero
        isArabic={isArabic}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        highlights={copy.highlights}
        expertLabel={copy.primary}
        browseLabel={copy.secondary}
      />
      <SecondPassportCountriesSection
        isArabic={isArabic}
        lang={lang}
        eyebrow={isArabic ? 'البرامج' : 'Programmes'}
        title={copy.countriesTitle}
        description={copy.countriesIntro}
        disclaimer={copy.countriesNote}
        viewDetailsLabel={isArabic ? 'عرض التفاصيل' : 'View details'}
        countries={localizedCountries}
      />
      <SecondPassportWhySection
        isArabic={isArabic}
        eyebrow={isArabic ? 'لماذا الجواز الثاني؟' : 'Why a second passport?'}
        title={copy.benefitsTitle}
        intro={copy.benefitsIntro}
        items={copy.benefits}
      />
      <PassportGoldenVisa locale={lang} title={copy.goldenTitle} body={copy.goldenBody} label={copy.goldenCta} />
      <SecondPassportProcessSection
        isArabic={isArabic}
        eyebrow={isArabic ? 'كيف نعمل' : 'How we work'}
        title={copy.processTitle}
        intro={copy.processIntro}
        steps={copy.process}
      />
      <PassportApproach title={copy.approachTitle} intro={copy.approachIntro} items={copy.approach} />
      <SeoDocumentsSection title={copy.documentsTitle} intro={copy.documentsIntro} items={copy.documents} note={copy.documentsNote} />
      <SecondPassportFaqSection isArabic={isArabic} title={copy.faqTitle} subtitle="" items={faqItems} />

      <SecondPassportNewsSection
        isArabic={isArabic}
        eyebrow={isArabic ? 'المستجدات' : 'Updates'}
        title={isArabic ? 'أخبار وبرامج الاستثمار' : 'News & program notes'}
        items={newsItems}
      />

      <SecondPassportCtaSection
        isArabic={isArabic}
        title={isArabic ? 'هل أنت مستعد لمراجعة الخيارات؟' : 'Ready to review your options?'}
        description={
          isArabic
            ? 'تحدث مع فريقنا لمقارنة البرامج الأنسب لهدفك وميزانيتك.'
            : 'Speak with our team to compare the programs that fit your goal and budget.'
        }
        ctaLabel={isArabic ? 'احجز استشارة' : 'Book a Consultation'}
      />
    </main>
    </>
  );
}

import ServiceFaqSection from '@/components/ServiceFaqSection';
import ServiceInformationSection from '@/components/ServiceInformationSection';
import { corporateServicesSeo } from '@/lib/three-service-seo-content';
import { SeoConsultationCta, consultationUrl } from '@/components/ServiceSeoSupplement';
import type { Metadata } from 'next';
import { buildPageMetadata, PAGE_SEO } from '@/lib/site-metadata';
import { ServicePageSeo } from '@/lib/with-service-seo';
import { Locale } from '@/lib/translations';
import { isValidLocale } from '@/lib/utils';
import CorporateServicesHero from '@/components/corporate-services/CorporateServicesHero';
import OfficeSolutionsSection from '@/components/corporate-services/OfficeSolutionsSection';
import CorporateServiceGrid from '@/components/corporate-services/CorporateServiceGrid';
import CorporateNewsSection from '@/components/corporate-services/CorporateNewsSection';

type NewsItem = {
  title: string;
  image: string;
  date: string;
  url?: string;
};

type ServiceItem = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

const officeFallbackImages = [
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&h=700&fit=crop',
  'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&h=700&fit=crop',
  'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&h=700&fit=crop',
];

const newsFallbackImages = [
  'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&h=700&fit=crop',
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=700&fit=crop',
  'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&h=700&fit=crop',
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&h=700&fit=crop',
  'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=700&fit=crop',
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=700&fit=crop',
];

function formatNewsDate(dateValue: string | undefined, isArabic: boolean): string {
  if (!dateValue) {
    return isArabic ? 'تحديث حديث' : 'Recent update';
  }

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return new Intl.DateTimeFormat(isArabic ? 'ar-AE' : 'en-AE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function getSafeImageUrl(imageUrl: string | undefined, pool: string[], preferredIndex = 0): string {
  const fallback = pool[preferredIndex % pool.length];

  if (!imageUrl) {
    return fallback;
  }

  if (imageUrl.startsWith('https://images.unsplash.com/')) {
    return imageUrl;
  }

  return fallback;
}

async function fetchLatestCorporateNews(isArabic: boolean, fallbackItems: NewsItem[]): Promise<NewsItem[]> {
  const newsApiKey = process.env.NEWS_API_KEY;

  if (!newsApiKey) {
    return fallbackItems;
  }

  const query = isArabic
    ? 'تأسيس الشركات في الإمارات OR قوانين الشركات OR الاستثمار في الإمارات'
    : 'UAE corporate law OR business setup UAE OR company formation UAE';

  const apiUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=${isArabic ? 'ar' : 'en'}&sortBy=publishedAt&pageSize=6`;

  try {
    const response = await fetch(apiUrl, {
      headers: {
        'X-Api-Key': newsApiKey,
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return fallbackItems;
    }

    const payload = (await response.json()) as {
      articles?: Array<{
        title?: string;
        urlToImage?: string;
        url?: string;
        publishedAt?: string;
      }>;
    };

    const parsed = (payload.articles ?? [])
      .filter((article) => article.title)
      .slice(0, 6)
      .map((article, index) => ({
        title: article.title as string,
        image: article.urlToImage || newsFallbackImages[index % newsFallbackImages.length],
        date: formatNewsDate(article.publishedAt, isArabic),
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
  return buildPageMetadata(lang, '/corporate-services', PAGE_SEO.corporateServices);
}

export default async function CorporateServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isValidLoc = locale === 'en' || locale === 'ar';
  const lang = isValidLoc ? (locale as Locale) : 'en';

  const isArabic = lang === 'ar';
  const additionalContent = corporateServicesSeo[lang];
  const services: ServiceItem[] = additionalContent.services;
  const whatsapp = consultationUrl(additionalContent.consultationMessage);

  const officePackages = [
    {
      name: isArabic ? 'مكتب افتراضي' : 'Virtual Office',
      price: isArabic ? '4,000 درهم' : 'AED 4,000',
      subtitle: isArabic ? 'شهريًا • عقد لمدة سنة' : 'Monthly • 1-Y Contract',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&h=700&fit=crop',
    },
    {
      name: isArabic ? 'مكتب مشترك' : 'Shared Office',
      price: isArabic ? '6,000 درهم' : 'AED 6,000',
      subtitle: isArabic ? 'شهريًا • عقد لمدة سنة' : 'Monthly • 1-Y Contract',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&h=700&fit=crop',
    },
    {
      name: isArabic ? 'مكتب خاص' : 'Private Office',
      price: isArabic ? '10,000 درهم' : 'AED 10,000',
      subtitle: isArabic ? 'شهريًا • عقد لمدة سنة' : 'Monthly • 1-Y Contract',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&h=700&fit=crop',
    },
  ];

  const officeInclusions = [
    { en: 'Reception services', ar: 'خدمات الاستقبال', virtual: true, shared: true, private: true },
    { en: 'Telephone line', ar: 'خط الهاتف', virtual: true, shared: true, private: true },
    { en: 'High-speed internet', ar: 'إنترنت عالي السرعة', virtual: true, shared: true, private: true },
    { en: 'Pantry/Kitchen use', ar: 'استخدام المطبخ/البوفيه', virtual: true, shared: true, private: true },
    { en: 'Cleaning services', ar: 'خدمات التنظيف', virtual: true, shared: true, private: true },
    { en: 'Meeting room access', ar: 'غرفة الاجتماعات', virtual: true, shared: true, private: true },
    { en: 'Ejari registration', ar: 'تسجيل إيجاري', virtual: true, shared: true, private: true },
    { en: 'Labor services', ar: 'خدمات العمالة', virtual: false, shared: true, private: true },
    { en: 'License registration', ar: 'تسجيل الرخصة', virtual: false, shared: true, private: true },
    { en: 'Immigration services', ar: 'خدمات الهجرة', virtual: false, shared: true, private: true },
    { en: 'Tax filing', ar: 'تقديم الإقرارات الضريبية', virtual: false, shared: true, private: true },
    { en: 'Accounting', ar: 'المحاسبة', virtual: false, shared: false, private: true },
    { en: 'Tax consultancy', ar: 'استشارات ضريبية', virtual: false, shared: false, private: true },
    { en: 'VAT registration', ar: 'تسجيل ضريبة القيمة المضافة', virtual: false, shared: false, private: true },
    { en: 'Collection services', ar: 'خدمات التحصيل', virtual: false, shared: false, private: true },
    { en: 'Trademark registration', ar: 'تسجيل العلامات التجارية', virtual: false, shared: false, private: true },
    { en: 'Notary services', ar: 'خدمات التوثيق', virtual: false, shared: false, private: true },
    { en: 'Bank account opening', ar: 'فتح حسابات بنكية', virtual: false, shared: false, private: true },
    { en: 'Memorandum of understanding', ar: 'مذكرة تفاهم', virtual: false, shared: false, private: true },
  ];

  const fallbackNews: NewsItem[] = isArabic
    ? [
        {
          title: 'مستجدات في قوانين تأسيس الشركات والامتثال المؤسسي في الإمارات',
          image: newsFallbackImages[0],
          date: '3 يوليو 2026',
          url: 'https://u.ae/ar/information-and-services/business',
        },
        {
          title: 'تطورات تنظيمية تؤثر على التراخيص والتوسع التجاري للشركات',
          image: newsFallbackImages[1],
          date: '28 يونيو 2026',
          url: 'https://u.ae/ar/information-and-services/business',
        },
        {
          title: 'آخر التحديثات حول الهجرة الاستثمارية وتأشيرات رواد الأعمال',
          image: newsFallbackImages[2],
          date: '21 يونيو 2026',
          url: 'https://u.ae/ar/information-and-services/visa-and-emirates-id',
        },
      ]
    : [
        {
          title: 'Latest UAE corporate law updates for company formation and compliance',
          image: newsFallbackImages[0],
          date: '3 Jul 2026',
          url: 'https://u.ae/en/information-and-services/business',
        },
        {
          title: 'Regulatory developments impacting business licensing and expansion',
          image: newsFallbackImages[1],
          date: '28 Jun 2026',
          url: 'https://u.ae/en/information-and-services/business',
        },
        {
          title: 'New insights on investor immigration and entrepreneur visa pathways',
          image: newsFallbackImages[2],
          date: '21 Jun 2026',
          url: 'https://u.ae/en/information-and-services/visa-and-emirates-id',
        },
      ];

  const corporateNews = await fetchLatestCorporateNews(isArabic, fallbackNews);

  return (
    <>
      <ServicePageSeo locale={lang} path="/corporate-services" copy={PAGE_SEO.corporateServices} faqs={additionalContent.faqs} />
    <main className="min-h-screen bg-white text-[#0E1A2B]" dir={isArabic ? 'rtl' : 'ltr'} lang={lang}>
      <CorporateServicesHero
        isArabic={isArabic}
        badge={isArabic ? 'الماحي للخدمات القانونية' : 'Almahy Legal Services'}
        title={additionalContent.heroTitle}
        subtitle={additionalContent.heroSubtitle}
        highlights={additionalContent.highlights}
        primaryLabel={additionalContent.primary}
        primaryHref={whatsapp}
        secondaryLabel={additionalContent.secondary}
        secondaryHref="#corporate-services-list"
      />

      <CorporateServiceGrid
        isArabic={isArabic}
        eyebrow={isArabic ? 'نطاق الخدمات' : 'Service Coverage'}
        title={additionalContent.servicesTitle}
        description={additionalContent.servicesDescription}
        services={services}
        sectionId="corporate-services-list"
      />

      <OfficeSolutionsSection
        isArabic={isArabic}
        sectionTitle={additionalContent.officeTitle}
        sectionDescription={additionalContent.officeDescription}
        packages={officePackages}
        inclusions={officeInclusions}
        getImageUrl={getSafeImageUrl}
        imagePool={officeFallbackImages}
      />

      <ServiceInformationSection isArabic={isArabic} eyebrow={additionalContent.eyebrow} title={additionalContent.title} items={additionalContent.items} />
      <SeoConsultationCta label={additionalContent.processCta} href={whatsapp} />
      <ServiceFaqSection isArabic={isArabic} items={additionalContent.faqs} headingQuestions />
      <CorporateNewsSection
        isArabic={isArabic}
        title={isArabic ? 'أخبار الشركات' : 'Latest Corporate update'}
        description={
          isArabic
            ? 'أحدث المستجدات ذات الصلة بتأسيس الشركات والامتثال والبيئة التنظيمية في الإمارات.'
            : 'Stay informed with the latest UAE corporate, regulatory, licensing, and compliance updates affecting businesses and investors'
        }
        items={corporateNews}
        viewAllLabel={isArabic ? 'عرض جميع تحديثات الشركات' : 'View all corporate updates'}
        viewAllUrl={
          isArabic
            ? 'https://u.ae/ar/information-and-services/business'
            : 'https://u.ae/en/information-and-services/business'
        }
        readMoreLabel={isArabic ? 'اقرأ المزيد' : 'Read more'}
        getImageUrl={getSafeImageUrl}
        imagePool={newsFallbackImages}
      />
    </main>
    </>
  );
}


import { SHOW_CORPORATE_SERVICES } from '@/lib/feature-flags';
import { BUSINESS_INFO } from '@/lib/business-info';
import type { FaqItem } from '@/lib/faq-data';
import { getSiteUrl } from '@/lib/site-metadata';
import type { Locale } from '@/lib/translations';

// ========================================
// SHARED BUSINESS IDENTITY
// ========================================

export const getOrganizationId = () =>
  `${getSiteUrl()}/#organization`;

export const getWebsiteId = () =>
  `${getSiteUrl()}/#website`;

const getBusinessName = (locale: Locale) =>
  locale === 'ar'
    ? BUSINESS_INFO.nameAr
    : BUSINESS_INFO.name;

const buildOrganizationReference = (locale: Locale) => ({
  '@type': 'LegalService',
  '@id': getOrganizationId(),
  name: getBusinessName(locale),
  url: `${getSiteUrl()}/en`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS_INFO.streetAddress,
    addressLocality: BUSINESS_INFO.addressLocality,
    addressRegion: BUSINESS_INFO.addressRegion,
    addressCountry: BUSINESS_INFO.addressCountry,
  },
});

// ========================================
// LEGAL SERVICE & LOCAL BUSINESS SCHEMA
// ========================================

export const buildLocalBusinessSchema = (locale: Locale) => {
  const baseUrl = getSiteUrl();
  const isArabic = locale === 'ar';

  return {
    '@context': 'https://schema.org',

    '@type': ['LegalService', 'LocalBusiness'],

    '@id': getOrganizationId(),

    name: getBusinessName(locale),

    alternateName: [
      isArabic
        ? BUSINESS_INFO.name
        : BUSINESS_INFO.nameAr,
      'Almahy for Legal Services',
    ],

    url: `${baseUrl}/en`, 
    logo: `${baseUrl}/assets/almahylogo.webp`,

      image: [
        `${baseUrl}/images/contact/reception.webp`,
      ], 
      

    description: isArabic
      ? 'مكتب استشارات قانونية في دبي يقدم خدمات التقاضي والتحكيم وتأسيس الشركات والتوثيق والمحاسبة وتقارير الخبرة واستشارات الجواز الثاني.'
      : 'Dubai legal consultancy offering litigation, arbitration, company formation, notary, accounting, expert reports and second passport advisory.',

    telephone: BUSINESS_INFO.telephone,

    email: BUSINESS_INFO.email,

    // ======================================
    // BUSINESS ADDRESS
    // ======================================

    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.streetAddress,
      addressLocality: BUSINESS_INFO.addressLocality,
      addressRegion: BUSINESS_INFO.addressRegion,
      addressCountry: BUSINESS_INFO.addressCountry,
    },

    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_INFO.geo.latitude,
      longitude: BUSINESS_INFO.geo.longitude,
    },

    // ======================================
    // OPENING HOURS
    // ======================================

    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',

        dayOfWeek: [
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
        ],

        opens: '09:00',
        closes: '19:00',
      },
    ],

    // ======================================
    // SERVICE AREA AND LANGUAGES
    // ======================================

    areaServed: {
      '@type': 'Country',
      name: 'United Arab Emirates',
    },

    knowsLanguage: ['ar', 'en'],

    priceRange: BUSINESS_INFO.priceRange,

    // ======================================
    // CUSTOMER SERVICE CONTACT
    // ======================================

    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+971504096028',
        contactType: 'customer service',
        availableLanguage: ['Arabic', 'English'],
      },
    ],

    // ======================================
    // OFFICIAL SOCIAL MEDIA PROFILES
    // ======================================

   hasMap: BUSINESS_INFO.googleMapsUrl,

sameAs: [
  'https://www.linkedin.com/company/almahy-legal-services/',
  'https://www.facebook.com/almahylegal',
  'https://www.instagram.com/almahy_legal_services/',
  'https://www.tiktok.com/@almahyforlegalservices',
  'https://whatsapp.com/channel/0029VaKLu1yAInPptlhwDS2l',
  'https://whatsapp.com/channel/0029VaFbXEoHFxOxO8VDzS10',
  BUSINESS_INFO.googleMapsUrl,
],

    // ======================================
    // LEGAL AND BUSINESS SERVICES CATALOGUE
    // ======================================

    hasOfferCatalog: {
      '@type': 'OfferCatalog',

      name: isArabic
        ? 'الخدمات القانونية وخدمات الأعمال'
        : 'Legal and business services',

      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',

            name: isArabic
              ? 'التقاضي والتمثيل أمام المحاكم'
              : 'Litigation and court representation',

            url: `${baseUrl}/${locale}/legal-services`,
          },
        },

        ...(SHOW_CORPORATE_SERVICES ? [{
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',

            name: isArabic
              ? 'تأسيس الشركات'
              : 'Company formation',

            url: `${baseUrl}/${locale}/corporate-services`,
          },
        }] : []),

        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',

            name: isArabic
              ? 'الكاتب العدل والتوكيلات'
              : 'Notary public and power of attorney',

            url: `${baseUrl}/${locale}/notary-public-services`,
          },
        },

        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',

            name: isArabic
              ? 'المحاسبة وضريبة القيمة المضافة وضريبة الشركات'
              : 'Accounting, VAT and corporate tax',

            url: `${baseUrl}/${locale}/accounting-services`,
          },
        },

        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',

            name: isArabic
              ? 'تقارير الخبرة'
              : 'Expert reports',

            url: `${baseUrl}/${locale}/expert-reports`,
          },
        },

        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',

            name: isArabic
              ? 'استشارات الجواز الثاني'
              : 'Second passport advisory',

            url: `${baseUrl}/${locale}/second-passport`,
          },
        },
      ],
    },
  };
};

// ========================================
// INDIVIDUAL SERVICE SCHEMA
// ========================================

export const buildServiceSchema = (
  locale: Locale,
  path: string,
  name: string,
  description: string,
) => {
  const normalizedPath = path.startsWith('/')
    ? path
    : `/${path}`;

  const url = `${getSiteUrl()}/${locale}${normalizedPath}`;

  return {
    '@context': 'https://schema.org',

    '@type': 'Service',

    '@id': `${url}#service`,

    name,

    description,

    url,

    provider: buildOrganizationReference(locale),

    areaServed: {
      '@type': 'Country',
      name: 'United Arab Emirates',
    },
  };
};

// ========================================
// BREADCRUMB SCHEMA
// ========================================

export const buildBreadcrumbSchema = (
  items: Array<{ name: string; path: string }>,
) => ({
  '@context': 'https://schema.org',

  '@type': 'BreadcrumbList',

  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',

    position: index + 1,

    name: item.name,

    item: new URL(item.path, getSiteUrl()).href,
  })),
});

// ========================================
// FAQ SCHEMA
// ========================================

export const buildFaqSchema = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',

  '@type': 'FAQPage',

  mainEntity: items.map((item) => ({
    '@type': 'Question',

    name: item.question,

    acceptedAnswer: {
      '@type': 'Answer',

      text: item.answer,
    },
  })),
});

// ========================================
// BLOG AND LEGAL NEWS ARTICLE SCHEMA
// ========================================

export const buildArticleSchema = (params: {
  locale: Locale;
  slug: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  section?: 'blogs' | 'legal-news';
}) => {
  const section = params.section ?? 'blogs';

  const articleUrl =
    `${getSiteUrl()}/${params.locale}/${section}/` +
    encodeURIComponent(params.slug);

  return {
    '@context': 'https://schema.org',

    '@type': 'Article',

    headline: params.headline,

    description: params.description,

    datePublished: params.datePublished,

    dateModified: params.dateModified,

    inLanguage: params.locale,

    author: buildOrganizationReference(params.locale),

    publisher: buildOrganizationReference(params.locale),

    image: params.image
      ? [params.image]
      : undefined,

    mainEntityOfPage: articleUrl,
  };
};

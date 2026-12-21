import { getSiteUrl, PAGE_SEO } from './site-metadata';
import {
  buildLocalBusinessSchema,
  buildFaqSchema,
  getWebsiteId,
  getOrganizationId,
} from './structured-data-builders';
import type { Locale } from './translations';
import type { LegalArea } from './legal-services-content';
import type { FaqItem } from './faq-data';
export function buildLegalGraph(locale: Locale, areas: LegalArea[], faqs: FaqItem[]) {
  const ar = locale === 'ar';
  const url = getSiteUrl() + '/' + locale + '/legal-services';
  const ref = (id: string) => ({ '@id': url + '#' + id });
  const provider = { '@id': getOrganizationId() };
  const business = buildLocalBusinessSchema(locale);
  const meta = PAGE_SEO.legalServices[locale];
  const areaServed = [
    { '@type': 'City', name: ar ? 'دبي' : 'Dubai' },
    { '@type': 'Country', name: ar ? 'الإمارات العربية المتحدة' : 'United Arab Emirates' },
  ];
  const catalog = ref('legal-practice-areas');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...business,
        '@type': 'LegalService',
        logo: {
          '@type': 'ImageObject',
          '@id': getSiteUrl() + '/#logo',
          url: business.logo,
          contentUrl: business.logo,
        },
        hasOfferCatalog: catalog,
      },
      {
        ...ref('webpage'),
        '@type': ['WebPage', 'FAQPage'],
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: locale + '-AE',
        isPartOf: { '@id': getWebsiteId() },
        publisher: provider,
        breadcrumb: ref('breadcrumb'),
        about: ref('service'),
        mainEntity: buildFaqSchema(faqs).mainEntity,
      },
      {
        ...ref('service'),
        '@type': 'Service',
        url,
        provider,
        areaServed,
        name: ar ? 'الخدمات القانونية' : 'Legal Services',
        serviceType: ar ? 'الاستشارات والمشورة القانونية' : 'Legal consultancy and advisory services',
        description: ar
          ? 'استشارات قانونية للأفراد والشركات والمستثمرين في الإمارات في القانون التجاري والشركات والعقارات والأسرة والعمل والتحكيم وتسوية المنازعات وتحصيل الديون.'
          : 'Legal consultancy for individuals, businesses and investors across the UAE, covering commercial and corporate law, real estate, family law, employment, arbitration, dispute resolution and debt recovery.',
        audience: (ar
          ? ['الأفراد', 'الشركات', 'المستثمرون']
          : ['Individuals', 'Businesses', 'Investors']
        ).map((audienceType) => ({ '@type': 'Audience', audienceType })),
        availableChannel: { '@type': 'ServiceChannel', serviceUrl: getSiteUrl() + '/' + locale + '/contact' },
        hasOfferCatalog: catalog,
        subjectOf: ref('webpage'),
      },
      {
        ...catalog,
        '@type': 'OfferCatalog',
        name: ar ? 'مجالات الممارسة القانونية' : 'Legal Practice Areas',
        itemListElement: areas.map((area) => ({ '@type': 'Offer', itemOffered: ref(area.fragment) })),
      },
      ...areas.map(({ fragment, serviceType, summary }) => ({
        ...ref(fragment),
        '@type': 'Service',
        url: url + '#' + fragment,
        name: serviceType,
        serviceType,
        description: summary,
        provider,
        areaServed,
      })),
    ],
  };
}

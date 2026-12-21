import JsonLd from '@/components/structured-data/JsonLd';
import { getSiteUrl } from '@/lib/site-metadata';
import { getWebsiteId, getOrganizationId } from '@/lib/structured-data-builders';
interface SearchStructuredDataProps {
  locale: 'en' | 'ar';
}

export default function SearchStructuredData({ locale }: SearchStructuredDataProps) {
  const baseUrl = getSiteUrl();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': getWebsiteId(),
    name: 'Almahy Legal Services',
    alternateName: 'Almahy',
    url: baseUrl + '/',
    inLanguage: ['en-AE', 'ar-AE'],
    publisher: { '@id': getOrganizationId() },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/${locale}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return <JsonLd id={'search-schema-' + locale} data={schema} />;
}

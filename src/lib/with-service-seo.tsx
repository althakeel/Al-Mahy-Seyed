
import JsonLd from '@/components/structured-data/JsonLd';
import type { PageSeoCopy } from '@/lib/site-metadata';
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
  buildFaqSchema,
} from '@/lib/structured-data-builders';
import type { Locale } from '@/lib/translations';
import type { FaqItem } from '@/lib/faq-data';

interface ServiceSeoProps {
  locale: Locale;
  path: string;
  copy: PageSeoCopy;
  breadcrumbMiddle?: { name: string; path: string };
  faqs?: FaqItem[];
}

export function ServicePageSeo({
  locale,
  path,
  copy,
  breadcrumbMiddle,
  faqs,
}: ServiceSeoProps) {
  const content = locale === 'ar' ? copy.ar : copy.en;
  const homeLabel = locale === 'ar' ? 'الرئيسية' : 'Home';

  const breadcrumbs = [
    { name: homeLabel, path: `/${locale}` },
    ...(breadcrumbMiddle ? [breadcrumbMiddle] : []),
    {
      name: content.title.split('|')[0]?.trim() || content.title,
      path: `/${locale}${path}`,
    },
  ];

  return (
    <>
      <JsonLd
        id={`service-schema${path}`}
        data={buildServiceSchema(
          locale,
          path,
          content.title,
          content.description,
        )}
      />

      <JsonLd
        id={`breadcrumb-schema${path}`}
        data={buildBreadcrumbSchema(breadcrumbs)}
      />

      {faqs && faqs.length > 0 && (
        <JsonLd
          id={`faq-schema${path}`}
          data={buildFaqSchema(faqs)}
        />
      )}
    </>
  );
}

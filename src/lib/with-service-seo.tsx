import { ServiceBreadcrumbs } from '@/components/ServiceBreadcrumbs';

import JsonLd from '@/components/structured-data/JsonLd';
import type { PageSeoCopy } from '@/lib/site-metadata';
import { buildServiceSchema, buildFaqSchema } from '@/lib/structured-data-builders';
import type { Locale } from '@/lib/translations';
import type { FaqItem } from '@/lib/faq-data';

interface ServiceSeoProps {
  locale: Locale;
  path: string;
  copy: PageSeoCopy;
  faqs?: FaqItem[];
}

export function ServicePageSeo({ locale, path, copy, faqs }: ServiceSeoProps) {
  const content = locale === 'ar' ? copy.ar : copy.en;
  return (
    <>
      <JsonLd
        id={`service-schema${path}`}
        data={buildServiceSchema(locale, path, content.title, content.description)}
      />

      <ServiceBreadcrumbs locale={locale} path={path} />

      {faqs && faqs.length > 0 && <JsonLd id={`faq-schema${path}`} data={buildFaqSchema(faqs)} />}
    </>
  );
}

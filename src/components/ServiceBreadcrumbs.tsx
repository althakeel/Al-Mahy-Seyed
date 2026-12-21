import Link from 'next/link';

import JsonLd from '@/components/structured-data/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/structured-data-builders';
import type { Locale } from '@/lib/translations';
const labels: Record<string, Record<Locale, string>> = {
  '/services': { en: 'Our Services', ar: 'خدماتنا' },
  '/legal-services': { en: 'Legal Services', ar: 'الخدمات القانونية' },
  '/corporate-services': { en: 'Corporate Services', ar: 'خدمات الشركات' },
  '/accounting-services': { en: 'Accounting Services', ar: 'الخدمات المحاسبية' },
  '/notary-public-services': { en: 'Notary Public Services', ar: 'خدمات الكاتب العدل' },
  '/professional-services': { en: 'Professional Services', ar: 'الخدمات المهنية' },
  '/tax-services': { en: 'Tax Services', ar: 'الخدمات الضريبية' },
  '/expert-reports': { en: 'Expert Reports', ar: 'تقارير الخبرة' },
  '/second-passport': { en: 'Second Passport', ar: 'جواز السفر الثاني' },
};
export function ServiceBreadcrumbs({
  locale,
  path,
  country,
  hero,
}: {
  locale: Locale;
  path: string;
  country?: string;
  hero?: boolean;
}) {
  const ar = locale === 'ar';
  const paths = [
    '/services',
    ...(country ? ['/second-passport'] : []),
    ...(path === '/services' ? [] : [path]),
  ];
  const items = [
    { name: ar ? 'الرئيسية' : 'Home', path: '/' + locale },
    ...paths.map((p) => ({ name: labels[p]?.[locale] ?? country ?? p, path: '/' + locale + p })),
  ];
  const schema = buildBreadcrumbSchema(items);
  return (
    <>
      <JsonLd data={{ ...schema, '@id': schema.itemListElement.at(-1)?.item + '#breadcrumb' }} />
      <nav
        aria-label={ar ? 'مسار التنقل' : 'Breadcrumb'}
        dir={ar ? 'rtl' : 'ltr'}
        className={hero ? 'mb-6 text-white' : 'relative z-20 bg-[#160a0a] px-4 pt-24 pb-3 text-white md:px-8'}
      >
        <ol className="mx-auto flex max-w-[1186px] flex-wrap items-center gap-2 text-xs leading-5">
          {items.map(({ name, path }, i) => (
            <li key={path} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="text-[#d9b775]">
                  /
                </span>
              )}
              {i === items.length - 1 ? (
                <span aria-current="page" className="text-[#efd29c]">
                  {name}
                </span>
              ) : (
                <Link className="hover:underline" href={path}>
                  {name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

import Link from 'next/link';
import type { Locale } from '@/lib/translations';
import { INDUSTRIES, INDUSTRIES_HUB_COPY, getIndustryCopy } from '@/lib/industries-content';
import IndustryIcon from './IndustryIcon';

/** Homepage band linking business owners to their industry dashboard. */
export default function HomeIndustriesStrip({ locale }: { locale: Locale }) {
  const t = INDUSTRIES_HUB_COPY[locale];
  const isAr = locale === 'ar';

  return (
    <section aria-labelledby="industries-title" className="bg-[#F1EFF0] px-[5%] py-14 text-[#160A0A] md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden className="h-px w-10 bg-gold" />
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#805F23]">{t.eyebrow}</p>
            <span aria-hidden className="h-px w-10 bg-gold" />
          </div>
          <h2 id="industries-title" className="mt-5 text-3xl font-bold md:text-4xl">{t.title}</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.filter((industry) => industry.focus).map((industry, i) => {
            const copy = getIndustryCopy(industry, locale);
            return (
              <Link
                key={industry.slug}
                href={`/${locale}/industries/${industry.slug}`}
                className="group flex flex-col rounded-xl border border-gold/30 focus-visible:outline-2 focus-visible:-outline-offset-4 bg-white p-6 transition hover:border-gold hover:shadow-md"
              >
                <span className="flex items-center justify-between text-[#805F23]">
                  <IndustryIcon name={industry.icon} />
                  <span className="text-xs">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <span className="mt-6 text-lg font-semibold">{copy.name}</span>
                <span className="mt-2 flex-1 text-sm leading-6 text-[#160A0A]/75">{copy.cardSummary}</span>
                <span className="mt-5 text-sm font-semibold text-[#805F23] group-hover:underline">
                  {t.explore} {isAr ? '←' : '→'}
                </span>
              </Link>
            );
          })}
          <Link
            href={`/${locale}/industries`}
            className="group flex flex-col rounded-xl border border-gold/30 focus-visible:outline-2 focus-visible:-outline-offset-4 bg-gold-light p-6 text-[#160A0A] transition hover:bg-[#DCC18B]"
          >
            <span className="flex items-center justify-between">
              <IndustryIcon name="building" />
              <span className="text-xs">08</span>
            </span>
            <span className="mt-6 text-lg font-semibold">{isAr ? 'كل القطاعات' : 'All Industries'}</span>
            <span className="mt-2 flex-1 text-sm leading-6">
              {isAr ? 'التجارة، المطاعم، إدارة العقارات، الشركات العائلية والمستثمرون الأجانب' : 'Trading, restaurants, property management, family businesses and foreign investors.'}
            </span>
            <span className="mt-5 text-sm font-semibold">{isAr ? '←' : '→'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

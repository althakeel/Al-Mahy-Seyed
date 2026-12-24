import Link from 'next/link';
import type { Locale } from '@/lib/translations';
import { INDUSTRIES, INDUSTRIES_HUB_COPY, getIndustryCopy } from '@/lib/industries-content';
import IndustryIcon from './IndustryIcon';

/** Homepage band linking business owners to their industry dashboard. */
export default function HomeIndustriesStrip({ locale }: { locale: Locale }) {
  const t = INDUSTRIES_HUB_COPY[locale];
  const isAr = locale === 'ar';

  return (
    <section className="bg-[#0E1A2B] text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A24B]">{t.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{t.title}</h2>
          </div>
          <Link
            href={`/${locale}/industries`}
            className="shrink-0 text-sm font-semibold text-[#E8D5A8] underline-offset-4 hover:underline"
          >
            {isAr ? 'كل القطاعات ←' : 'All industries →'}
          </Link>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.filter((industry) => industry.focus).map((industry, i) => {
            const copy = getIndustryCopy(industry, locale);
            return (
              <Link
                key={industry.slug}
                href={`/${locale}/industries/${industry.slug}`}
                className="group flex flex-col bg-[#0E1A2B] p-7 transition hover:bg-[#1C2C44]"
              >
                <span className="flex items-center justify-between text-[#C9A24B]">
                  <IndustryIcon name={industry.icon} />
                  <span className="text-xs">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <span className="mt-6 text-lg font-semibold">{copy.name}</span>
                <span className="mt-2 flex-1 text-sm leading-6 text-white/65">{copy.cardSummary}</span>
                <span className="mt-5 text-sm font-semibold text-[#C9A24B] group-hover:text-[#E8D5A8]">
                  {t.explore} {isAr ? '←' : '→'}
                </span>
              </Link>
            );
          })}
          <Link
            href={`/${locale}/industries`}
            className="group flex flex-col justify-between bg-[#B38D42] p-7 text-white transition hover:bg-[#9A7635]"
          >
            <span className="text-lg font-semibold">{isAr ? 'كل القطاعات' : 'All industries'}</span>
            <span className="mt-6 text-sm leading-6 text-white/85">
              {isAr ? 'التجارة، المطاعم، إدارة العقارات، الشركات العائلية والمستثمرون الأجانب' : 'Trading, restaurants, property management, family businesses and foreign investors'}
            </span>
            <span className="mt-5 text-sm font-semibold">{isAr ? '←' : '→'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

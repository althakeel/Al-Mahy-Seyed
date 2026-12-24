import type { Metadata } from 'next';
import Link from 'next/link';
import FallbackImage from '@/components/FallbackImage';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { buildPageMetadata } from '@/lib/site-metadata';
import { buildBreadcrumbSchema } from '@/lib/structured-data-builders';
import { Locale } from '@/lib/translations';
import { isValidLocale } from '@/lib/utils';
import {
  INDUSTRIES,
  INDUSTRIES_HUB_COPY,
  buildWhatsappLink,
  getIndustryCopy,
} from '@/lib/industries-content';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  return buildPageMetadata(lang, '/industries', {
    en: { title: INDUSTRIES_HUB_COPY.en.seoTitle, description: INDUSTRIES_HUB_COPY.en.seoDescription },
    ar: { title: INDUSTRIES_HUB_COPY.ar.seoTitle, description: INDUSTRIES_HUB_COPY.ar.seoDescription },
  });
}

export default async function IndustriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  const t = INDUSTRIES_HUB_COPY[lang];
  const isAr = lang === 'ar';
  const focus = INDUSTRIES.filter((industry) => industry.focus);
  const more = INDUSTRIES.filter((industry) => !industry.focus);

  const breadcrumb = buildBreadcrumbSchema([
    { name: t.breadcrumbHome, path: `/${lang}` },
    { name: t.eyebrow, path: `/${lang}/industries` },
  ]);

  return (
    <main className="bg-[#F7F4EE] text-[#0E1A2B]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0E1A2B] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(#B38D42 1px, transparent 1px), linear-gradient(90deg, #B38D42 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#C9A24B]">{t.eyebrow}</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">{t.title}</h1>
          <div className="my-8 h-px w-24 bg-[#B38D42]" />
          <p className="max-w-2xl text-base leading-8 text-white/75 md:text-lg">{t.intro}</p>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {focus.map((industry, i) => {
              const copy = getIndustryCopy(industry, lang);
              return (
                <a
                  key={industry.slug}
                  href={`#${industry.slug}`}
                  className="group rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white/85 transition hover:border-[#B38D42] hover:text-white"
                >
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#C9A24B]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {copy.shortName}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry cards */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7635]">{t.focusEyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{t.focusTitle}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {focus.map((industry, index) => {
            const copy = getIndustryCopy(industry, lang);
            const wide = index === 0 || (index === focus.length - 1 && focus.length % 2 === 0);
            return (
              <article
                id={industry.slug}
                key={industry.slug}
                className={`group scroll-mt-28 overflow-hidden rounded-2xl border border-[#E6DFD2] bg-white shadow-[0_1px_0_rgba(14,26,43,0.04)] transition hover:-translate-y-0.5 hover:shadow-xl ${
                  wide ? 'md:col-span-2 md:grid md:grid-cols-2' : ''
                }`}
              >
                <div className={`relative overflow-hidden bg-[#0E1A2B] ${wide ? 'h-64 md:h-full' : 'h-56'}`}>
                  <FallbackImage
                    src={industry.image}
                    fallbackSrc={industry.fallbackImage}
                    alt={copy.name}
                    className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2B]/85 via-[#0E1A2B]/20 to-transparent" />
                  <span className="absolute bottom-4 start-5 text-5xl font-semibold text-white/90" style={{ fontFamily: 'var(--font-heading)' }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-col p-7 md:p-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7635]">{copy.audience}</p>
                  <h2 className="mt-3 text-2xl font-semibold md:text-3xl">{copy.name}</h2>
                  <p className="mt-4 leading-7 text-[#0E1A2B]/70">{copy.heroIntro}</p>
                  <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
                    {copy.desks.map((desk) => (
                      <li key={desk.title} className="flex items-center gap-2 text-[#0E1A2B]/80">
                        <IndustryIcon name={desk.icon} className="h-4 w-4 shrink-0 text-[#B38D42]" />
                        {desk.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/${lang}/industries/${industry.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0E1A2B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B38D42]"
                    >
                      {t.explore}
                      <span aria-hidden="true">{isAr ? '←' : '→'}</span>
                    </Link>
                    <a
                      href={buildWhatsappLink(copy.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#9A7635] underline-offset-4 hover:underline"
                    >
                      {t.whatsappCta}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* More sectors */}
      {more.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <h2 className="text-2xl font-semibold">{t.moreTitle}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {more.map((industry) => {
              const copy = getIndustryCopy(industry, lang);
              return (
                <Link
                  key={industry.slug}
                  id={industry.slug}
                  href={`/${lang}/industries/${industry.slug}`}
                  className="rounded-xl border border-[#E6DFD2] bg-white p-6 transition hover:border-[#B38D42] hover:shadow-md"
                >
                  <IndustryIcon name={industry.icon} className="h-6 w-6 text-[#B38D42]" />
                  <p className="mt-4 font-semibold">{copy.name}</p>
                  <p className="mt-2 text-sm leading-6 text-[#0E1A2B]/65">{copy.cardSummary}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* How we start */}
      <section className="border-y border-[#E6DFD2] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="text-3xl font-semibold md:text-4xl">{t.stepsTitle}</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {t.steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-[#B38D42] pt-6">
                <span className="text-sm font-semibold text-[#9A7635]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-7 text-[#0E1A2B]/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Other industry */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#0E1A2B] p-10 text-white md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="text-3xl font-semibold">{t.otherIndustry}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/75">{t.otherIndustryText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsappLink(isAr ? 'مرحبًا الماحي، أحتاج دعمًا قانونيًا لشركتي.' : 'Hello Almahy, I need legal support for my business.')}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#B38D42] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9A7635]"
            >
              {t.whatsappCta}
            </a>
            <Link
              href={`/${lang}/contact`}
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#B38D42]"
            >
              {t.contactCta}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

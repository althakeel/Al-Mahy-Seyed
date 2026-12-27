import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import FallbackImage from '@/components/FallbackImage';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { industryClientLogos } from '@/assets/logos/industry-client-logos';
import { buildPageMetadata } from '@/lib/site-metadata';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from '@/lib/structured-data-builders';
import { Locale } from '@/lib/translations';
import { isValidLocale } from '@/lib/utils';
import {
  ALMAHY_PHONE,
  INDUSTRIES,
  INDUSTRIES_HUB_COPY,
  buildWhatsappLink,
  getIndustry,
  getIndustryCopy,
} from '@/lib/industries-content';
import { DEEP_LABELS, getDeepCopy } from '@/lib/industries-deep-content';

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export const dynamicParams = false;

type PageParams = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale, slug } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  const industry = getIndustry(slug);
  if (!industry) return {};
  return buildPageMetadata(lang, `/industries/${slug}`, {
    en: { title: industry.en.seoTitle, description: industry.en.seoDescription },
    ar: { title: industry.ar.seoTitle, description: industry.ar.seoDescription },
  });
}

export default async function IndustryPage({ params }: PageParams) {
  const { locale, slug } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const copy = getIndustryCopy(industry, lang);
  const t = INDUSTRIES_HUB_COPY[lang];
  const isAr = lang === 'ar';
  const whatsapp = buildWhatsappLink(copy.whatsappText);
  const logos = industry.logoKeys.map((key) => industryClientLogos[key]).filter(Boolean);
  const totalServices = copy.desks.reduce((sum, desk) => sum + desk.items.length, 0);
  const otherIndustries = INDUSTRIES.filter((item) => item.slug !== industry.slug && item.focus === industry.focus);
  const deep = getDeepCopy(industry.slug, lang);
  const dl = DEEP_LABELS[lang];

  const jsonLd = [
    buildServiceSchema(lang, `/industries/${industry.slug}`, copy.seoTitle, copy.seoDescription),
    buildBreadcrumbSchema([
      { name: t.breadcrumbHome, path: `/${lang}` },
      { name: t.eyebrow, path: `/${lang}/industries` },
      { name: copy.name, path: `/${lang}/industries/${industry.slug}` },
    ]),
    buildFaqSchema(copy.faqs),
  ];

  return (
    <main className="bg-[#F8F6F1] text-[#160A0A]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero with dashboard preview */}
      <section className="relative overflow-hidden bg-[#160A0A] text-white">
        <FallbackImage
          src={industry.image}
          fallbackSrc={industry.fallbackImage}
          alt=""
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#160A0A] via-[#160A0A]/90 to-[#160A0A]/60 rtl:bg-gradient-to-l" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <nav aria-label="Breadcrumb" className="mb-8 text-xs text-white/60">
              <Link href={`/${lang}`} className="hover:text-[#C9A24B]">{t.breadcrumbHome}</Link>
              <span className="mx-2">/</span>
              <Link href={`/${lang}/industries`} className="hover:text-[#C9A24B]">{t.eyebrow}</Link>
              <span className="mx-2">/</span>
              <span className="text-white/90">{copy.shortName}</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A24B]">{copy.audience}</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">{copy.heroTitle}</h1>
            <div className="my-7 h-px w-24 bg-[#B38D42]" />
            <p className="max-w-xl text-base leading-8 text-white/75 md:text-lg">{copy.heroIntro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-[#805F23] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#9A7635]"
              >
                {t.whatsappCta}
              </a>
              <a
                href={`tel:${ALMAHY_PHONE}`}
                className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#B38D42]"
              >
                {t.callCta}
              </a>
            </div>
          </div>

          {/* Dashboard preview card */}
          <div className="rounded-xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-md sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A24B]">Almahy</p>
                <p className="mt-1 text-lg font-semibold">{copy.dashboardTitle}</p>
              </div>
              <div className="text-end">
                <p className="text-3xl font-bold text-[#E8D5A8]" style={{ fontFamily: 'var(--font-heading)' }}>
                  {totalServices}
                </p>
                <p className="text-[11px] text-white/60">{isAr ? 'خدمة متاحة' : 'services ready'}</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {copy.desks.map((desk, i) => (
                <a
                  key={desk.title}
                  href={`#desk-${i + 1}`}
                  className="group rounded-xl border border-white/10 bg-[#160A0A]/60 p-4 transition hover:border-[#B38D42] hover:bg-[#160A0A]"
                >
                  <IndustryIcon name={desk.icon} className="h-6 w-6 text-[#C9A24B]" />
                  <p className="mt-3 text-sm font-semibold leading-5">{desk.title}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-[11px] text-white/55">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {desk.items.length} {isAr ? 'خدمات' : 'services'}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full dashboard */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7635]">{copy.shortName}</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">{copy.dashboardTitle}</h2>
          <p className="mt-4 leading-8 text-[#160A0A]/70">{copy.dashboardIntro}</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {copy.desks.map((desk, i) => (
            <article
              id={`desk-${i + 1}`}
              key={desk.title}
              className="flex scroll-mt-28 flex-col rounded-xl border border-[#E6DFD2] bg-white p-7 transition hover:border-[#B38D42] hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#160A0A] text-[#C9A24B]">
                  <IndustryIcon name={desk.icon} />
                </span>
                <span className="text-sm font-semibold text-[#805F23]">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{desk.title}</h3>
              <ul className="mt-4 flex-1 space-y-3">
                {desk.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-[#160A0A]/75">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-md bg-[#805F23]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${lang}${desk.href}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#9A7635] hover:text-[#160A0A]"
              >
                {t.viewService}
                <span aria-hidden="true">{isAr ? '←' : '→'}</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {deep && (
        <>
          {/* Business cycle */}
          <section className="border-y border-[#E6DFD2] bg-white">
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7635]">{dl.cycleEyebrow}</p>
              <h2 className="mt-3 max-w-3xl text-3xl font-bold md:text-4xl">{deep.cycleTitle}</h2>
              <p className="mt-4 max-w-3xl leading-8 text-[#160A0A]/70">{deep.cycleIntro}</p>
              <ol className="mt-12 grid gap-6 md:grid-cols-5">
                {deep.cycle.map((step, i) => (
                  <li key={step.stage} className="relative rounded-xl bg-[#F8F6F1] p-6">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#160A0A] text-sm font-semibold text-[#E8D5A8]">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 text-lg font-semibold">{step.stage}</h3>
                    <ul className="mt-3 space-y-2">
                      {step.items.map((item) => (
                        <li key={item} className="flex gap-2 text-sm leading-6 text-[#160A0A]/75">
                          <span aria-hidden="true" className="mt-2 h-1 w-3 shrink-0 bg-[#B38D42]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Collections & enforcement */}
          <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7635]">{dl.recoveryEyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{deep.recoveryTitle}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {deep.recovery.map((tool, i) => (
                <div key={tool.title} className="rounded-xl border-t-4 border-[#B38D42] bg-white p-6 shadow-sm">
                  <span className="text-sm font-semibold text-[#9A7635]">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 text-lg font-semibold">{tool.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#160A0A]/70">{tool.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
              <div className="rounded-xl bg-[#160A0A] p-8 text-white">
                <h3 className="flex items-center gap-3 text-xl font-semibold">
                  <IndustryIcon name="stamp" className="h-6 w-6 text-[#C9A24B]" />
                  {dl.noticesTitle}
                </h3>
                <ul className="mt-6 space-y-3">
                  {deep.notices.map((notice) => (
                    <li key={notice} className="flex gap-3 text-sm leading-6 text-white/80">
                      <span aria-hidden="true" className="text-[#C9A24B]">✓</span>
                      {notice}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[#E6DFD2] bg-white p-8">
                <h3 className="flex items-center gap-3 text-xl font-semibold">
                  <IndustryIcon name="contract" className="h-6 w-6 text-[#805F23]" />
                  {dl.contractsTitle}
                </h3>
                <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {deep.contracts.map((contract) => (
                    <li key={contract} className="flex gap-3 border-b border-[#E6DFD2] pb-3 text-sm leading-6 text-[#160A0A]/80">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-md bg-[#805F23]" />
                      {contract}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Forums & regulatory framework */}
          <section className="border-t border-[#E6DFD2] bg-white">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2">
              <div>
                <h2 className="text-2xl font-semibold md:text-3xl">{dl.forumsTitle}</h2>
                <dl className="mt-8 space-y-6">
                  {deep.forums.map((forum) => (
                    <div key={forum.name} className="border-s-2 border-[#B38D42] ps-5">
                      <dt className="font-semibold">{forum.name}</dt>
                      <dd className="mt-1 text-sm leading-7 text-[#160A0A]/70">{forum.text}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-8 rounded-xl bg-[#F8F6F1] p-5 text-sm leading-7 text-[#160A0A]/75">{dl.litigationNote}</p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold md:text-3xl">{dl.lawsTitle}</h2>
                <dl className="mt-8 space-y-6">
                  {deep.laws.map((law) => (
                    <div key={law.name} className="border-s-2 border-[#160A0A] ps-5">
                      <dt className="font-semibold">{law.name}</dt>
                      <dd className="mt-1 text-sm leading-7 text-[#160A0A]/70">{law.text}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-8 text-xs leading-6 text-[#160A0A]/55">{dl.lawsNote}</p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Risks */}
      <section className="bg-[#160A0A] text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A24B]">{t.risksEyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">{copy.risksTitle}</h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl bg-white/10 md:grid-cols-2">
            {copy.risks.map((risk, i) => (
              <div key={risk.title} className="bg-[#160A0A] p-8">
                <span className="text-sm text-[#C9A24B]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-xl font-semibold">{risk.title}</h3>
                <p className="mt-3 leading-7 text-white/70">{risk.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client logos */}
      {logos.length > 0 && (
        <section className="border-b border-[#E6DFD2] bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <h2 className="text-center text-xl font-semibold md:text-2xl">{t.clientsTitle}</h2>
            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
              {logos.map((logo) => (
                <li key={logo.alt} className="flex h-16 w-36 items-center justify-center">
                  <Image
                    src={logo.src}
                    // The image optimizer fails to resolve Unicode filenames on Windows.
                    unoptimized={/[^\x00-\x7F]/.test(logo.src.src)}
                    alt={logo.alt}
                    className="max-h-16 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                    sizes="144px"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Steps */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <h2 className="text-3xl font-bold md:text-4xl">{t.stepsTitle}</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {t.steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-[#B38D42] pt-6">
              <span className="text-sm font-semibold text-[#9A7635]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 leading-7 text-[#160A0A]/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#E6DFD2] bg-white">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
          <h2 className="text-3xl font-bold md:text-4xl">{t.faqTitle}</h2>
          <div className="mt-10 divide-y divide-[#E6DFD2] border-y border-[#E6DFD2]">
            {copy.faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {faq.question}
                  <span className="text-2xl text-[#805F23] transition group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-4 leading-8 text-[#160A0A]/70">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other industries + CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <h2 className="text-2xl font-semibold">{t.otherIndustriesTitle}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherIndustries.map((item) => {
            const other = getIndustryCopy(item, lang);
            return (
              <Link
                key={item.slug}
                href={`/${lang}/industries/${item.slug}`}
                className="rounded-xl border border-[#E6DFD2] bg-white p-6 transition hover:border-[#B38D42] hover:shadow-md"
              >
                <p className="font-semibold">{other.name}</p>
                <p className="mt-2 text-sm leading-6 text-[#160A0A]/65">{other.cardSummary}</p>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-xl bg-[#160A0A] p-10 text-white md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="text-3xl font-bold">{copy.heroTitle}</h2>
            <p className="mt-3 text-white/70">{t.steps[2].text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-[#805F23] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9A7635]"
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

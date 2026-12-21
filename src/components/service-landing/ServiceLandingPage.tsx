import Link from 'next/link';
import JsonLd from '@/components/structured-data/JsonLd';
import { ServicePageSeo } from '@/lib/with-service-seo';
import { buildFaqSchema } from '@/lib/structured-data-builders';
import type { ServiceLanding } from '@/lib/service-landing-content';
import { SERVICE_LANDINGS } from '@/lib/service-landing-content';
import type { Locale } from '@/lib/translations';

const WHATSAPP_NUMBER = '971504096028';
const PHONE_DISPLAY = '+971 4 264 8831';
const PHONE_HREF = 'tel:+97142648831';

function WhatsappButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center rounded-full bg-[#B38D42] px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-amber-300"
    >
      {label}
    </a>
  );
}

export default function ServiceLandingPage({ locale, service }: { locale: Locale; service: ServiceLanding }) {
  const isArabic = locale === 'ar';
  const c = service.content[locale];
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(c.whatsappMessage)}`;
  const related = Object.values(SERVICE_LANDINGS).filter((s) => s.slug !== service.slug);

  return (
    <>
      <ServicePageSeo
        locale={locale}
        path={`/${service.slug}`}
        copy={service.seo}
        breadcrumbMiddle={{ name: isArabic ? 'خدماتنا' : 'Services', path: `/${locale}/services` }}
      />
      <JsonLd id={`faq-schema-${service.slug}`} data={buildFaqSchema(c.faq)} />

      <main className="min-h-screen bg-slate-950 text-white" dir={isArabic ? 'rtl' : 'ltr'}>
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-[#160A0A]" />
          <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-16 pt-24 text-center md:px-8">
            <p className="mb-5 inline-flex rounded-full border border-white/20 px-4 py-2 text-sm text-slate-200">{c.eyebrow}</p>
            <h1 className="mb-6 max-w-4xl text-3xl font-bold leading-tight md:text-5xl">{c.h1}</h1>
            <div className="mb-8 max-w-3xl space-y-4 text-base leading-relaxed text-slate-200 md:text-lg">
              {c.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <WhatsappButton href={whatsappHref} label={isArabic ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'} />
              <a href={PHONE_HREF} className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-white transition-colors hover:bg-white/10" dir="ltr">
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 md:px-8">
          <h2 className="mb-6 text-2xl font-semibold text-amber-200 md:text-3xl">{c.whatWeHandleTitle}</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.whatWeHandle.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{item.title}</h3>
                <p className="leading-relaxed text-slate-300">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 md:px-8">
          <h2 className="mb-6 text-2xl font-semibold text-amber-200 md:text-3xl">{c.processTitle}</h2>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {c.process.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#B38D42] text-sm text-amber-200">{index + 1}</span>
                <h3 className="mb-2 font-semibold text-white">{step.title}</h3>
                <p className="leading-relaxed text-slate-300">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-amber-200">{c.documentsTitle}</h2>
            <ul className="list-disc space-y-2 ps-5 text-slate-300">
              {c.documents.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-amber-200">{c.whyTitle}</h2>
            <ul className="list-disc space-y-2 ps-5 text-slate-300">
              {c.why.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-12 md:px-8">
          <h2 className="mb-6 text-2xl font-semibold text-amber-200 md:text-3xl">{c.faqTitle}</h2>
          <div className="space-y-3">
            {c.faq.map((item) => (
              <details key={item.question} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <summary className="cursor-pointer font-semibold text-white">{item.question}</summary>
                <p className="mt-3 leading-relaxed text-slate-300">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-12 text-center md:px-8">
          <h2 className="mb-3 text-2xl font-semibold md:text-3xl">{c.ctaTitle}</h2>
          <p className="mb-6 text-slate-300">{c.ctaText}</p>
          <WhatsappButton href={whatsappHref} label={isArabic ? 'أرسل تفاصيلك عبر واتساب' : 'Send your details on WhatsApp'} />
        </section>

        <section className="mx-auto max-w-6xl border-t border-white/10 px-4 py-10 md:px-8">
          <h2 className="mb-4 text-lg font-semibold text-slate-200">{isArabic ? 'خدمات ذات صلة' : 'Related services'}</h2>
          <ul className="flex flex-wrap gap-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/${locale}/${r.slug}`} className="inline-flex rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 hover:border-[#B38D42] hover:text-amber-200">
                  {r.content[locale].h1}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`/${locale}/services`} className="inline-flex rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 hover:border-[#B38D42] hover:text-amber-200">
                {isArabic ? 'كل الخدمات' : 'All services'}
              </Link>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}

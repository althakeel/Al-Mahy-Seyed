import { SHOW_CORPORATE_SERVICES } from '@/lib/feature-flags';
import Link from 'next/link';
import { homepageContent } from '@/lib/homepage-content';

import { Locale } from '@/lib/translations';
import { getServiceShowcaseItems } from '@/lib/services-showcase';
import Image from 'next/image';

interface ServicesSectionProps {
  locale: Locale;
}

export default function ServicesSection({ locale }: ServicesSectionProps) {
  const copy = homepageContent[locale];
  const existing = getServiceShowcaseItems(locale);
  const services = copy.services.filter(service => SHOW_CORPORATE_SERVICES || service.slug !== 'corporate-services').map(service => {
    const original = existing.find(item => item.slug === service.slug);
    const tax = service.slug === 'tax-services';
    return {
      ...service,
      image: original?.image ?? (tax ? '/assets/services/accounting.webp' : '/assets/services/corporate.webp'),
      alt: original?.alt ?? service.title,
      features: service.highlights.map((label, index) => ({
        label,
        icon: original?.features[index]?.icon ?? (['chart', 'document', 'team'] as const)[index],
      })),
    };
  });
  const isArabic = locale === 'ar';

  return (
    <section id="services" tabIndex={-1} className="scroll-mt-32 w-full bg-[#F7F4EE] py-20 md:py-28">
      <div className="ed-container">
        <div className="grid gap-8 border-b border-[#0E1A2B]/10 pb-12 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-end">
          <div>
            <p className="ed-eyebrow">{isArabic ? 'ما نقدمه' : 'What We Offer'}</p>
            <h2 className="ed-title mt-6 max-w-[760px]">{copy.servicesTitle}</h2>
          </div>
          <p className="ed-lead">{copy.servicesIntro}</p>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <li key={service.slug} className="group flex flex-col">
              <Link href={`/${locale}/${service.slug}`} className="relative block overflow-hidden bg-[#0E1A2B]" tabIndex={-1} aria-hidden="true">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 100vw"
                    className="object-cover opacity-95 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1422]/55 via-transparent to-transparent" aria-hidden />
                  <span className="absolute bottom-4 start-4 font-[family-name:var(--font-heading)] text-[40px] [font-variant-numeric:lining-nums] leading-none text-white/90">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </Link>

              <div className="flex flex-1 flex-col border-b border-[#0E1A2B]/10 pb-7 pt-6">
                <h3 className="text-[28px] font-medium leading-tight text-[#0E1A2B] [html[lang=ar]_&]:text-[24px] [html[lang=ar]_&]:font-bold">
                  <Link href={`/${locale}/${service.slug}`} className="transition-colors hover:text-[#9A7635]">
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[14.5px] leading-7 text-[#0E1A2B]/70">{service.description}</p>
                <ul className="mt-5 space-y-2">
                  {service.features.map(feature => (
                    <li key={feature.label} className="flex items-center gap-3 text-[13px] font-medium text-[#0E1A2B]/85">
                      <span className="h-px w-4 bg-[#B38D42]" aria-hidden />
                      {feature.label}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Link href={`/${locale}/${service.slug}`} className="ed-link !tracking-[0.1em]">
                    {service.cta}
                    <svg className={`h-3.5 w-3.5 ${isArabic ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* Guidance band */}
        <div className="relative mt-20 overflow-hidden bg-[#0E1A2B] px-6 py-12 text-white md:px-14 md:py-14">
          <div className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full border border-[#B38D42]/25" aria-hidden />
          <div className="pointer-events-none absolute -end-10 -top-10 h-44 w-44 rounded-full border border-[#B38D42]/15" aria-hidden />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="ed-eyebrow">{isArabic ? 'إرشاد متخصص' : 'Expert Guidance'}</p>
              <h3 className="mt-5 text-[32px] font-medium leading-tight md:text-[40px] [html[lang=ar]_&]:font-bold">
                {isArabic ? 'هل تحتاج إلى مساعدة في اختيار الخدمة المناسبة؟' : 'Need help choosing the right service?'}
              </h3>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/70">
                {isArabic
                  ? 'تحدث مع مختصينا للعثور على الحل المناسب لاحتياجاتك.'
                  : 'Speak with our specialists to find the right solution for your needs.'}
              </p>
            </div>
            <Link href={`/${locale}/contact`} className="ed-btn ed-btn-gold">
              {copy.consult}
              <svg className={`h-4 w-4 ${isArabic ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

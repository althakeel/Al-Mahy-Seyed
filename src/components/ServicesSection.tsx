import { SHOW_CORPORATE_SERVICES } from '@/lib/feature-flags';
import Link from 'next/link';
import { homepageContent } from '@/lib/homepage-content';

import { Locale } from '@/lib/translations';
import { getServiceShowcaseItems } from '@/lib/services-showcase';
import ServiceShowcaseBlock from '@/components/ServiceShowcaseBlock';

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
    <section id="services" tabIndex={-1} className="scroll-mt-32 w-full bg-[#F1EFF0]">
      <div className="bg-[#F1EFF0] py-5 md:py-5">
        <div className="mx-auto max-w-[1250px] px-4 text-center md:px-8">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-10 bg-[#B38D42]" aria-hidden />
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#B38D42]">
              {isArabic ? 'ما نقدمه' : 'What We Offer'}
            </span>
            <span className="h-px w-10 bg-[#B38D42]" aria-hidden />
          </div>
          <h2 className="mt-5 text-3xl font-bold text-[#160A0A] md:text-4xl">
            {copy.servicesTitle}
          </h2>
          <p className="mt-4 text-[#160A0A]/75">{copy.servicesIntro}</p>
        </div>
      </div>

      {services.map((service, index) => (
        <ServiceShowcaseBlock
          key={service.slug}
          item={service}
          cta={service.cta}
          index={index}
          locale={locale}
          reversed={index % 2 === 1}
        />
      ))}
     
<div className="mx-auto max-w-[1250px] px-4 pb-12 pt-6 md:px-8 md:pb-16">
  <div className="rounded-xl border border-[#B38D42]/25 bg-[#F8F6F1] px-6 py-10 text-center md:px-12 md:py-12">

    <span
      aria-hidden="true"
      className="mx-auto mb-5 block h-[2px] w-14 bg-[#B38D42]"
    />

    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#987534]">
      {isArabic ? 'إرشاد متخصص' : 'Expert Guidance'}
    </p>

    <h3 className="text-2xl font-bold text-[#160A0A] md:text-3xl">
      {isArabic
        ? 'هل تحتاج إلى مساعدة في اختيار الخدمة المناسبة؟'
        : 'Need help choosing the right service?'}
    </h3>

    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#160A0A]/70 md:text-base">
      {isArabic
        ? 'تحدث مع مختصينا للعثور على الحل المناسب لاحتياجاتك.'
        : 'Speak with our specialists to find the right solution for your needs.'}
    </p>

    <Link
      href={`/${locale}/contact`}
      className="hero-btn-glow-solid mt-7 inline-flex min-h-[52px] max-w-full items-center justify-center gap-3 rounded-md bg-[#B38D42] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-200 hover:bg-[#9A7635] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B38D42]"
    >
      {copy.consult}

      <svg
        className={`h-4 w-4 ${isArabic ? 'rotate-180' : ''}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 8l4 4m0 0l-4 4m4-4H3"
        />
      </svg>
    </Link>

  </div>
</div>

    </section>
  );
}

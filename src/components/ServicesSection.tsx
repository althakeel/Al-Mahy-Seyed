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
  const services = copy.services.map(service => {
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
      <div className="pb-12 text-center">
        <Link href={`/${locale}/contact`} className="inline-flex rounded-md bg-[#B38D42] px-7 py-4 font-semibold text-white hover:bg-[#9A7635]">
          {copy.consult}
        </Link>
      </div>
    </section>
  );
}

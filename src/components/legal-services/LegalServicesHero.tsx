import Link from 'next/link';
import { ServiceBreadcrumbs } from '@/components/ServiceBreadcrumbs';
import Image from 'next/image';
import { Locale } from '@/lib/translations';

function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

const LEGAL_SERVICES_HERO_BG = '/assets/banner/legal-services-hero-bg.webp';

interface LegalServicesHeroProps {
  locale: Locale;
  copy: {
    practiceAreasTitle: string;
  };
}

export default function LegalServicesHero({ locale, copy }: LegalServicesHeroProps) {
  const isArabic = locale === 'ar';

  const trust = isArabic
    ? ['خبرة قانونية في دولة الإمارات', 'استشارات بسرية تامة', 'دعم مصمم وفق احتياجاتك']
    : ['UAE Legal Expertise', 'Confidential Consultation', 'Personalised Support'];
  return (
    <section className="relative min-h-[420px] overflow-hidden bg-[#0A1422] pt-28 text-white md:min-h-[480px] md:pt-32">
      <Image
        src={LEGAL_SERVICES_HERO_BG}
        alt=""
        fill
        priority
        className={`object-cover ${isArabic ? 'object-[20%_center]' : 'object-[80%_center]'}`}
        sizes="(max-width: 1920px) 100vw, 1920px"
      />
      <div
        className={`absolute inset-0 ${
          isArabic ? 'bg-gradient-to-l' : 'bg-gradient-to-r'
        } from-[#0A1422]/92 via-[#0E1A2B]/78 to-[#0E1A2B]/25`}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[#0A1422]/20" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1250px] px-4 pb-14 md:px-8 md:pb-16">
        <ServiceBreadcrumbs locale={locale} path="/legal-services" hero />
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className={`lg:col-span-8 ${isArabic ? 'text-right' : 'text-left'}`}>
            <div className={`mb-5 flex items-center gap-3 ${isArabic ? 'flex-row-reverse justify-end' : ''}`}>
              <span className="h-px w-8 shrink-0 bg-[#B38D42]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e4bf79]">
                {isArabic ? 'حلول قانونية عملية.' : 'Practical Legal Solutions.'}
              </p>
            </div>

            <h1
              className="max-w-3xl text-3xl font-bold leading-tight text-balance text-white md:text-4xl lg:text-[2.85rem]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {isArabic ? 'خدمات قانونية متخصصة في دبي' : 'Professional Legal Services in Dubai'}
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/90">
              {isArabic
                ? 'تقدّم الماحي استشارات قانونية للأفراد والشركات والمستثمرين في أنحاء الإمارات. نساعدك على فهم حقوقك وإدارة المخاطر القانونية واتخاذ قرارات مدروسة.'
                : 'Almahy provides legal consultancy services for individuals, businesses and investors across the UAE. We help you understand your rights, manage legal risks and make informed decisions.'}
            </p>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/90">
              {isArabic
                ? 'تشمل استشاراتنا القانونية في دبي التقاضي وقانون الشركات والعقارات والأسرة وتسوية المنازعات. نقدّم حلولاً عملية تركز على العميل وإرشادات واضحة تراعي احتياجاتك وأهدافك القانونية.'
                : 'Our legal advisory services in Dubai cover litigation, corporate law, real estate law, family law, and dispute resolution with practical, client-focused solutions. We offer clear guidance based on your legal needs and goals.'}
            </p>
          </div>

          <div
            className={`flex flex-wrap gap-3.5 max-sm:flex-col max-sm:items-stretch lg:col-span-4 ${
              isArabic ? 'justify-start lg:justify-start' : 'justify-start lg:justify-end'
            }`}
          >
            <Link
              href={`/${locale}/contact`}
              className="hero-btn-glow-solid inline-flex min-h-[52px] max-sm:w-full max-sm:justify-center cursor-pointer items-center gap-2 rounded-md bg-[#966f29] px-7 text-[12px] font-semibold uppercase tracking-[0.14em] rtl:tracking-normal text-white transition-all duration-200 hover:border-[#9A7635] hover:bg-[#9A7635] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B38D42]"
            >
              {isArabic ? 'احجز استشارة قانونية' : 'Book a Consultation'}
              <ArrowIcon className={`h-3.5 w-3.5 ${isArabic ? 'rotate-180' : ''}`} />
            </Link>
            <a
              href="#legal-practice-areas"
              className="hero-btn-glow-outline inline-flex min-h-[52px] max-sm:w-full max-sm:justify-center cursor-pointer items-center gap-2 rounded-md bg-transparent px-7 text-[12px] font-semibold uppercase tracking-[0.14em] rtl:tracking-normal text-white transition-all duration-200 hover:bg-[rgba(179,141,66,0.10)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B38D42]"
            >
              {copy.practiceAreasTitle}
              <ArrowIcon className={`h-4 w-4 text-[#B38D42] ${isArabic ? 'rotate-180' : ''}`} />
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm lg:col-span-12">
            {trust.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="text-[#e4bf79]">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

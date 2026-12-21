import AccountingServicesHero from '@/components/accounting-services/AccountingServicesHero';
import AccountingIntroSection from '@/components/accounting-services/AccountingIntroSection';
import AccountingDeliverablesGrid from '@/components/accounting-services/AccountingDeliverablesGrid';
import AccountingWhyChooseSection from '@/components/accounting-services/AccountingWhyChooseSection';
import AccountingCtaSection from '@/components/accounting-services/AccountingCtaSection';
import ServiceFaqSection from '@/components/ServiceFaqSection';
import ServiceInformationSection from '@/components/ServiceInformationSection';
import { additionalServiceContent } from '@/lib/additional-service-content';
import { PAGE_SEO } from '@/lib/site-metadata';
import type { Locale } from '@/lib/translations';
import { ServicePageSeo } from '@/lib/with-service-seo';

type Card = { title: string; desc: string };

interface AdvisoryServiceProps {
  lang: Locale;
  slug: 'professional-services' | 'tax-services';
  content: {
    heroTitle: string;
    heroSubtitle: string;
    mainTitle: string;
    mainDesc: string;
    services: Card[];
    whyChoose: Card[];
    ctaText: string;
  };
  quoteHref: string;
  ctaDescription: string;
}

export default function AdvisoryServicePage({
  lang, slug, content, quoteHref, ctaDescription,
}: AdvisoryServiceProps) {
  const isArabic = lang === 'ar';
  const tax = slug === 'tax-services';
  const additional = additionalServiceContent[slug][lang];
  const actions = { lang, isArabic, contactLabel: isArabic ? 'تواصل معنا' : 'Contact Us' };
  const photo = tax
    ? {
        src: '/assets/bannerSlider/hero-office-collaboration.webp',
        alt: isArabic ? 'فريق الماحي يراجع المستندات في المكتب' : 'Almahy team reviewing documents in the office',
      }
    : {
        src: '/assets/bannerSlider/hero-team-presentation.webp',
        alt: isArabic ? 'فريق الماحي يناقش مخطط العمل خلال اجتماع' : 'Almahy team discussing a workflow chart in a meeting',
      };

  return (
    <>
      <ServicePageSeo
        locale={lang}
        path={`/${slug}`}
        copy={tax ? PAGE_SEO.taxServices : PAGE_SEO.professionalServices}
        faqs={additional.faqs}
      />
      <main className="min-h-screen bg-white text-start text-[#160A0A]" lang={lang} dir={isArabic ? 'rtl' : 'ltr'}>
        <AccountingServicesHero
          {...actions}
          alignStart
          photo={photo}
          badge={isArabic ? 'الماحي · خدماتنا' : 'Almahy · Our services'}
          title={content.heroTitle}
          subtitle={content.heroSubtitle}
          chips={content.services.slice(0, 3).map(service => service.title)}
          ctaText={content.ctaText}
        />
        <AccountingIntroSection
          isArabic={isArabic}
          eyebrow={isArabic ? 'حلولنا' : 'Our solutions'}
          title={content.mainTitle}
          description={content.mainDesc}
        />
        <AccountingDeliverablesGrid
          isArabic={isArabic}
          eyebrow={isArabic ? 'الخدمات' : 'Services'}
          title={isArabic ? 'ماذا نقدم' : 'What we deliver'}
          services={content.services}
        />
        <ServiceInformationSection
          isArabic={isArabic}
          eyebrow={additional.eyebrow}
          title={additional.title}
          items={additional.items}
        />
        <AccountingWhyChooseSection
          isArabic={isArabic}
          title={isArabic ? `لماذا تختار الماحي لتقديم ${content.heroTitle}؟` : `Why Choose Almahy for ${content.heroTitle}?`}
          items={content.whyChoose}
        />
        <ServiceFaqSection isArabic={isArabic} items={additional.faqs} />
        <AccountingCtaSection
          {...actions}
          eyebrow={isArabic ? 'ابدأ الآن' : 'Get started'}
          title={isArabic ? 'تواصل معنا اليوم' : 'Get In Touch Today'}
          description={ctaDescription}
          quoteHref={quoteHref}
          ctaText={isArabic ? 'احصل على عرض أسعار' : 'Get a Quote'}
        />
      </main>
    </>
  );
}

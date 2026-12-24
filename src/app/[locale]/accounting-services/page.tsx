import type { Metadata } from 'next';
import { buildPageMetadata, PAGE_SEO } from '@/lib/site-metadata';
import { ServicePageSeo } from '@/lib/with-service-seo';
import type { Locale } from '@/lib/translations';
import { isValidLocale } from '@/lib/utils';

import AccountingServicesHero from '@/components/accounting-services/AccountingServicesHero';
import AccountingIntroSection from '@/components/accounting-services/AccountingIntroSection';
import AccountingDeliverablesGrid from '@/components/accounting-services/AccountingDeliverablesGrid';
import AccountingWhyChooseSection from '@/components/accounting-services/AccountingWhyChooseSection';
import AccountingCtaSection from '@/components/accounting-services/AccountingCtaSection';

import ServiceInformationSection from '@/components/ServiceInformationSection';
import ServiceFaqSection from '@/components/ServiceFaqSection';
import { SeoAudienceSection, SeoConsultationCta, consultationUrl } from '@/components/ServiceSeoSupplement';

import { accountingServicesContent } from '@/lib/accounting-services-content';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';

  return buildPageMetadata(
    lang,
    '/accounting-services',
    PAGE_SEO.accountingServices
  );
}

export default async function AccountingServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  const isArabic = lang === 'ar';

  const pageContent = accountingServicesContent[lang];
  const whatsapp = consultationUrl(pageContent.consultationMessage);

  return (
    <>
      <ServicePageSeo
        locale={lang}
        path="/accounting-services"
        copy={PAGE_SEO.accountingServices}
        faqs={pageContent.faqs}
      />

      <main
        className={`min-h-screen bg-white text-[#0E1A2B] ${
          isArabic ? 'text-right' : 'text-left'
        }`}
        dir={isArabic ? 'rtl' : 'ltr'}
        lang={lang}
      >
        <AccountingServicesHero
          isArabic={isArabic}
          lang={lang}
          badge={isArabic ? 'الماحي · المحاسبة' : 'Almahy · Accounting'}
          title={pageContent.heroTitle}
          subtitle={pageContent.heroSubtitle}
          chips={pageContent.chips}
          ctaText={pageContent.ctaText}
          contactLabel={pageContent.exploreLabel}
          secondaryHref="#accounting-services-list"
          primaryHref={whatsapp}
        />

        <AccountingIntroSection
          isArabic={isArabic}
          eyebrow={isArabic ? 'حلولنا' : 'Our solutions'}
          title={pageContent.mainTitle}
          description={pageContent.mainDesc}
        />

        <AccountingDeliverablesGrid
          isArabic={isArabic}
          eyebrow={isArabic ? 'الخدمات' : 'Services'}
          title={pageContent.servicesTitle}
          sectionId="accounting-services-list"
          services={pageContent.services}
        />

        <SeoConsultationCta text={pageContent.midText} label={pageContent.midLabel} href={whatsapp} />
        <SeoAudienceSection title={pageContent.audienceTitle} items={pageContent.audience}
          label={pageContent.audienceCta} href={whatsapp} />

        <ServiceInformationSection
          isArabic={isArabic}
          eyebrow={pageContent.eyebrow}
          title={pageContent.title}
          items={pageContent.items}
        />

        <SeoConsultationCta label={pageContent.processCta} href={whatsapp} />

        <AccountingWhyChooseSection
          isArabic={isArabic}
          title={pageContent.whyTitle}
          items={pageContent.whyUs}
        />

        <ServiceFaqSection
          isArabic={isArabic}
          items={pageContent.faqs}
          headingQuestions
        />

        <AccountingCtaSection
          isArabic={isArabic}
          lang={lang}
          eyebrow={isArabic ? 'ابدأ الآن' : 'Get started'}
          title={pageContent.finalTitle}
          description={pageContent.finalText}
          ctaText={pageContent.finalPrimary}
          quoteHref={whatsapp}
          contactLabel={pageContent.finalSecondary}
        />
      </main>
    </>
  );
}

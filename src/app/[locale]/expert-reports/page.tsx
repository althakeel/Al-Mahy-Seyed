import ServiceFaqSection from '@/components/ServiceFaqSection';
import ServiceInformationSection from '@/components/ServiceInformationSection';
import { expertReportsSeo } from '@/lib/three-service-seo-content';
import { SeoDocumentsSection, consultationUrl } from '@/components/ServiceSeoSupplement';
import type { Metadata } from 'next';
import { buildPageMetadata, PAGE_SEO } from '@/lib/site-metadata';
import { ServicePageSeo } from '@/lib/with-service-seo';
import { Locale } from '@/lib/translations';
import { isValidLocale } from '@/lib/utils';
import ExpertReportsHero from '@/components/expert-reports/ExpertReportsHero';
import ExpertReportsServicesSection from '@/components/expert-reports/ExpertReportsServicesSection';
import ExpertReportsDeliverablesGrid from '@/components/expert-reports/ExpertReportsDeliverablesGrid';
import ExpertReportsTrustedSection from '@/components/expert-reports/ExpertReportsTrustedSection';
import ExpertReportsWhySection from '@/components/expert-reports/ExpertReportsWhySection';
import ExpertReportsInlineCta from '@/components/expert-reports/ExpertReportsInlineCta';

const galleryImages = [
  {
    src: '/assets/bannerSlider/hero-team-presentation.webp',
    alt: {
      en: 'Almahy management team during a professional meeting',
      ar: 'فريق إدارة الماحي خلال اجتماع مهني',
    },
  },
  {
    src: '/assets/services/accounting.webp',
    alt: {
      en: 'Expert financial analysis and reporting',
      ar: 'التحليل المالي وإعداد تقارير الخبرة المالية',
    },
  },
  {
    src: '/assets/services/legal.webp',
    alt: {
      en: 'Legal expert reports and document review',
      ar: 'تقارير الخبرة القانونية ومراجعة المستندات',
    },
  },
  {
    src: '/assets/services/reports.webp',
    alt: {
      en: 'Forensic accounting and financial investigation',
      ar: 'المحاسبة الجنائية والتحقيق المالي',
    },
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  return buildPageMetadata(lang, '/expert-reports', PAGE_SEO.expertReports);
}

export default async function ExpertReportsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isValidLoc = locale === 'en' || locale === 'ar';
  const lang = isValidLoc ? (locale as Locale) : 'en';
  const isArabic = lang === 'ar';

  const trustedContent = {
    en: {
      trustedTitle: 'Trusted by Legal & Corporate Clients',
      trustedDesc1:
        'We assist law firms, corporations, government entities, and private clients by providing credible financial analysis and expert reporting. Our objective approach ensures that every report delivers clear financial insight, transparency, and professional integrity.',
      trustedDesc2:
        'Whether you require an Expert Financial Report for litigation, a forensic accounting analysis, or an independent expert legal opinion, our team provides reliable reporting to support your case and decision-making process.',
      cta: 'For expert reports, forensic analysis, or legal opinions, contact our team today.',
    },
    ar: {
      trustedTitle: 'موثوق به من قبل العملاء القانونيين والتجاريين',
      trustedDesc1:
        'نساعد مكاتب المحاماة والشركات والجهات الحكومية والعملاء الأفراد من خلال تقديم تحليل مالي موثوق وتقارير خبرة. يضمن نهجنا الموضوعي أن يقدم كل تقرير رؤية مالية واضحة وشفافية ونزاهة مهنية.',
      trustedDesc2:
        'سواء كنت بحاجة إلى تقرير مالي خبير للتقاضي، أو تحليل محاسبي جنائي، أو رأي قانوني خبير مستقل، فإن فريقنا يقدم تقارير موثوقة لدعم قضيتك وقراراتك.',
      cta: 'للحصول على تقارير خبرة أو تحليل جنائي أو رأي قانوني، تواصل مع فريقنا اليوم.',
    },
  };

  const c = { ...expertReportsSeo[lang], ...trustedContent[lang] };
  const whatsapp = consultationUrl(c.consultationMessage);

  return (
    <>
      <ServicePageSeo locale={lang} path="/expert-reports" copy={PAGE_SEO.expertReports} faqs={c.faqs} />
    <main
      className={`min-h-screen bg-white text-[#160A0A] ${isArabic ? 'text-right' : 'text-left'}`}
      dir={isArabic ? 'rtl' : 'ltr'}
      lang={lang}
    >
      <ExpertReportsHero
        isArabic={isArabic}
        title={c.heroTitle}
        subtitle={c.heroDesc}
        plainSubtitle
        highlights={c.highlights}
        primaryLabel={c.primary}
        primaryHref={whatsapp}
        secondaryLabel={c.secondary}
        secondaryHref={`/${lang}/contact`}
      />

      <ExpertReportsServicesSection
        isArabic={isArabic}
        title={c.servicesTitle}
        paragraphs={c.servicesParagraphs}
        images={galleryImages.map(image => ({ src: image.src, alt: image.alt[lang] }))}
      />

      <ExpertReportsDeliverablesGrid
        isArabic={isArabic}
        title={c.deliverTitle}
        items={c.deliverList}
        description={c.deliverDescription}
      />

      <ExpertReportsTrustedSection
        isArabic={isArabic}
        title={c.trustedTitle}
        paragraph1={c.trustedDesc1}
        paragraph2={c.trustedDesc2}
      />

      <ExpertReportsWhySection
        isArabic={isArabic}
        title={c.whyTitle}
        items={c.whyList}
      />

      <ServiceInformationSection isArabic={isArabic} eyebrow={c.eyebrow} title={c.title} items={c.items} />
      <SeoDocumentsSection title={c.documentsTitle} intro={c.documentsIntro} items={c.documents} note={c.documentsNote} />
      <ServiceFaqSection isArabic={isArabic} items={c.faqs} headingQuestions />
      <ExpertReportsInlineCta text={c.cta} />
    </main>
    </>
  );
}

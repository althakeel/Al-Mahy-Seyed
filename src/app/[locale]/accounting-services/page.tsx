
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

  const content = {
    en: {
      heroTitle: 'Accounting Services',

      heroSubtitle:
        'Professional accounting, bookkeeping, VAT, corporate tax, payroll, and financial compliance services for businesses across the UAE.',

      mainTitle: 'Professional Accounting Solutions',

      mainDesc:
        'Our accounting professionals help businesses maintain accurate financial records, meet UAE tax and regulatory requirements, and make informed financial decisions. We provide reliable accounting, bookkeeping, payroll, VAT, corporate tax, and financial reporting services tailored to businesses of all sizes.',

      services: [
        {
          title: 'Bookkeeping Services',
          desc: 'Record daily transactions, reconcile accounts, and maintain organized financial records that support compliance and reporting.',
        },
        {
          title: 'Financial Accounting & Reporting',
          desc: 'Maintain accurate financial records, prepare financial statements, and deliver timely reports to support informed business decisions.',
        },
        {
          title: 'Financial Statement Preparation',
          desc: 'Prepare professionally structured balance sheets, income statements, cash flow statements, and other relevant financial reports.',
        },
        {
          title: 'VAT & Corporate Tax',
          desc: 'Assist with VAT and corporate tax return preparation, regulatory compliance, and practical tax planning for UAE businesses.',
        },
        {
          title: 'Payroll Management',
          desc: 'Process employee salaries while managing payroll records, applicable deductions, and compliance requirements.',
        },
        {
          title: 'Cost Control & Analysis',
          desc: 'Track business costs, analyze financial performance, and identify opportunities to improve profitability and operational efficiency.',
        },
        {
          title: 'Financial Advisory & Management Reporting',
          desc: 'Provide management reports, budgeting support, and financial insights that help business owners make informed strategic decisions.',
        },
        {
          title: 'Accounting System Setup',
          desc: 'Implement and configure accounting systems tailored to your business operations for efficient financial management.',
        },
      ],

      whyUs: [
        {
          title: 'UAE Financial Compliance Support',
          desc: 'Our accountants help businesses address UAE VAT, Corporate Tax, and financial reporting requirements while managing compliance risks.',
        },
        {
          title: 'End-to-End Business Support',
          desc: 'From bookkeeping and payroll to tax filing support and financial reporting, we provide comprehensive accounting solutions under one roof.',
        },
        {
          title: 'Accurate & Timely Reporting',
          desc: 'Receive organized financial records and timely reports that support informed business decisions and operational transparency.',
        },
        {
          title: 'Trusted Compliance Partner',
          desc: 'Helping businesses understand applicable UAE financial regulations and manage operational and tax risks.',
        },
      ],

      ctaText: 'Book a Consultation',

      chips: [
        'VAT',
        'Corporate Tax',
        'Bookkeeping',
        'Payroll',
        'Financial Reporting',
      ],
    },

    ar: {
      heroTitle: 'خدمات المحاسبة',

      heroSubtitle:
        'خدمات محاسبية متخصصة تشمل مسك الدفاتر وضريبة القيمة المضافة وضريبة الشركات وإدارة الرواتب والامتثال المالي للشركات في جميع أنحاء دولة الإمارات.',

      mainTitle: 'حلول محاسبية احترافية',

      mainDesc:
        'نقدم في الماحي للخدمات القانونية خدمات محاسبية متخصصة تساعد الشركات على تنظيم سجلاتها المالية وتلبية المتطلبات الضريبية والتنظيمية واتخاذ قرارات مالية مدروسة. وتشمل خدماتنا مسك الدفاتر وإعداد القوائم المالية وإدارة الرواتب والدعم الضريبي والتقارير المالية بما يتناسب مع طبيعة وحجم كل منشأة.',

      services: [
        {
          title: 'خدمات مسك الدفاتر',
          desc: 'تسجيل المعاملات المالية اليومية ومطابقة الحسابات وتنظيم السجلات والمستندات المالية لدعم إعداد التقارير والامتثال.',
        },
        {
          title: 'المحاسبة المالية وإعداد التقارير',
          desc: 'تنظيم السجلات المحاسبية وإعداد القوائم والتقارير المالية التي تساعد الإدارة على اتخاذ قرارات مدروسة.',
        },
        {
          title: 'إعداد القوائم المالية',
          desc: 'إعداد قوائم المركز المالي والدخل والتدفقات النقدية وغيرها من التقارير المالية ذات الصلة.',
        },
        {
          title: 'ضريبة القيمة المضافة وضريبة الشركات',
          desc: 'المساعدة في إعداد الإقرارات الضريبية والتخطيط الضريبي ودعم الالتزام بالمتطلبات التنظيمية المعمول بها في دولة الإمارات.',
        },
        {
          title: 'إدارة الرواتب',
          desc: 'إعداد كشوف الرواتب وتنظيم سجلات الموظفين والاستقطاعات المطبقة ودعم الالتزام بالمتطلبات ذات الصلة.',
        },
        {
          title: 'محاسبة التكاليف والتحليل المالي',
          desc: 'متابعة تكاليف الأعمال وتحليل الأداء المالي وتحديد فرص تحسين الربحية والكفاءة التشغيلية.',
        },
        {
          title: 'الاستشارات المالية والتقارير الإدارية',
          desc: 'إعداد التقارير الإدارية ودعم التخطيط المالي والميزانيات وتقديم التحليلات اللازمة لاتخاذ القرارات الاستراتيجية.',
        },
        {
          title: 'إعداد الأنظمة المحاسبية',
          desc: 'إعداد وتهيئة الأنظمة المحاسبية بما يتناسب مع طبيعة نشاط المنشأة واحتياجاتها التشغيلية والمالية.',
        },
      ],

      whyUs: [
        {
          title: 'دعم الامتثال المالي في الإمارات',
          desc: 'نساعد الشركات على تلبية متطلبات ضريبة القيمة المضافة وضريبة الشركات والتقارير المالية وإدارة مخاطر عدم الامتثال.',
        },
        {
          title: 'دعم متكامل للأعمال',
          desc: 'حلول محاسبية متكاملة تشمل مسك الدفاتر وإدارة الرواتب والدعم الضريبي وإعداد التقارير المالية.',
        },
        {
          title: 'تقارير مالية دقيقة وفي الوقت المناسب',
          desc: 'سجلات مالية منظمة وتقارير تدعم اتخاذ القرارات وتعزز الشفافية المالية والتشغيلية.',
        },
        {
          title: 'شريك موثوق للدعم المالي',
          desc: 'نساعد الشركات على فهم المتطلبات المالية والتنظيمية المطبقة وإدارة المخاطر التشغيلية والضريبية.',
        },
      ],

      ctaText: 'احجز استشارة',

      chips: [
        'ضريبة القيمة المضافة',
        'ضريبة الشركات',
        'مسك الدفاتر',
        'الرواتب',
        'التقارير المالية',
      ],
    },
  };

  const pageContent = content[lang];
  const additionalContent = accountingServicesContent[lang];

  const ctaDescription = isArabic
    ? 'سواء كنت تؤسس شركة ناشئة أو تدير منشأة قائمة، يمكن لفريقنا مساعدتك في مسك الدفاتر والامتثال الضريبي وإدارة الرواتب وإعداد التقارير المالية.'
    : 'Whether you are launching a startup or managing an established business, our accounting professionals are ready to help with bookkeeping, tax compliance, payroll, and financial reporting across the UAE.';

  return (
    <>
      <ServicePageSeo
        locale={lang}
        path="/accounting-services"
        copy={PAGE_SEO.accountingServices}
        faqs={additionalContent.faqs}
      />

      <main
        className={`min-h-screen bg-white text-[#160A0A] ${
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
          contactLabel={isArabic ? 'تواصل معنا' : 'Contact Us'}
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
          title={isArabic ? 'ماذا نقدم' : 'What we deliver'}
          services={pageContent.services}
        />

        <ServiceInformationSection
          isArabic={isArabic}
          eyebrow={additionalContent.eyebrow}
          title={additionalContent.title}
          items={additionalContent.items}
        />

        <AccountingWhyChooseSection
          isArabic={isArabic}
          title={
            isArabic
              ? 'لماذا تختار الماحي للخدمات المحاسبية؟'
              : 'Why Choose Almahy for Accounting Services?'
          }
          items={pageContent.whyUs}
        />

        <ServiceFaqSection
          isArabic={isArabic}
          items={additionalContent.faqs}
        />

        <AccountingCtaSection
          isArabic={isArabic}
          lang={lang}
          eyebrow={isArabic ? 'ابدأ الآن' : 'Get started'}
          title={isArabic ? 'تواصل معنا اليوم' : 'Get In Touch Today'}
          description={ctaDescription}
          ctaText={pageContent.ctaText}
          contactLabel={isArabic ? 'تواصل معنا' : 'Contact Us'}
        />
      </main>
    </>
  );
}

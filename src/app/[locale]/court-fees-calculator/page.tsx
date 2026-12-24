import type { Metadata } from 'next';
import Link from 'next/link';
import CourtFeesCalculator from '@/components/calculators/CourtFeesCalculator';
import JsonLd from '@/components/structured-data/JsonLd';
import { buildLocalePath, buildPageMetadata, getSiteUrl } from '@/lib/site-metadata';
import { Locale } from '@/lib/translations';
import { isValidLocale } from '@/lib/utils';

const PATH = '/court-fees-calculator';

const SEO = {
  en: {
    title: 'UAE Court Fee Calculator | Dubai, Abu Dhabi, Sharjah & Federal Courts',
    description:
      'Free UAE court fee calculator: pick the emirate, court, claim type and stage to see judicial fees and deposits under the latest official schedules for Dubai, Abu Dhabi, Sharjah, RAK and federal courts.',
  },
  ar: {
    title: 'حاسبة رسوم المحاكم في الإمارات | دبي وأبوظبي والشارقة والمحاكم الاتحادية',
    description:
      'حاسبة مجانية لرسوم المحاكم في الإمارات: اختر الإمارة والمحكمة ونوع الدعوى والمرحلة لتعرف الرسوم القضائية والتأمينات وفق آخر الجداول الرسمية في دبي وأبوظبي والشارقة ورأس الخيمة والمحاكم الاتحادية.',
  },
};

export async function generateMetadata({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  return buildPageMetadata(lang, PATH, SEO);
}

export default async function CourtFeesCalculatorPage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  const isAr = lang === 'ar';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: isAr ? 'حاسبة رسوم المحاكم في الإمارات' : 'UAE Court Fee Calculator',
    url: `${getSiteUrl()}${buildLocalePath(lang, PATH)}`,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    inLanguage: isAr ? 'ar' : 'en',
    description: SEO[lang].description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'AED' },
    provider: { '@type': 'LegalService', name: isAr ? 'الماحي للخدمات القانونية' : 'Almahy Legal Services', url: getSiteUrl() },
  };

  return (
    <main dir={isAr ? 'rtl' : 'ltr'} className="bg-[#F7F4EE]">
      <JsonLd id="court-fees-calculator-schema" data={schema} />
      <section className="bg-[#0E1A2B] pb-16 pt-36 text-white md:pb-20 md:pt-44">
        <div className="ed-container">
          <nav aria-label={isAr ? 'مسار التصفح' : 'Breadcrumb'} className="mb-6 text-xs text-white/50">
            <Link href={`/${lang}`} className="hover:text-[#E8D5A8]">{isAr ? 'الرئيسية' : 'Home'}</Link>
            <span className="mx-2">/</span>
            <span className="text-white/75">{isAr ? 'حاسبة رسوم المحاكم' : 'Court Fee Calculator'}</span>
          </nav>
          <p className="ed-eyebrow">{isAr ? 'أداة مجانية' : 'Free tool'}</p>
          <h1 className="mt-6 max-w-4xl text-[clamp(38px,5vw,68px)] font-medium leading-[1.04] [html[lang=ar]_&]:font-bold [html[lang=ar]_&]:leading-[1.35]">
            {isAr ? 'حاسبة رسوم المحاكم في الإمارات' : 'UAE Court Fee Calculator'}
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-8 text-white/70">
            {isAr
              ? 'اختر الإمارة ثم المحكمة ثم نوع الطلب ثم الدرجة القضائية، وأدخل قيمة المطالبة لتعرف الرسوم والتأمينات المستحقة وفق آخر جداول الرسوم الرسمية.'
              : 'Pick the emirate, then the court, the type of claim and the stage, and enter the claim value to see the fees and deposits due under the latest official fee schedules.'}
          </p>
        </div>
      </section>
      <section className="py-14 md:py-20">
        <div className="ed-container">
          <CourtFeesCalculator locale={lang} />
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from 'next';
import StaffFeeCalculator from '@/components/calculators/StaffFeeCalculator';
import { buildNoIndexMetadata } from '@/lib/site-metadata';
import { Locale } from '@/lib/translations';
import { isValidLocale } from '@/lib/utils';

export async function generateMetadata({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  return buildNoIndexMetadata(lang, '/dashboard/fee-calculator', lang === 'ar' ? 'حاسبة أتعاب المكتب | الماحي' : 'Office Fee Calculator | Almahy');
}

export default async function FeeCalculatorPage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  return <StaffFeeCalculator locale={lang} />;
}

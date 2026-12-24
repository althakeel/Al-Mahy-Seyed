import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceLandingPage from '@/components/service-landing/ServiceLandingPage';
import { SERVICE_LANDINGS, SERVICE_LANDING_SLUGS } from '@/lib/service-landing-content';
import { buildPageMetadata } from '@/lib/site-metadata';
import { Locale } from '@/lib/translations';
import { isValidLocale } from '@/lib/utils';

export const dynamicParams = false;

export function generateStaticParams() {
  return ['en', 'ar'].flatMap((locale) => SERVICE_LANDING_SLUGS.map((service) => ({ locale, service })));
}

type Params = Promise<{ locale: string; service: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, service } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  const entry = SERVICE_LANDINGS[service];
  if (!entry) return {};
  return buildPageMetadata(lang, `/${entry.slug}`, entry.seo);
}

export default async function Page({ params }: { params: Params }) {
  const { locale, service } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : 'en';
  const entry = SERVICE_LANDINGS[service];
  if (!entry) notFound();
  return <ServiceLandingPage locale={lang} service={entry} />;
}

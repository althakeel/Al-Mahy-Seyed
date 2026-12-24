import { ServiceBreadcrumbs } from '@/components/ServiceBreadcrumbs';
import type { Metadata } from "next";
import JsonLd from "@/components/structured-data/JsonLd";
import { buildPageMetadata } from "@/lib/site-metadata";
import { countryPassportContent, passportSources, type PassportCountry } from "@/lib/second-passport-seo-content";
import { SeoConsultationCta } from "@/components/ServiceSeoSupplement";
import { notFound } from "next/navigation";
import { buildFaqSchema } from "@/lib/structured-data-builders";
import { Locale } from "@/lib/translations";
import CountryDetailHero from "@/components/second-passport/CountryDetailHero";
import CountryOverviewSection from "@/components/second-passport/CountryOverviewSection";
import CountryInvestmentSection from "@/components/second-passport/CountryInvestmentSection";
import CountryProcessSection from "@/components/second-passport/CountryProcessSection";
import SecondPassportFaqSection from "@/components/second-passport/SecondPassportFaqSection";
import CountryDetailNewsSection from "@/components/second-passport/CountryDetailNewsSection";
import CountryDetailCta from "@/components/second-passport/CountryDetailCta";

const antiguaVisuals = {
  hero: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1400&h=900&fit=crop",
  ndf: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=900&h=600&fit=crop",
  uwi: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=900&h=600&fit=crop",
  realEstate: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=900&h=600&fit=crop",
  process: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop",
  lifestyle: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&fit=crop",
};

const stKittsVisuals = {
  hero: "https://images.unsplash.com/photo-1578922746465-3a80a228f223?w=1400&h=900&fit=crop",
  sisc: "https://images.unsplash.com/photo-1462899006636-339e08d1844e?w=900&h=600&fit=crop",
  publicBenefit: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&h=600&fit=crop",
  realEstate: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=900&h=600&fit=crop",
  process: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop",
  lifestyle: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200&h=800&fit=crop",
};

const saintLuciaVisuals = {
  hero: "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?w=1400&h=900&fit=crop",
  nef: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=900&h=600&fit=crop",
  realEstate: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=900&h=600&fit=crop",
  bonds: "https://images.unsplash.com/photo-1581553673739-c4906b5d0de8?w=900&h=600&fit=crop",
  process: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop",
  lifestyle: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&fit=crop",
};

const dominicaVisuals = {
  hero: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1400&h=900&fit=crop",
  edf: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=900&h=600&fit=crop",
  realEstate: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=900&h=600&fit=crop",
  family: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900&h=600&fit=crop",
  process: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop",
  lifestyle: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200&h=800&fit=crop",
};

const turkiyeVisuals = {
  hero: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1400&h=900&fit=crop",
  realEstate: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=900&h=600&fit=crop",
  capital: "https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=900&h=600&fit=crop",
  bonds: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&h=600&fit=crop",
  process: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop",
  lifestyle: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&h=800&fit=crop",
};

type AntiguaNewsItem = {
  title: string;
  url: string;
  image: string;
  source?: string;
};

async function fetchAntiguaNews(): Promise<AntiguaNewsItem[]> {
  const apiKey = process.env.NEWS_API_KEY;
  if (!apiKey) return [];

  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent('"Antigua and Barbuda citizenship by investment"')}&apiKey=${apiKey}&pageSize=6&sortBy=publishedAt&language=en`;

  try {
    const res = await fetch(url, { next: { revalidate: 21600 } });
    if (!res.ok) return [];

    const data = (await res.json()) as {
      articles?: Array<{
        title?: string;
        url?: string;
        urlToImage?: string;
        source?: { name?: string };
      }>;
    };

    return (data.articles ?? [])
      .filter((a) => a.title && a.url && a.urlToImage)
      .slice(0, 6)
      .map((a) => ({
        title: a.title as string,
        url: a.url as string,
        image: a.urlToImage as string,
        source: a.source?.name,
      }));
  } catch {
    return [];
  }
}

async function fetchStKittsNews(): Promise<AntiguaNewsItem[]> {
  const apiKey = process.env.NEWS_API_KEY;
  if (!apiKey) return [];

  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent('"St Kitts and Nevis citizenship by investment"')}&apiKey=${apiKey}&pageSize=6&sortBy=publishedAt&language=en`;

  try {
    const res = await fetch(url, { next: { revalidate: 21600 } });
    if (!res.ok) return [];

    const data = (await res.json()) as {
      articles?: Array<{
        title?: string;
        url?: string;
        urlToImage?: string;
        source?: { name?: string };
      }>;
    };

    return (data.articles ?? [])
      .filter((a) => a.title && a.url && a.urlToImage)
      .slice(0, 6)
      .map((a) => ({
        title: a.title as string,
        url: a.url as string,
        image: a.urlToImage as string,
        source: a.source?.name,
      }));
  } catch {
    return [];
  }
}

export function generateStaticParams() {
  return [
    { country: "antigua-barbuda" },
    { country: "st-kitts-nevis" },
    { country: "saint-lucia" },
    { country: "dominica" },
    { country: "turkiye" },
  ];
}

const visualsMap = {
  "antigua-barbuda": antiguaVisuals,
  "st-kitts-nevis": stKittsVisuals,
  "saint-lucia": saintLuciaVisuals,
  dominica: dominicaVisuals,
  turkiye: turkiyeVisuals,
} as const;

function getCountryKey(country: string): PassportCountry {
  if (!Object.prototype.hasOwnProperty.call(countryPassportContent, country)) notFound();
  return country as PassportCountry;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; country: string }>;
}): Promise<Metadata> {
  const { locale, country } = await params;
  const lang: Locale = locale === "ar" ? "ar" : "en";
  const countryKey = getCountryKey(country);
  const data = countryPassportContent[countryKey];
  return buildPageMetadata(lang, `/second-passport/${countryKey}`, {
    en: data.en.meta,
    ar: data.ar.meta,
  });
}

export default async function SecondPassportCountryPage({
  params,
}: {
  params: Promise<{ locale: string; country: string }>;
}) {
  const { locale, country } = await params;
  const lang: Locale = locale === "ar" ? "ar" : "en";
  const isArabic = lang === "ar";
  const countryKey = getCountryKey(country);
  const content = countryPassportContent[countryKey][lang];
  const visuals = visualsMap[countryKey];
  const news = countryKey === "antigua-barbuda"
    ? await fetchAntiguaNews()
    : countryKey === "st-kitts-nevis"
      ? await fetchStKittsNews()
      : [];
  const whatsappHelpUrl = `https://wa.me/971504096028?text=${encodeURIComponent(isArabic ? `مرحباً، أريد الاستفسار عن ${content.heroTitle}` : `Hello, I want help with ${content.heroTitle}`)}`;
  const primary = isArabic ? "تحدث مع خبير" : "Speak With an Expert";

  return (
    <>
      <ServiceBreadcrumbs locale={lang} path={`/second-passport/${countryKey}`} country={content.heroTitle} />
      <JsonLd id={`country-faq-schema-${countryKey}`} data={buildFaqSchema(content.faqs.map(item => ({ question: item.q, answer: item.a })))} />
      <div dir={isArabic ? "rtl" : "ltr"} className={`min-h-screen bg-white text-[#0E1A2B] ${isArabic ? "text-right" : "text-left"}`} lang={lang}>
        <CountryDetailHero
          isArabic={isArabic} lang={lang}
          backLabel={isArabic ? "← العودة إلى البرامج" : "← Back to programs"}
          eyebrow={content.eyebrow} heroTitle={content.heroTitle} heroLead={content.heroLead}
          timeline={content.timeline} ctaPrimary={primary}
          ctaSecondary={isArabic ? "احصل على عرض سعر" : "Get a Quote"}
          whatsappHelpUrl={whatsappHelpUrl} heroImage={visuals.hero}
        />
        <CountryOverviewSection
          isArabic={isArabic} overviewLabel={isArabic ? "نظرة عامة" : "Overview"}
          title={content.overviewTitle} heroBody={content.overviewBody} subtitle={content.highlight}
          benefitsLabel={isArabic ? "أهم المزايا" : "Key Benefits"} benefits={content.benefits}
        />
        <CountryInvestmentSection
          isArabic={isArabic} routesLabel={isArabic ? "المسارات" : "Routes"}
          eligibilityTitle={content.eligibilityTitle} eligibilityIntro={content.eligibilityIntro}
          investmentCards={content.cards} summaryLabel={content.summaryTitle} options={[]}
          tables={content.tables} notes={content.notes}
          sources={passportSources[countryKey].map(item => ({ url: item.url, label: item[lang] }))}
        />
        <CountryProcessSection
          isArabic={isArabic} processLabel={isArabic ? "الخطوات" : "Process"}
          processTitle={content.processTitle} processIntro={content.processIntro}
          processTime={content.processTime} processSteps={content.processSteps}
        />
        {countryKey !== "antigua-barbuda" && <SeoConsultationCta label={isArabic ? "ناقش متطلبات الجنسية الخاصة بك" : countryKey === "turkiye" ? "Discuss Your Turkish Citizenship Requirements" : "Discuss Your Citizenship Requirements"} href={whatsappHelpUrl} />}
        <SecondPassportFaqSection isArabic={isArabic} title={content.faqTitle} subtitle="" items={content.faqs} />
        <CountryDetailNewsSection isArabic={isArabic} title={isArabic ? "الأخبار والتحديثات" : "News & Updates"} items={news} />
        <CountryDetailCta
          isArabic={isArabic} title={content.finalTitle} description={content.finalText}
          disclaimer={content.disclaimer} ctaLabel={primary} whatsappUrl={whatsappHelpUrl}
        />
      </div>
    </>
  );
}

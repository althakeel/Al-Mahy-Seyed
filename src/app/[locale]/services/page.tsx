import type { Metadata } from "next";
import { Locale } from "@/lib/translations";
import { getServiceShowcaseItems } from "@/lib/services-showcase";
import ServiceShowcaseBlock from "@/components/ServiceShowcaseBlock";
import ServicesPageHero from "@/components/ServicesPageHero";
import OurClientsGrid from "../../../components/OurClientsGrid";
import { buildPageMetadata, PAGE_SEO } from "@/lib/site-metadata";
import { ServicePageSeo } from "@/lib/with-service-seo";
import { isValidLocale } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : "en";
  return buildPageMetadata(lang, "/services", PAGE_SEO.services);
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isValidLoc = locale === "en" || locale === "ar";
  const lang = isValidLoc ? (locale as Locale) : "en";
  const isArabic = lang === "ar";
  const services = getServiceShowcaseItems(lang);

  return (
    <>
      <ServicePageSeo locale={lang} path="/services" copy={PAGE_SEO.services} />
    <main
      className={`min-h-screen bg-white text-[#160A0A] ${isArabic ? "text-right" : "text-left"}`}
      dir={isArabic ? "rtl" : "ltr"}
      lang={lang}
    >
      <ServicesPageHero locale={lang} services={services} />

      <div id="services">
        {services.map((service, index) => (
          <ServiceShowcaseBlock
            key={service.slug}
            item={service}
            index={index}
            locale={lang}
            reversed={index % 2 === 1}
          />
        ))}
      </div>
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="mb-4 text-2xl font-semibold">{isArabic ? "اختيار الخدمة المناسبة" : "Choosing the right service"}</h2>
        <p className="leading-relaxed">{isArabic ? "استعرض صفحات الخدمات المتخصصة للتعرف على نطاق كل خدمة والمستندات المطلوبة ومراحل العمل والأسئلة الشائعة. إذا كان موضوعك يتطلب أكثر من تخصص مثل النزاعات التجارية والتحليل المالي، تواصل مع فريقنا لمناقشة نطاق الدعم المناسب وطلب عرض أتعاب يتناسب مع احتياجاتك." : "Explore our dedicated service pages to understand the scope of each service, documents to prepare, typical stages and frequently asked questions. If your matter involves several areas, such as a commercial dispute and financial analysis, contact our team to discuss the appropriate scope of support and request a tailored quotation."}</p>
        <a className="mt-5 inline-block underline" href="https://wa.me/971504096028">{isArabic ? "تواصل عبر واتساب" : "Contact us on WhatsApp"}</a>
      </section>

      <OurClientsGrid />
    </main>
    </>
  );
}
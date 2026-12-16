import type { Metadata } from "next";
import AdvisoryServicePage from "@/components/AdvisoryServicePage";
import { buildPageMetadata, PAGE_SEO } from "@/lib/site-metadata";
import { Locale } from "@/lib/translations";
import { isValidLocale } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : "en";
  return buildPageMetadata(lang, "/tax-services", PAGE_SEO.taxServices);
}

export default async function TaxServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : "en";

  const content = {
    en: {
      heroTitle: "Tax Services",
      heroSubtitle: "Comprehensive Tax Solutions for Your Business Success",
      mainTitle: "Professional Tax Solutions",
      mainDesc: "Almahy Legal Services provides tax support for businesses in the United Arab Emirates. Our tax experts provide integrated assistance in various tax disciplines, offering solutions and comprehensive strategies to solve complex tax-related issues.",
      services: [
        {
          title: "Tax Consultants",
          desc: "Expert tax consultation services to guide you through complex tax regulations and compliance requirements."
        },
        {
          title: "Tax Agent",
          desc: "Tax authority communication and representation support where appropriate authorization is in place."
        },
        {
          title: "Tax Audit Support",
          desc: "Comprehensive audit support for all types of tax audits to ensure compliance and prevent delays."
        },
        {
          title: "Tax Registration",
          desc: "Complete assistance with tax registration and de-registration processes with all relevant authorities."
        },
        {
          title: "VAT Returns Filing",
          desc: "Accurate and timely VAT return preparation and filing in accordance with tax laws and regulations."
        },
        {
          title: "VAT Refunds",
          desc: "Process VAT refund applications for businesses operating in free zones with proper documentation."
        },
        {
          title: "Reconciliation Requests",
          desc: "Submit reconciliation requests with strong documentation for review and resolution with tax authorities."
        },
        {
          title: "Excise Tax Services",
          desc: "Registration, compliance reporting, and management of excise tax liabilities with expert support."
        },
      ],
      whyChoose: [
        { title: "Tax Support", desc: "Tax support tailored to the applicable requirements and agreed scope." },
        { title: "Comprehensive Solutions", desc: "End-to-end tax services tailored to your specific business needs and requirements." },
        { title: "Technology Driven", desc: "Modern tax software and cloud-based solutions for efficient tax management." },
        { title: "Compliance Support", desc: "Support with regulatory requirements and tax audit preparation." }
      ],
      ctaText: "Schedule Consultation"
    },
    ar: {
      heroTitle: "الخدمات الضريبية",
      heroSubtitle: "حلول ضريبية شاملة لنجاح أعمالك",
      mainTitle: "حلول ضريبية احترافية",
      mainDesc: "تقدم الماحي للخدمات القانونية دعمًا ضريبيًا للشركات في دولة الإمارات العربية المتحدة. يقدم خبراؤنا الضريبيون المساعدة المتكاملة في مختلف التخصصات الضريبية، ونقدم حلولاً واستراتيجيات شاملة لحل القضايا المعقدة المتعلقة بالضرائب.",
      services: [
        { title: "مستشارو الضرائب", desc: "خدمات استشارات ضريبية متخصصة لإرشادك عبر اللوائح الضريبية المعقدة ومتطلبات الامتثال." },
        { title: "وكيل ضرائب", desc: "دعم التواصل والتمثيل أمام الجهات الضريبية عند توفر التفويض والاعتماد اللازمين." },
        { title: "دعم التدقيق الضريبي", desc: "دعم تدقيق شامل لجميع أنواع التدقيقات الضريبية لدعم الامتثال ومنع التأخير." },
        { title: "التسجيل الضريبي", desc: "مساعدة كاملة في عمليات التسجيل وإلغاء التسجيل الضريبي مع جميع الجهات ذات الصلة." },
        { title: "تقديم إقرارات ضريبة القيمة المضافة", desc: "إعداد وتقديم إقرار ضريبة القيمة المضافة بدقة وفي الوقت المناسب وفقًا لقوانين الضرائب واللوائح." },
        { title: "استرداد ضريبة القيمة المضافة", desc: "معالجة طلبات استرداد ضريبة القيمة المضافة للشركات العاملة في المناطق الحرة بالوثائق المناسبة." },
        { title: "طلبات التسوية", desc: "تقديم طلبات التسوية بوثائق قوية للمراجعة والحل مع السلطات الضريبية." },
        { title: "خدمات الضريبة الانتقائية", desc: "التسجيل وإعداد التقارير الامتثالية وإدارة التزامات الضريبة الانتقائية مع دعم الخبراء." },
      ],
      whyChoose: [
        { title: "دعم ضريبي", desc: "دعم ضريبي يتناسب مع المتطلبات المطبقة ونطاق العمل المتفق عليه." },
        { title: "حلول شاملة", desc: "خدمات ضريبية شاملة مصممة خصيصًا لاحتياجات ومتطلبات عملك المحددة." },
        { title: "مدعوم بالتكنولوجيا", desc: "برامج ضريبية حديثة وحلول قائمة على السحابة لإدارة ضريبية فعالة." },
        { title: "دعم الامتثال", desc: "دعم المتطلبات التنظيمية والاستعداد للتدقيق الضريبي." }
      ],
      ctaText: "حدد موعد استشارة"
    }
  };

  return (
    <AdvisoryServicePage
      lang={lang}
      slug="tax-services"
      content={content[lang]}
      quoteHref="https://wa.me/971504096028?text=Hello%2C%20I%20would%20like%20to%20get%20a%20quote%20for%20tax%20services"
      ctaDescription={lang === "ar"
        ? "تواصل معنا اليوم وشاهد كيف يمكن لخدمات الضرائب السلسة والموثوقة أن تدفع مرحلة النمو القادمة لديك."
        : "Get in touch today and see how smooth, reliable tax services can power your next stage of growth."}
    />
  );
}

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
  return buildPageMetadata(lang, "/professional-services", PAGE_SEO.professionalServices);
}

export default async function ProfessionalServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang: Locale = isValidLocale(locale) ? locale : "en";

  const content = {
    en: {
      heroTitle: "Professional Services",
      heroSubtitle: "Strategic Management & Business Consulting for Growth",
      mainTitle: "Professional Consulting Solutions",
      mainDesc: "At Almahy Legal Services, we offer management consulting to various entities to help organizations improve their performance, primarily by analyzing problems, developing plans and solutions to improve existing organizations, and preparing organizational structures, tasks, responsibilities, and corporate strategies.",
      services: [
        {
          title: "Management Consulting",
          desc: "Comprehensive management advisory services to enhance organizational performance and operational efficiency."
        },
        {
          title: "Business Strategy",
          desc: "Strategic planning and development services to achieve your business goals and long-term objectives."
        },
        {
          title: "Organizational Design",
          desc: "Design and implement effective organizational structures, roles, responsibilities, and reporting lines."
        },
        {
          title: "Process Improvement",
          desc: "Analyze and optimize business processes to increase efficiency, reduce costs, and improve quality."
        },
        {
          title: "Performance Analysis",
          desc: "Detailed performance evaluation and KPI tracking to measure and enhance business success."
        },
        {
          title: "Risk Management",
          desc: "Identify, assess, and mitigate business risks to protect your organization and ensure continuity."
        },
        {
          title: "Advisory Reports",
          desc: "Prepare comprehensive advisory reports and recommendations for companies and legal entities."
        },
        {
          title: "Corporate Governance",
          desc: "Implement best practices in corporate governance, compliance frameworks, and ethical standards."
        },
      ],
      whyChoose: [
        { title: "Expert Consultants", desc: "Experienced professionals with deep industry knowledge and proven track records across sectors." },
        { title: "Tailored Solutions", desc: "Customized strategies and solutions designed specifically for your unique business needs." },
        { title: "Results-Driven", desc: "Focus on measurable outcomes and tangible improvements to drive business growth." },
        { title: "Best Practices", desc: "Implementation of international standards and industry-leading methodologies for excellence." }
      ],
      ctaText: "Schedule Consultation"
    },
    ar: {
      heroTitle: "الخدمات المهنية",
      heroSubtitle: "الإدارة الاستراتيجية واستشارات الأعمال للنمو",
      mainTitle: "حلول استشارية احترافية",
      mainDesc: "في الماحي للخدمات القانونية، نقدم استشارات إدارية لمختلف الجهات لمساعدة المنظمات على تحسين أدائها، في المقام الأول من خلال تحليل المشاكل، وتطوير الخطط والحلول لتحسين المنظمات القائمة، وإعداد الهياكل التنظيمية والمهام والمسؤوليات والاستراتيجيات المؤسسية.",
      services: [
        { title: "استشارات إدارية", desc: "خدمات استشارية إدارية شاملة لتعزيز الأداء التنظيمي والكفاءة التشغيلية." },
        { title: "استراتيجية الأعمال", desc: "خدمات التخطيط والتطوير الاستراتيجي لتحقيق أهداف عملك طويلة الأجل." },
        { title: "التصميم التنظيمي", desc: "تصميم وتنفيذ الهياكل التنظيمية الفعالة والأدوار والمسؤوليات وخطوط التقرير." },
        { title: "تحسين العمليات", desc: "تحليل وتحسين العمليات التجارية لزيادة الكفاءة وخفض التكاليف وتحسين الجودة." },
        { title: "تحليل الأداء", desc: "تقييم أداء مفصل وتتبع مؤشرات الأداء الرئيسية لقياس وتعزيز نجاح الأعمال." },
        { title: "إدارة المخاطر", desc: "تحديد وتقييم وتخفيف مخاطر الأعمال لحماية مؤسستك وضمان الاستمرارية." },
        { title: "التقارير الاستشارية", desc: "إعداد تقارير استشارية شاملة وتوصيات للشركات والكيانات القانونية." },
        { title: "حوكمة الشركات", desc: "تنفيذ أفضل الممارسات في حوكمة الشركات وأطر الامتثال والمعايير الأخلاقية." },
      ],
      whyChoose: [
        { title: "مستشارون خبراء", desc: "محترفون ذوو خبرة مع معرفة صناعية عميقة وسجلات حافلة مثبتة عبر القطاعات." },
        { title: "حلول مخصصة", desc: "استراتيجيات وحلول مخصصة مصممة خصيصًا لاحتياجات عملك الفريدة." },
        { title: "موجه نحو النتائج", desc: "التركيز على النتائج القابلة للقياس والتحسينات الملموسة لدفع نمو الأعمال." },
        { title: "أفضل الممارسات", desc: "تنفيذ المعايير الدولية والمنهجيات الرائدة في الصناعة للتميز." }
      ],
      ctaText: "حدد موعد استشارة"
    }
  };

  return (
    <AdvisoryServicePage
      lang={lang}
      slug="professional-services"
      content={content[lang]}
      quoteHref="https://wa.me/971504096028?text=Hello%2C%20I%20would%20like%20to%20get%20a%20quote%20for%20professional%20services"
      ctaDescription={lang === "ar"
        ? "تواصل معنا اليوم وشاهد كيف يمكن لخدماتنا الاستشارية المهنية أن تدفع مرحلة النمو القادمة لديك."
        : "Get in touch today and see how our professional consulting services can power your next stage of growth."}
    />
  );
}

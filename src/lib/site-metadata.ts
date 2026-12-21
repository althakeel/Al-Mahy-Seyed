import type { Metadata } from 'next';
import { Locale } from '@/lib/translations';

const DEFAULT_SITE_URL = 'https://www.almahy.com';

export const getSiteUrl = () => {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || DEFAULT_SITE_URL;
  return configured.replace(/\/$/, '');
};

export type PageSeoCopy = {
  en: { title: string; description: string };
  ar: { title: string; description: string };
};

export const PAGE_SEO = {
   home: {
    en: {
      title: "Leading Legal Consultants Company since 1987 | Trusted Corporate & Law Services",
      description: "Get legal advice & corporate services as notary services, accounting, second passport programs, expert reports to individuals & businesses in Dubai, UAE. Consult best legal advisors today.",
    },
    ar: {
      title:
        'الماحي للخدمات القانونية | مستشار قانوني في دبي',
      description:
        'مكتب استشارات قانونية في دبي بخبرة تزيد عن 15 عامًا: قضايا، تأسيس شركات، كاتب عدل، محاسبة وتقارير خبرة. احجز استشارتك الآن.',
    },
  },

  about: {
    en: {
      title: "About Almahy Legal Services | Dubai Legal Consultants",
      description: "Meet Almahy’s legal consultants and corporate advisors in Dubai with professional 15+ years of legal expertise and services for individuals and businesses. Discover our approach for global network, and team serving UAE and international clients.",
    },
    ar: {
      title:
        'عن الماحي للخدمات القانونية | أكثر من 15 عامًا في دبي',
      description:
        'تعرف على فريق المستشارين القانونيين والمحامين والخبراء لدينا، لخدمة الأفراد والشركات في جميع أنحاء الإمارات.',
    },
  },

  services: {
    en: {
      title:
        'Legal, Corporate and Notary Services in Dubai | Almahy',
      description:
        'Litigation, arbitration, company formation, notary, VAT and accounting, expert reports and second passport advisory in Dubai and across the UAE.',
    },
    ar: {
      title:
        'الخدمات القانونية وخدمات الشركات والكاتب العدل في دبي | الماحي',
      description:
        'التقاضي والتحكيم وتأسيس الشركات والكاتب العدل والضريبة والمحاسبة وتقارير الخبرة واستشارات الجواز الثاني في دبي والإمارات.',
    },
  },

  legalServices: {
    en: {
      title: "Legal Consultancy Services | Litigation, Arbitration, Edisclosure Advisory Dubai",
      description: "Get expert commercial legal advisory and consultancy services in Dubai such as litigation, arbitration, real estate, labor, insurance, dispute resolution, debt collection and regulatory compliance across the UAE.",
    },
    ar: {
      title:
        'مستشارون قانونيون في دبي | التقاضي والتحكيم | الماحي',
      description:
        'القضايا المدنية والتجارية والعقارية والعمالية والأسرية والجزائية. التمثيل أمام المحاكم والتحكيم في دبي. احجز استشارتك.',
    },
  },
  corporateServices: {
    en: {
      title: "Corporate Compliance, Company Formation & Business Setup Services Dubai",
      description: "Get business setup support in Dubai, including company registration, commercial licence applications, business structuring and corporate compliance for UAE and international businesses.",
    },
    ar: {
      title: 'خدمات الشركات دبي | قانون الأعمال الإمارات',
      description:
        'خدمات قانونية للشركات في دبي — تأسيس شركات وعقود واندماج واستحواذ وحوكمة واستشارات تجارية للشركات في الإمارات.',
    },
  },
  accountingServices: {
    en: {
      title: "Accounting, Tax compliance Services  VAT & Bookkeeping  Dubai, UAE",
      description: "Get professional accounting and bookkeeping for SMEs in Dubai with VAT returns, bookkeeping, tax filing, compliance, advisory and financial reporting. Contact expert finance consultants today.",
    },
    ar: {
      title: 'خدمات محاسبة دبي | ضريبة القيمة المضافة الإمارات',
      description:
        'محاسبة واحتفاظ بالدفاتر في دبي — امتثال ضريبة القيمة المضافة وتقارير مالية ورواتب واستشارات ضريبية للشركات في الإمارات.',
    },
  },
  notaryServices: {
    en: {
      title: "Notary Public Services, Legal Document Attestation & Power of Attorney Dubai",
      description: "Get authentic legal document notarisation, attestation and legal documentation preparation services in Dubai, UAE, including power of attorney preparation. Contact Almahy today to get expert support.",
    },
    ar: {
      title: 'خدمات التوثيق دبي | تصديق المستندات الإمارات',
      description:
        'خدمات التوثيق في دبي — توثيق مستندات وتوكيلات وتصديقات معتمدة ومصادقة المستندات القانونية في الإمارات.',
    },
  },
  secondPassport: {
    en: {
      title: "Second Passport Programs | Citizenship by Investment in Dubai",
      description: "Get second passport and citizenship by investment guidance for Caribbean and Turkey CBI programs applications, eligibility, timelines, and expert advisory UAE residents in Dubai.",
    },
    ar: {
      title: 'برامج الجواز الثاني | جنسية عبر الاستثمار',
      description:
        'إرشاد الجواز الثاني والجنسية عبر الاستثمار — برامج الكاريبي وتركيا، الأهلية والمدة الزمنية واستشارات خبراء من دبي.',
    },
  },
  expertReports: {
    en: {
      title: "Financial & Legal Expert Reporting Analysis Services Dubai",
      description: "Get expert legal and financial reports as due diligence, valuation, forensic accounting, business valuations, financial analysis and litigation support services for commercial and legal disputes in Dubai, UAE.",
    },
    ar: {
      title: 'تقارير خبراء دبي | تحليل قانوني ومالي',
      description:
        'تقارير خبراء قانونية ومالية في دبي — العناية الواجبة والتقييم والتحليل الجنائي وآراء خبراء للنزاعات في الإمارات.',
    },
  },
   contact: {
    en: {
      title: "Contact Almahy Legal Services | Dubai Consultation",
      description: "Contact Almahy Legal Services in Dubai for business consultations and appointments. Visit at Al Saqr Business Tower, Sheikh Zayed Road, Dubai. Call on +971 4 264 8831 or WhatsApp +971 50 409 6028.",
    },
    ar: {
      title:
        'تواصل مع الماحي للخدمات القانونية | شارع الشيخ زايد، دبي',
      description:
        'اتصل على 97142648831+ أو واتساب 971504096028+. برج الصقر للأعمال، شارع الشيخ زايد، دبي. من الأحد إلى الخميس، 9 صباحًا إلى 7 مساءً.',
    },
  },
  blogs: {
    en: {
      title: "UAE Legal Blog & Business Insights | Almahy UAE Updates",
      description: "Read Almahy’s regulatory insights on UAE Corporate laws, commercial disputes, company formation, taxation, immigration and business compliance. Explore practical legal guides and articles.",
    },
    ar: {
      title: 'مدونة قانونية | أخبار وتحديثات الماحي الإمارات',
      description:
        'رؤى قانونية وتحديثات تنظيمية من الماحي — مقالات خبراء في قانون الشركات والضرائب والهجرة والامتثال التجاري في دبي.',
    },
  },
  pricingTable: {
    en: {
      title: 'Legal Services Packages | Almahy Dubai',
      description:
        'Transparent legal services packages and pricing from Almahy in Dubai — litigation, corporate, notary, accounting, and advisory fee structures.',
    },
    ar: {
      title: 'باقات الخدمات القانونية | الماحي دبي',
      description:
        'باقات وأسعار خدمات قانونية شفافة من الماحي في دبي — هيكل رسوم التقاضي والشركات والتوثيق والمحاسبة والاستشارات.',
    },
  },
  search: {
    en: {
      title: 'Search | Almahy Legal Services Dubai',
      description:
        'Search Almahy Legal Services for legal services, corporate solutions, blogs, and expert guidance in Dubai and the UAE.',
    },
    ar: {
      title: 'بحث | الماحي للخدمات القانونية دبي',
      description:
        'ابحث في خدمات الماحي القانونية ومقالاتنا وصفحاتنا في دبي والإمارات.',
    },
  },
  privacy: {
    en: {
      title: 'Privacy Policy | Almahy Legal Services',
      description:
        'Almahy Legal Services privacy policy — how we collect, use, and protect your personal data in compliance with UAE regulations.',
    },
    ar: {
      title: 'سياسة الخصوصية | الماحي للخدمات القانونية',
      description:
        'سياسة خصوصية الماحي للخدمات القانونية — كيف نجمع ونستخدم ونحمي بياناتك الشخصية وفقًا للوائح الإمارات.',
    },
  },
  terms: {
    en: {
      title: 'Terms of Service | Almahy Legal Services',
      description:
        'Terms of service for Almahy Legal Services website — usage conditions, disclaimers, and legal information for clients in the UAE.',
    },
    ar: {
      title: 'شروط الخدمة | الماحي للخدمات القانونية',
      description:
        'شروط استخدام موقع الماحي للخدمات القانونية — شروط الاستخدام وإخلاء المسؤولية والمعلومات القانونية للعملاء في الإمارات.',
    },
  },
  taxServices: {
    en: {
      title: 'Tax Services Dubai | UAE Tax Advisory',
      description:
        'Tax advisory services in Dubai — corporate tax, VAT, transfer pricing, and compliance support for businesses operating in the UAE.',
    },
    ar: {
      title: 'خدمات ضريبية دبي | استشارات ضريبة الإمارات',
      description:
        'خدمات استشارات ضريبية في دبي — ضريبة الشركات وضريبة القيمة المضافة وتسعير التحويل ودعم الامتثال للشركات في الإمارات.',
    },
  },
  professionalServices: {
    en: {
      title: 'Professional Services | Almahy Legal Dubai',
      description:
        'Professional advisory services from Almahy in Dubai — business consulting, compliance, and specialized legal support for UAE enterprises.',
    },
    ar: {
      title: 'خدمات مهنية | الماحي القانونية دبي',
      description:
        'خدمات استشارية مهنية من الماحي في دبي — استشارات أعمال وامتثال ودعم قانوني متخصص للمؤسسات في الإمارات.',
    },
  },
} as const satisfies Record<string, PageSeoCopy>;

export const buildLocalePath = (locale: Locale, path: string) => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') {
    return `/${locale}`;
  }
  return `/${locale}${normalized}`;
};

// Shared hreflang language mappings
// Used by page metadata and XML sitemap.

export const buildHreflangLanguages = (
  path: string,
  baseUrl = getSiteUrl(),
) => ({
  'en-AE': `${baseUrl}${buildLocalePath('en', path)}`,
  'ar-AE': `${baseUrl}${buildLocalePath('ar', path)}`,
  'x-default': `${baseUrl}${buildLocalePath('en', path)}`,
});

// Localized canonical and hreflang metadata

export const buildAlternates = (
  locale: Locale,
  path: string,
): NonNullable<Metadata['alternates']> => {
  const base = getSiteUrl();

  return {
    canonical: `${base}${buildLocalePath(locale, path)}`,
    languages: buildHreflangLanguages(path, base),
  };
};

export const buildPageMetadata = (
  locale: Locale,
  path: string,
  copy: PageSeoCopy,
  overrides?: Partial<Metadata>,
): Metadata => {
  const content = locale === 'ar' ? copy.ar : copy.en;

  return {
    title: content.title,
    description: content.description,
    alternates: buildAlternates(locale, path),
    openGraph: {
      title: content.title,
      description: content.description,
      url: `${getSiteUrl()}${buildLocalePath(locale, path)}`,
      siteName: locale === 'ar' ? 'الماحي للخدمات القانونية' : 'Almahy Legal Services',
      locale: locale === 'ar' ? 'ar_AE' : 'en_AE',
      alternateLocale: locale === 'ar' ? ['en_AE'] : ['ar_AE'],
      type: 'website',
    },
    ...overrides,
  };
};

export const buildNoIndexMetadata = (locale: Locale, path: string, title: string): Metadata => ({
  title,
  robots: { index: false, follow: false },
  alternates: buildAlternates(locale, path),
});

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
      title:
        'Almahy Legal Services | Legal Consultants in Dubai, UAE',
      description:
        "Dubai legal consultants with 15+ years' experience: litigation, company formation, notary, accounting and expert reports. Arabic and English.",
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
      title:
        'About Almahy Legal Services | 15+ Years in Dubai',
      description:
        'Meet our legal consultants, lawyers and advisors serving individuals and companies across the UAE.',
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
      title:
        'Legal Consultants Dubai | Litigation and Arbitration | Almahy',
      description:
        'Civil, commercial, real estate, labour, family and criminal matters. Court representation and arbitration in Dubai. Book a consultation.',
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
      title: 'Corporate Services Dubai | Business Law UAE',
      description:
        'Corporate legal services in Dubai — company formation, contracts, M&A, governance, and commercial advisory for UAE and international businesses.',
    },
    ar: {
      title: 'خدمات الشركات دبي | قانون الأعمال الإمارات',
      description:
        'خدمات قانونية للشركات في دبي — تأسيس شركات وعقود واندماج واستحواذ وحوكمة واستشارات تجارية للشركات في الإمارات.',
    },
  },
  accountingServices: {
    en: {
      title: 'Accounting Services Dubai | VAT & Bookkeeping UAE',
      description:
        'Professional accounting and bookkeeping in Dubai — VAT compliance, financial reporting, payroll, and tax advisory for UAE businesses.',
    },
    ar: {
      title: 'خدمات محاسبة دبي | ضريبة القيمة المضافة الإمارات',
      description:
        'محاسبة واحتفاظ بالدفاتر في دبي — امتثال ضريبة القيمة المضافة وتقارير مالية ورواتب واستشارات ضريبية للشركات في الإمارات.',
    },
  },
  notaryServices: {
    en: {
      title: 'Notary Public Services Dubai | Document Attestation',
      description:
        'Notary public services in Dubai — document notarization, power of attorney, certified attestations, and legal document authentication in the UAE.',
    },
    ar: {
      title: 'خدمات التوثيق دبي | تصديق المستندات الإمارات',
      description:
        'خدمات التوثيق في دبي — توثيق مستندات وتوكيلات وتصديقات معتمدة ومصادقة المستندات القانونية في الإمارات.',
    },
  },
  secondPassport: {
    en: {
      title: 'Second Passport Programs | Citizenship by Investment',
      description:
        'Second passport and citizenship by investment guidance — Caribbean and Turkey CBI programs, eligibility, timelines, and expert advisory from Dubai.',
    },
    ar: {
      title: 'برامج الجواز الثاني | جنسية عبر الاستثمار',
      description:
        'إرشاد الجواز الثاني والجنسية عبر الاستثمار — برامج الكاريبي وتركيا، الأهلية والمدة الزمنية واستشارات خبراء من دبي.',
    },
  },
  expertReports: {
    en: {
      title: 'Expert Reports Dubai | Legal & Financial Analysis',
      description:
        'Expert legal and financial reports in Dubai — due diligence, valuation, forensic analysis, and court-ready expert opinions for UAE disputes.',
    },
    ar: {
      title: 'تقارير خبراء دبي | تحليل قانوني ومالي',
      description:
        'تقارير خبراء قانونية ومالية في دبي — العناية الواجبة والتقييم والتحليل الجنائي وآراء خبراء للنزاعات في الإمارات.',
    },
  },
   contact: {
    en: {
      title:
        'Contact Almahy Legal Services | Sheikh Zayed Road, Dubai',
      description:
        'Call +971 4 264 8831 or WhatsApp +971 50 409 6028. Al Saqr Business Tower, Sheikh Zayed Road, Dubai. Sun to Thu, 9 AM to 7 PM.',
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
      title: 'Legal Blog & Insights | Almahy UAE Updates',
      description:
        'Legal insights and UAE regulatory updates from Almahy — expert articles on corporate law, tax, immigration, and business compliance in Dubai.',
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

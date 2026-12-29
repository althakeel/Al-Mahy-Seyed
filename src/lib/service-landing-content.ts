import type { PageSeoCopy } from '@/lib/site-metadata';
import type { FaqItem } from '@/lib/faq-data';
import type { Locale } from '@/lib/translations';

export type ServiceLandingCopy = {
  eyebrow: string;
  h1: string;
  intro: string[];
  whatWeHandleTitle: string;
  whatWeHandle: Array<{ title: string; text: string }>;
  processTitle: string;
  process: Array<{ title: string; text: string }>;
  documentsTitle: string;
  documents: string[];
  whyTitle: string;
  why: string[];
  faqTitle: string;
  faq: FaqItem[];
  ctaTitle: string;
  ctaText: string;
  whatsappMessage: string;
};

export type ServiceLanding = {
  slug: string;
  seo: PageSeoCopy;
  content: Record<Locale, ServiceLandingCopy>;
};

const sharedWhyEn = [
  'More than 25 years of legal practice in the UAE',
  'Licensed legal consultancy: Almahy for Legal Services FZE LLC, licence no. 4412441.01',
  'Bilingual team working in Arabic and English',
  'Clear updates on WhatsApp at every step',
  'Office on Sheikh Zayed Road, Dubai, serving all seven emirates',
];

const sharedWhyAr = [
  'خبرة قانونية تزيد على 25 عاماً في الإمارات',
  'مكتب استشارات قانونية مرخّص: الماحي للخدمات القانونية م.م.ح ذ.م.م، رخصة رقم 4412441.01',
  'فريق يعمل باللغتين العربية والإنجليزية',
  'متابعة واضحة عبر واتساب في كل مرحلة',
  'مكتبنا في شارع الشيخ زايد بدبي ونخدم جميع الإمارات السبع',
];

const ctaEn = {
  ctaTitle: 'Speak to a legal consultant today',
  ctaText: 'Send us the details of your matter on WhatsApp and a consultant will reply within one business day with the next steps and a quote.',
};

const ctaAr = {
  ctaTitle: 'تحدّث مع مستشار قانوني اليوم',
  ctaText: 'أرسل لنا تفاصيل موضوعك عبر واتساب، وسيرد عليك مستشار خلال يوم عمل واحد بالخطوات التالية وعرض السعر.',
};

export const SERVICE_LANDINGS: Record<string, ServiceLanding> = {
  'debt-collection-dubai': {
    slug: 'debt-collection-dubai',
    seo: {
      en: {
        title: 'Debt Collection & Bounced Cheque Recovery UAE | Almahy',
        description:
          'Recover unpaid invoices and bounced cheques in Dubai and the UAE: legal notices, payment orders, bounced cheque execution, travel bans and court collection. Legal consultation since 2000.',
      },
      ar: {
        title: 'تحصيل الديون والشيكات المرتجعة في دبي والإمارات | الماحي',
        description:
          'تحصيل الديون والفواتير غير المسددة والشيكات المرتجعة في دبي والإمارات: إنذارات قانونية، أوامر أداء، تنفيذ الشيكات، منع السفر والتحصيل القضائي.',
      },
    },
    content: {
      en: {
        eyebrow: 'Debt recovery in the UAE',
        h1: 'Debt Collection and Bounced Cheque Recovery in Dubai',
        intro: [
          'Unpaid invoices and bounced cheques hurt cash flow. Almahy Legal Services helps companies and individuals recover what they are owed, from a first legal notice through to court execution.',
          'Under UAE law a bounced cheque can be filed directly for execution, which often makes recovery faster than an ordinary lawsuit. We review your documents, choose the fastest route and follow the file until the money is collected.',
        ],
        whatWeHandleTitle: 'What we handle',
        whatWeHandle: [
          { title: 'Bounced cheque execution', text: 'Opening an execution file at court for returned cheques, including asset attachment, circulars and travel ban requests.' },
          { title: 'Payment orders', text: 'Applying for payment orders for debts proven by invoices, contracts or written acknowledgements.' },
          { title: 'Legal notices and demands', text: 'Drafting and serving formal legal notices, including notarized notices, to start the recovery process.' },
          { title: 'Amicable settlement', text: 'Negotiating payment plans and settlements before or during court action.' },
          { title: 'Debtor tracing and reports', text: 'Gathering and verifying debtor information and reporting on recovery prospects.' },
          { title: 'Precautionary attachment', text: 'Urgent applications to freeze the debtor\'s assets while the case is heard.' },
        ],
        processTitle: 'How it works',
        process: [
          { title: 'Free first review', text: 'Send us the cheque, invoice or contract on WhatsApp and we assess the claim.' },
          { title: 'Legal notice', text: 'We send a formal demand, which settles many debts without court.' },
          { title: 'Court filing', text: 'If unpaid, we file for execution or a payment order at the competent court.' },
          { title: 'Execution and collection', text: 'We follow attachments and enforcement until the amount is recovered.' },
        ],
        documentsTitle: 'Documents we usually need',
        documents: ['Copy of the bounced cheque and the bank return slip', 'Invoices, contract or statement of account', 'Trade licence (for companies) or Emirates ID', 'Any correspondence with the debtor'],
        whyTitle: 'Why clients choose Almahy',
        why: sharedWhyEn,
        faqTitle: 'Frequently asked questions',
        faq: [
          { question: 'How do I recover money from a bounced cheque in Dubai?', answer: 'A bounced cheque can be filed for execution at court with the cheque and the bank return slip. We open the file, request attachment of the debtor\'s assets and follow it until collection.' },
          { question: 'What documents do I need for a bounced cheque in the UAE?', answer: 'The original cheque, the bank return memo showing the reason for return, a copy of your ID or trade licence, and any contract or invoice behind the payment. Send us copies on WhatsApp and we will review them.' },
          { question: 'Can I recover a bounced cheque if I live outside the UAE?', answer: 'Yes. With a power of attorney issued abroad and attested, we can open and follow the execution file in the UAE on your behalf.' },
          { question: 'Is a bounced cheque still a criminal case in the UAE?', answer: 'Most bounced cheque cases are now handled as civil execution matters. Criminal action remains for specific cases such as fraud. We advise on the right route for your cheque.' },
          { question: 'Can you recover debts from companies in other emirates?', answer: 'Yes. We handle collection files across all seven emirates.' },
          { question: 'How long does debt collection take in Dubai?', answer: 'It depends on the route. A legal notice gives the debtor a short deadline, often 5 to 15 days. A payment order is usually decided within a few weeks, and a bounced cheque can go straight to execution. We tell you the fastest route for your file at the first review.' },
          { question: 'How are your fees calculated?', answer: 'Fees depend on the amount and the route. Contact us on WhatsApp for a quote for your file.' },
        ],
        ...ctaEn,
        whatsappMessage: 'Hello, I need help recovering a debt or a bounced cheque.',
      },
      ar: {
        eyebrow: 'تحصيل الديون في الإمارات',
        h1: 'تحصيل الديون والشيكات المرتجعة في دبي',
        intro: [
          'الفواتير غير المسددة والشيكات المرتجعة تؤثر على السيولة. يساعد مكتب الماحي للخدمات القانونية الشركات والأفراد على استرداد مستحقاتهم، من الإنذار القانوني الأول وحتى التنفيذ أمام المحكمة.',
          'وفق القانون الإماراتي يمكن تقديم الشيك المرتجع مباشرةً للتنفيذ، وهو ما يجعل التحصيل في الغالب أسرع من الدعوى العادية. نراجع مستنداتك، ونختار أسرع طريق، ونتابع الملف حتى تحصيل المبلغ.',
        ],
        whatWeHandleTitle: 'ما نتولاه',
        whatWeHandle: [
          { title: 'تنفيذ الشيكات المرتجعة', text: 'فتح ملف تنفيذ في المحكمة للشيكات المرتجعة، بما في ذلك الحجز على الأموال والتعميم وطلب منع السفر.' },
          { title: 'أوامر الأداء', text: 'تقديم طلبات أوامر الأداء للديون الثابتة بالفواتير أو العقود أو الإقرارات المكتوبة.' },
          { title: 'الإنذارات والمطالبات القانونية', text: 'صياغة وإرسال الإنذارات القانونية الرسمية، ومنها الإنذارات الموثقة لدى الكاتب العدل.' },
          { title: 'التسوية الودية', text: 'التفاوض على خطط السداد والتسويات قبل أو أثناء الإجراءات القضائية.' },
          { title: 'جمع معلومات المدينين', text: 'جمع معلومات المدين والتحقق منها وإعداد تقرير عن فرص التحصيل.' },
          { title: 'الحجز التحفظي', text: 'طلبات عاجلة لتجميد أموال المدين أثناء نظر القضية.' },
        ],
        processTitle: 'كيف نعمل',
        process: [
          { title: 'مراجعة أولية مجانية', text: 'أرسل لنا الشيك أو الفاتورة أو العقد عبر واتساب ونقيّم المطالبة.' },
          { title: 'الإنذار القانوني', text: 'نرسل مطالبة رسمية، وكثير من الديون تُسدَّد في هذه المرحلة دون محكمة.' },
          { title: 'القيد أمام المحكمة', text: 'إذا لم يتم السداد نقدّم طلب التنفيذ أو أمر الأداء أمام المحكمة المختصة.' },
          { title: 'التنفيذ والتحصيل', text: 'نتابع الحجوزات وإجراءات التنفيذ حتى استرداد المبلغ.' },
        ],
        documentsTitle: 'المستندات المطلوبة عادةً',
        documents: ['صورة الشيك المرتجع وإفادة البنك بالرفض', 'الفواتير أو العقد أو كشف الحساب', 'الرخصة التجارية للشركات أو الهوية الإماراتية للأفراد', 'أي مراسلات مع المدين'],
        whyTitle: 'لماذا يختار العملاء الماحي',
        why: sharedWhyAr,
        faqTitle: 'الأسئلة الشائعة',
        faq: [
          { question: 'كيف أسترد قيمة شيك مرتجع في دبي؟', answer: 'يمكن تقديم الشيك المرتجع للتنفيذ في المحكمة مع إفادة البنك بالرفض. نفتح الملف ونطلب الحجز على أموال المدين ونتابع حتى التحصيل.' },
          { question: 'ما المستندات المطلوبة للشيك المرتجع في الإمارات؟', answer: 'أصل الشيك، وإفادة البنك بسبب الرفض، وصورة الهوية أو الرخصة التجارية، وأي عقد أو فاتورة تثبت أصل المبلغ. أرسل لنا نسخاً عبر واتساب لمراجعتها.' },
          { question: 'هل يمكنني تحصيل شيك مرتجع وأنا خارج الإمارات؟', answer: 'نعم، بموجب وكالة صادرة من الخارج ومصدّقة، يمكننا فتح ملف التنفيذ في الإمارات ومتابعته نيابة عنك.' },
          { question: 'هل ما زال الشيك المرتجع قضية جزائية في الإمارات؟', answer: 'أغلب قضايا الشيكات المرتجعة أصبحت تُعالج كملفات تنفيذ مدنية، وتبقى الدعوى الجزائية في حالات محددة مثل الاحتيال. ننصحك بالطريق المناسب لشيكك.' },
          { question: 'هل تحصّلون ديوناً من شركات في إمارات أخرى؟', answer: 'نعم، نتولى ملفات التحصيل في جميع الإمارات السبع.' },
          { question: 'كم يستغرق تحصيل الديون في دبي؟', answer: 'يعتمد ذلك على طريق التحصيل. الإنذار القانوني يمنح المدين مهلة قصيرة عادةً من 5 إلى 15 يوماً، وأمر الأداء يصدر غالباً خلال أسابيع قليلة، والشيك المرتجع يمكن تقديمه للتنفيذ مباشرة. نحدد لك أسرع طريق لملفك من أول مراجعة.' },
          { question: 'كيف تُحسب أتعابكم؟', answer: 'تعتمد الأتعاب على قيمة المبلغ وطريق التحصيل. تواصل معنا عبر واتساب للحصول على عرض سعر لملفك.' },
        ],
        ...ctaAr,
        whatsappMessage: 'مرحباً، أحتاج مساعدة في تحصيل دين أو شيك مرتجع.',
      },
    },
  },

  'rental-disputes-dubai': {
    slug: 'rental-disputes-dubai',
    seo: {
      en: {
        title: 'Rental Dispute Legal Consultation Dubai | RDC Cases | Almahy',
        description:
          'Help for landlords and tenants in Dubai rental disputes: unpaid rent, eviction, deposits, rent increases and Rental Disputes Centre cases through to execution.',
      },
      ar: {
        title: 'قضايا الإيجار في دبي | مركز فض المنازعات الإيجارية | الماحي',
        description:
          'مساعدة الملاك والمستأجرين في نزاعات الإيجار بدبي: الإيجار المتأخر، الإخلاء، التأمين، زيادة الإيجار، وقضايا مركز فض المنازعات الإيجارية حتى التنفيذ.',
      },
    },
    content: {
      en: {
        eyebrow: 'Landlords and tenants',
        h1: 'Rental Dispute Services in Dubai',
        intro: [
          'Rental disputes in Dubai are heard by the Rental Disputes Centre (RDC). Almahy Legal Services prepares and follows rental cases for landlords and tenants, for residential and commercial properties, from the first notice to execution of the judgment.',
          'We explain your rights under the tenancy law, send the right notices on time and handle the case so you can focus on your property or business.',
        ],
        whatWeHandleTitle: 'What we handle',
        whatWeHandle: [
          { title: 'Unpaid rent', text: 'Claims for unpaid rent and bounced rent cheques, with execution against the tenant.' },
          { title: 'Eviction', text: 'Eviction cases, including the required notarized notices and timelines.' },
          { title: 'Security deposits', text: 'Recovering deposits and damage claims at the end of a lease.' },
          { title: 'Rent increases and renewals', text: 'Disputes over rent increases, renewal terms and Ejari registration.' },
          { title: 'Commercial leases', text: 'Shops, offices and warehouses, including fit-out and early termination disputes.' },
          { title: 'Execution of judgments', text: 'Following RDC judgments until payment or vacant possession.' },
        ],
        processTitle: 'How it works',
        process: [
          { title: 'Case review', text: 'Send us the tenancy contract and the issue on WhatsApp.' },
          { title: 'Notice', text: 'We draft and serve the legal or notarized notice the law requires.' },
          { title: 'RDC filing', text: 'We prepare the claim and documents and file at the Rental Disputes Centre.' },
          { title: 'Judgment and execution', text: 'We follow the hearings and enforce the decision.' },
        ],
        documentsTitle: 'Documents we usually need',
        documents: ['Tenancy contract and Ejari certificate', 'Rent cheques or payment records', 'Title deed or landlord authorization', 'Notices and messages exchanged'],
        whyTitle: 'Why clients choose Almahy',
        why: sharedWhyEn,
        faqTitle: 'Frequently asked questions',
        faq: [
          { question: 'Where are rental disputes heard in Dubai?', answer: 'At the Rental Disputes Centre (RDC). We prepare the claim, file it and follow the hearings and execution.' },
          { question: 'Can a landlord evict a tenant at any time?', answer: 'No. Eviction is only possible on the grounds and with the notice periods set by law. We check your case and send the correct notice.' },
          { question: 'Do you act for tenants as well as landlords?', answer: 'Yes, we act for both, for residential and commercial properties.' },
          { question: 'How much does a rental case cost?', answer: 'It depends on the claim. Message us on WhatsApp for a quote.' },
        ],
        ...ctaEn,
        whatsappMessage: 'Hello, I have a rental dispute in Dubai and need advice.',
      },
      ar: {
        eyebrow: 'للملاك والمستأجرين',
        h1: 'قضايا ونزاعات الإيجار في دبي',
        intro: [
          'تُنظر نزاعات الإيجار في دبي أمام مركز فض المنازعات الإيجارية. يتولى مكتب الماحي للخدمات القانونية إعداد ومتابعة قضايا الإيجار للملاك والمستأجرين، للعقارات السكنية والتجارية، من الإنذار الأول حتى تنفيذ الحكم.',
          'نشرح لك حقوقك وفق قانون الإيجارات، ونرسل الإنذارات الصحيحة في موعدها، ونتابع القضية لتتفرغ لعقارك أو عملك.',
        ],
        whatWeHandleTitle: 'ما نتولاه',
        whatWeHandle: [
          { title: 'الإيجار المتأخر', text: 'المطالبة بالإيجار غير المدفوع وشيكات الإيجار المرتجعة مع التنفيذ على المستأجر.' },
          { title: 'الإخلاء', text: 'دعاوى الإخلاء مع الإنذارات الموثقة والمدد التي يشترطها القانون.' },
          { title: 'مبلغ التأمين', text: 'استرداد التأمين والمطالبة بالأضرار عند انتهاء العقد.' },
          { title: 'زيادة الإيجار والتجديد', text: 'النزاعات حول زيادة الإيجار وشروط التجديد وتسجيل إيجاري.' },
          { title: 'العقود التجارية', text: 'المحلات والمكاتب والمستودعات، ومنها نزاعات التجهيز والإنهاء المبكر.' },
          { title: 'تنفيذ الأحكام', text: 'متابعة أحكام مركز فض المنازعات الإيجارية حتى السداد أو الإخلاء.' },
        ],
        processTitle: 'كيف نعمل',
        process: [
          { title: 'مراجعة الحالة', text: 'أرسل لنا عقد الإيجار والمشكلة عبر واتساب.' },
          { title: 'الإنذار', text: 'نصيغ ونرسل الإنذار القانوني أو الموثق الذي يشترطه القانون.' },
          { title: 'قيد الدعوى', text: 'نعدّ الدعوى والمستندات ونقيّدها في مركز فض المنازعات الإيجارية.' },
          { title: 'الحكم والتنفيذ', text: 'نتابع الجلسات وننفذ القرار.' },
        ],
        documentsTitle: 'المستندات المطلوبة عادةً',
        documents: ['عقد الإيجار وشهادة إيجاري', 'شيكات الإيجار أو إثباتات الدفع', 'سند الملكية أو تفويض المالك', 'الإنذارات والرسائل المتبادلة'],
        whyTitle: 'لماذا يختار العملاء الماحي',
        why: sharedWhyAr,
        faqTitle: 'الأسئلة الشائعة',
        faq: [
          { question: 'أين تُنظر نزاعات الإيجار في دبي؟', answer: 'أمام مركز فض المنازعات الإيجارية. نعدّ الدعوى ونقيّدها ونتابع الجلسات والتنفيذ.' },
          { question: 'هل يستطيع المالك إخلاء المستأجر في أي وقت؟', answer: 'لا، الإخلاء ممكن فقط للأسباب وبمدد الإنذار التي يحددها القانون. نراجع حالتك ونرسل الإنذار الصحيح.' },
          { question: 'هل تمثلون المستأجرين أيضاً؟', answer: 'نعم، نعمل مع الملاك والمستأجرين للعقارات السكنية والتجارية.' },
          { question: 'كم تكلفة قضية الإيجار؟', answer: 'تعتمد على قيمة المطالبة. راسلنا عبر واتساب للحصول على عرض سعر.' },
        ],
        ...ctaAr,
        whatsappMessage: 'مرحباً، لدي نزاع إيجار في دبي وأحتاج استشارة.',
      },
    },
  },

  'golden-visa-dubai': {
    slug: 'golden-visa-dubai',
    seo: {
      en: {
        title: 'UAE Golden Visa Requirements & Application in Dubai | Almahy',
        description:
          'Apply for the UAE Golden Visa with Almahy in Dubai: eligibility check for investors, entrepreneurs, professionals and families, documents and full application support.',
      },
      ar: {
        title: 'شروط الإقامة الذهبية في الإمارات وطريقة التقديم | الماحي دبي',
        description:
          'استخرج الإقامة الذهبية الإماراتية مع الماحي في دبي: تقييم الأهلية للمستثمرين ورواد الأعمال والمهنيين والعائلات، وتجهيز المستندات ومتابعة الطلب كاملاً.',
      },
    },
    content: {
      en: {
        eyebrow: 'Long-term residency',
        h1: 'UAE Golden Visa Requirements and Application Support in Dubai',
        intro: [
          'The UAE Golden Visa gives eligible investors, entrepreneurs, skilled professionals and their families long-term residency of up to 10 years, renewable, without a local sponsor.',
          'Almahy Legal Services checks which category fits you, prepares the documents and follows the application with the authorities until the visa is issued.',
        ],
        whatWeHandleTitle: 'What we handle',
        whatWeHandle: [
          { title: 'Eligibility check', text: 'We review your profile against the current Golden Visa categories and requirements.' },
          { title: 'Property investors', text: 'Applications based on real estate ownership in the UAE.' },
          { title: 'Business owners and investors', text: 'Applications based on company ownership or investment.' },
          { title: 'Skilled professionals', text: 'Applications for professionals who meet the salary and qualification criteria.' },
          { title: 'Family sponsorship', text: 'Adding spouse, children and eligible family members.' },
          { title: 'Company setup with visa', text: 'Forming a company in Dubai or a free zone as a route to residency.' },
        ],
        processTitle: 'How it works',
        process: [
          { title: 'Eligibility call', text: 'Tell us about your investment, business or profession on WhatsApp.' },
          { title: 'Document checklist', text: 'We send a list tailored to your category and review every document.' },
          { title: 'Application', text: 'We submit and follow the application with the relevant authority.' },
          { title: 'Visa and Emirates ID', text: 'We guide you through medical tests, biometrics and issuance.' },
        ],
        documentsTitle: 'Documents we usually need',
        documents: ['Passport copy and photo', 'Proof of investment, title deed, trade licence or employment contract', 'Educational certificates for professionals', 'Family documents for dependants'],
        whyTitle: 'Why clients choose Almahy',
        why: sharedWhyEn,
        faqTitle: 'Frequently asked questions',
        faq: [
          { question: 'Who is eligible for the UAE Golden Visa?', answer: 'Investors, property owners, entrepreneurs, skilled professionals, outstanding students and some other categories. Each has its own criteria, which change from time to time, so we check your case first.' },
          { question: 'How long is the Golden Visa valid?', answer: 'Usually 10 years for most categories, and it can be renewed.' },
          { question: 'Can I sponsor my family on a Golden Visa?', answer: 'Yes, Golden Visa holders can sponsor their spouse and children, and in many cases other family members.' },
          { question: 'How much does the service cost?', answer: 'It depends on your category. Contact us on WhatsApp for a quote.' },
        ],
        ...ctaEn,
        whatsappMessage: 'Hello, I would like to check my eligibility for the UAE Golden Visa.',
      },
      ar: {
        eyebrow: 'إقامة طويلة الأمد',
        h1: 'شروط الإقامة الذهبية في الإمارات وخدمات التقديم في دبي',
        intro: [
          'تمنح الإقامة الذهبية الإماراتية المستثمرين ورواد الأعمال والمهنيين المؤهلين وعائلاتهم إقامة طويلة تصل إلى 10 سنوات قابلة للتجديد، دون الحاجة إلى كفيل.',
          'يتحقق مكتب الماحي للخدمات القانونية من الفئة المناسبة لك، ويجهز المستندات، ويتابع الطلب مع الجهات المختصة حتى صدور الإقامة.',
        ],
        whatWeHandleTitle: 'ما نتولاه',
        whatWeHandle: [
          { title: 'تقييم الأهلية', text: 'نراجع ملفك وفق فئات ومتطلبات الإقامة الذهبية الحالية.' },
          { title: 'المستثمرون العقاريون', text: 'طلبات الإقامة على أساس تملك عقار في الإمارات.' },
          { title: 'أصحاب الأعمال والمستثمرون', text: 'طلبات الإقامة على أساس ملكية شركة أو استثمار.' },
          { title: 'المهنيون المتميزون', text: 'طلبات المهنيين الذين يستوفون شروط الراتب والمؤهل.' },
          { title: 'كفالة العائلة', text: 'إضافة الزوج أو الزوجة والأبناء وأفراد العائلة المؤهلين.' },
          { title: 'تأسيس شركة مع إقامة', text: 'تأسيس شركة في دبي أو في منطقة حرة كطريق للإقامة.' },
        ],
        processTitle: 'كيف نعمل',
        process: [
          { title: 'تقييم الأهلية', text: 'أخبرنا عن استثمارك أو عملك أو مهنتك عبر واتساب.' },
          { title: 'قائمة المستندات', text: 'نرسل قائمة مخصصة لفئتك ونراجع كل مستند.' },
          { title: 'تقديم الطلب', text: 'نقدم الطلب ونتابعه مع الجهة المختصة.' },
          { title: 'الإقامة والهوية', text: 'نرشدك في الفحص الطبي والبصمة وإصدار الإقامة.' },
        ],
        documentsTitle: 'المستندات المطلوبة عادةً',
        documents: ['صورة جواز السفر وصورة شخصية', 'إثبات الاستثمار أو سند الملكية أو الرخصة التجارية أو عقد العمل', 'الشهادات الدراسية للمهنيين', 'مستندات العائلة للمرافقين'],
        whyTitle: 'لماذا يختار العملاء الماحي',
        why: sharedWhyAr,
        faqTitle: 'الأسئلة الشائعة',
        faq: [
          { question: 'من يحق له الحصول على الإقامة الذهبية في الإمارات؟', answer: 'المستثمرون وملاك العقارات ورواد الأعمال والمهنيون المتميزون والطلاب المتفوقون وفئات أخرى. لكل فئة شروطها وقد تتغير، لذلك نراجع حالتك أولاً.' },
          { question: 'ما مدة الإقامة الذهبية؟', answer: 'عادةً 10 سنوات لأغلب الفئات، وهي قابلة للتجديد.' },
          { question: 'هل أستطيع كفالة عائلتي؟', answer: 'نعم، يستطيع حامل الإقامة الذهبية كفالة الزوج أو الزوجة والأبناء، وفي حالات كثيرة أفراداً آخرين من العائلة.' },
          { question: 'كم تكلفة الخدمة؟', answer: 'تعتمد على فئتك. تواصل معنا عبر واتساب للحصول على عرض سعر.' },
        ],
        ...ctaAr,
        whatsappMessage: 'مرحباً، أرغب في معرفة أهليتي للإقامة الذهبية.',
      },
    },
  },

  'trademark-registration-uae': {
    slug: 'trademark-registration-uae',
    seo: {
      en: {
        title: 'Trademark Registration UAE | Protect Your Brand | Almahy',
        description:
          'Register your trademark in the UAE with Almahy: availability search, filing with the Ministry of Economy, objections, renewals and brand protection.',
      },
      ar: {
        title: 'تسجيل العلامة التجارية في الإمارات | الماحي',
        description:
          'سجّل علامتك التجارية في الإمارات مع الماحي: البحث عن التوفر، التقديم لدى وزارة الاقتصاد، الاعتراضات، التجديد وحماية العلامة.',
      },
    },
    content: {
      en: {
        eyebrow: 'Brand protection',
        h1: 'Trademark Registration in the UAE',
        intro: [
          'Your name and logo are among your most valuable assets. Registering them with the UAE Ministry of Economy gives you the exclusive right to use them and to act against copies.',
          'Almahy Legal Services runs the full process: we check availability, choose the right classes, file the application, answer objections and track renewals.',
        ],
        whatWeHandleTitle: 'What we handle',
        whatWeHandle: [
          { title: 'Availability search', text: 'Checking the register for identical or similar marks before you file.' },
          { title: 'Class selection', text: 'Choosing the right classes of goods and services for your business.' },
          { title: 'Filing', text: 'Preparing and filing the application with the Ministry of Economy.' },
          { title: 'Objections and oppositions', text: 'Responding to examiner objections and third-party oppositions.' },
          { title: 'Renewals and changes', text: 'Renewing registrations and recording changes of owner or address.' },
          { title: 'Infringement action', text: 'Notices and legal action against people copying your brand.' },
        ],
        processTitle: 'How it works',
        process: [
          { title: 'Send your mark', text: 'Share the name or logo and what you sell on WhatsApp.' },
          { title: 'Search and advice', text: 'We search the register and advise on risk and classes.' },
          { title: 'Filing and examination', text: 'We file and follow the examination and publication.' },
          { title: 'Registration certificate', text: 'You receive the certificate, and we diarise the renewal.' },
        ],
        documentsTitle: 'Documents we usually need',
        documents: ['The mark (name and logo file)', 'Trade licence or passport of the owner', 'List of goods or services', 'Power of attorney (we prepare it)'],
        whyTitle: 'Why clients choose Almahy',
        why: sharedWhyEn,
        faqTitle: 'Frequently asked questions',
        faq: [
          { question: 'Where do I register a trademark in the UAE?', answer: 'With the UAE Ministry of Economy. One registration covers all seven emirates.' },
          { question: 'How long does a UAE trademark registration last?', answer: 'Ten years from the filing date, and it can be renewed for further ten-year periods.' },
          { question: 'Can I register a trademark as an individual?', answer: 'Yes, individuals and companies can both own trademarks.' },
          { question: 'How much does trademark registration cost?', answer: 'Government fees depend on the number of classes. Contact us on WhatsApp for a full quote.' },
        ],
        ...ctaEn,
        whatsappMessage: 'Hello, I would like to register a trademark in the UAE.',
      },
      ar: {
        eyebrow: 'حماية العلامة التجارية',
        h1: 'تسجيل العلامة التجارية في الإمارات',
        intro: [
          'اسمك وشعارك من أهم أصول عملك. تسجيلهما لدى وزارة الاقتصاد الإماراتية يمنحك الحق الحصري في استخدامهما واتخاذ الإجراءات ضد التقليد.',
          'يتولى مكتب الماحي للخدمات القانونية الإجراءات كاملة: نتحقق من التوفر، ونختار الفئات المناسبة، ونقدم الطلب، ونرد على الاعتراضات، ونتابع التجديد.',
        ],
        whatWeHandleTitle: 'ما نتولاه',
        whatWeHandle: [
          { title: 'البحث عن التوفر', text: 'البحث في السجل عن علامات مطابقة أو مشابهة قبل التقديم.' },
          { title: 'اختيار الفئات', text: 'اختيار فئات السلع والخدمات المناسبة لنشاطك.' },
          { title: 'التقديم', text: 'إعداد الطلب وتقديمه لدى وزارة الاقتصاد.' },
          { title: 'الاعتراضات والمعارضات', text: 'الرد على ملاحظات الفاحص واعتراضات الغير.' },
          { title: 'التجديد والتعديل', text: 'تجديد التسجيل وتسجيل تغيير المالك أو العنوان.' },
          { title: 'مكافحة التقليد', text: 'الإنذارات والإجراءات القانونية ضد من يقلد علامتك.' },
        ],
        processTitle: 'كيف نعمل',
        process: [
          { title: 'أرسل علامتك', text: 'شاركنا الاسم أو الشعار ونشاطك عبر واتساب.' },
          { title: 'البحث والاستشارة', text: 'نبحث في السجل وننصحك بالمخاطر والفئات.' },
          { title: 'التقديم والفحص', text: 'نقدم الطلب ونتابع الفحص والنشر.' },
          { title: 'شهادة التسجيل', text: 'تستلم الشهادة ونسجل موعد التجديد.' },
        ],
        documentsTitle: 'المستندات المطلوبة عادةً',
        documents: ['العلامة (الاسم وملف الشعار)', 'الرخصة التجارية أو جواز سفر المالك', 'قائمة السلع أو الخدمات', 'توكيل (نتولى إعداده)'],
        whyTitle: 'لماذا يختار العملاء الماحي',
        why: sharedWhyAr,
        faqTitle: 'الأسئلة الشائعة',
        faq: [
          { question: 'أين أسجل علامة تجارية في الإمارات؟', answer: 'لدى وزارة الاقتصاد الإماراتية، والتسجيل الواحد يغطي الإمارات السبع.' },
          { question: 'ما مدة حماية العلامة التجارية في الإمارات؟', answer: 'عشر سنوات من تاريخ التقديم، وتُجدَّد لمدد مماثلة.' },
          { question: 'هل يمكن للأفراد تسجيل علامة تجارية؟', answer: 'نعم، يمكن للأفراد والشركات تملك العلامات التجارية.' },
          { question: 'كم تكلفة تسجيل العلامة التجارية؟', answer: 'تعتمد الرسوم الحكومية على عدد الفئات. تواصل معنا عبر واتساب للحصول على عرض سعر كامل.' },
        ],
        ...ctaAr,
        whatsappMessage: 'مرحباً، أرغب في تسجيل علامة تجارية في الإمارات.',
      },
    },
  },

  'legal-notice-dubai': {
    slug: 'legal-notice-dubai',
    seo: {
      en: {
        title: 'Legal Notice Dubai | Notarized Legal Notices | Almahy',
        description:
          'Draft and serve legal notices in Dubai and the UAE, including notarized notices for payment demands, breach of contract, rent and employment matters.',
      },
      ar: {
        title: 'إنذار قانوني في دبي | إنذار عدلي موثق | الماحي',
        description:
          'صياغة وإرسال الإنذارات القانونية في دبي والإمارات، ومنها الإنذار العدلي الموثق للمطالبة بالمستحقات والإخلال بالعقد والإيجار والعمل.',
      },
    },
    content: {
      en: {
        eyebrow: 'Formal demands',
        h1: 'Legal Notices in Dubai and the UAE',
        intro: [
          'A well-drafted legal notice is often the fastest way to get paid, stop a breach or start a case on solid ground. Some claims, such as many rental and contract matters, require a formal notice before you can go to court.',
          'Almahy Legal Services drafts the notice, has it notarized where needed and serves it, so your position is clear and documented.',
        ],
        whatWeHandleTitle: 'What we handle',
        whatWeHandle: [
          { title: 'Payment demands', text: 'Notices for unpaid invoices, loans and bounced cheques.' },
          { title: 'Breach of contract', text: 'Notices requiring the other party to perform or face legal action.' },
          { title: 'Rental notices', text: 'Notarized notices for eviction, non-renewal and rent increases.' },
          { title: 'Employment notices', text: 'Notices between employers and employees on dues and termination.' },
          { title: 'Notarized service', text: 'Authentication with the notary public in Dubai and other emirates.' },
          { title: 'Replies to notices', text: 'Reviewing and answering a notice you have received.' },
        ],
        processTitle: 'How it works',
        process: [
          { title: 'Tell us the issue', text: 'Send the contract and the facts on WhatsApp.' },
          { title: 'Drafting', text: 'We draft the notice in Arabic, or bilingual, in line with UAE law.' },
          { title: 'Notarization', text: 'Where required, we notarize it with the notary public.' },
          { title: 'Service and follow-up', text: 'We serve the notice and advise on the next step.' },
        ],
        documentsTitle: 'Documents we usually need',
        documents: ['Contract or agreement', 'Invoices, cheques or proof of the claim', 'Contact details of the other party', 'Emirates ID or trade licence'],
        whyTitle: 'Why clients choose Almahy',
        why: sharedWhyEn,
        faqTitle: 'Frequently asked questions',
        faq: [
          { question: 'Do I need a legal notice before going to court in the UAE?', answer: 'For many claims, including rental and some contract cases, a formal notice is required or strongly recommended. We check what applies to you.' },
          { question: 'What is a notarized legal notice?', answer: 'A notice authenticated by the notary public, which gives official proof of its content and delivery.' },
          { question: 'In which language is the notice written?', answer: 'Notices for UAE authorities are prepared in Arabic. We can add an English version for the other party.' },
          { question: 'How quickly can you send a notice?', answer: 'Usually within a few working days once we have the documents.' },
          { question: 'What happens if the other party ignores the legal notice?', answer: 'Once the notice period passes, the notice stands as documented proof that you demanded your rights. We then advise on the next step, such as a payment order, a court case or a rental dispute claim.' },
          { question: 'Can I send a legal notice in Dubai if I live outside the UAE?', answer: 'Yes. Send us the contract and the facts on WhatsApp or email from anywhere. We draft and serve the notice in the UAE, and if a power of attorney is needed we explain how to sign it abroad.' },
        ],
        ...ctaEn,
        whatsappMessage: 'Hello, I need to send a legal notice.',
      },
      ar: {
        eyebrow: 'المطالبات الرسمية',
        h1: 'الإنذارات القانونية في دبي والإمارات',
        intro: [
          'الإنذار القانوني المحكم هو في الغالب أسرع طريق لتحصيل المستحقات أو إيقاف الإخلال أو بدء القضية على أساس قوي. وبعض المطالبات، مثل كثير من قضايا الإيجار والعقود، تتطلب إنذاراً رسمياً قبل اللجوء إلى المحكمة.',
          'يصيغ مكتب الماحي للخدمات القانونية الإنذار، ويوثقه لدى الكاتب العدل عند الحاجة، ويتولى إرساله، لتكون مطالبتك واضحة وموثقة.',
        ],
        whatWeHandleTitle: 'ما نتولاه',
        whatWeHandle: [
          { title: 'المطالبة بالمستحقات', text: 'إنذارات الفواتير غير المسددة والقروض والشيكات المرتجعة.' },
          { title: 'الإخلال بالعقد', text: 'إنذار الطرف الآخر بالتنفيذ وإلا اتخاذ الإجراءات القانونية.' },
          { title: 'إنذارات الإيجار', text: 'إنذارات موثقة للإخلاء وعدم التجديد وزيادة الإيجار.' },
          { title: 'إنذارات العمل', text: 'إنذارات بين صاحب العمل والموظف بشأن المستحقات وإنهاء الخدمة.' },
          { title: 'التوثيق والإعلان', text: 'التوثيق لدى الكاتب العدل في دبي وباقي الإمارات.' },
          { title: 'الرد على الإنذارات', text: 'مراجعة الإنذار الذي وصلك والرد عليه.' },
        ],
        processTitle: 'كيف نعمل',
        process: [
          { title: 'أخبرنا بالمشكلة', text: 'أرسل العقد والوقائع عبر واتساب.' },
          { title: 'الصياغة', text: 'نصيغ الإنذار بالعربية، أو بلغتين، وفق القانون الإماراتي.' },
          { title: 'التوثيق', text: 'نوثقه لدى الكاتب العدل عند الحاجة.' },
          { title: 'الإعلان والمتابعة', text: 'نرسل الإنذار وننصحك بالخطوة التالية.' },
        ],
        documentsTitle: 'المستندات المطلوبة عادةً',
        documents: ['العقد أو الاتفاقية', 'الفواتير أو الشيكات أو إثبات المطالبة', 'بيانات التواصل مع الطرف الآخر', 'الهوية الإماراتية أو الرخصة التجارية'],
        whyTitle: 'لماذا يختار العملاء الماحي',
        why: sharedWhyAr,
        faqTitle: 'الأسئلة الشائعة',
        faq: [
          { question: 'هل أحتاج إنذاراً قانونياً قبل رفع دعوى في الإمارات؟', answer: 'في كثير من المطالبات، ومنها قضايا الإيجار وبعض قضايا العقود، يكون الإنذار الرسمي مطلوباً أو موصى به بشدة. نراجع ما ينطبق على حالتك.' },
          { question: 'ما هو الإنذار العدلي الموثق؟', answer: 'إنذار يوثقه الكاتب العدل، فيكون دليلاً رسمياً على مضمونه وتسليمه.' },
          { question: 'بأي لغة يُكتب الإنذار؟', answer: 'الإنذارات الموجهة للجهات الإماراتية تُعدّ بالعربية، ويمكننا إضافة نسخة إنجليزية للطرف الآخر.' },
          { question: 'ما سرعة إرسال الإنذار؟', answer: 'عادةً خلال أيام عمل قليلة من استلام المستندات.' },
          { question: 'ماذا يحدث إذا تجاهل الطرف الآخر الإنذار القانوني؟', answer: 'بعد انقضاء مهلة الإنذار يبقى الإنذار دليلاً موثقاً على مطالبتك بحقك، ثم ننصحك بالخطوة التالية مثل أمر الأداء أو رفع الدعوى أو تقديم شكوى إيجارية.' },
          { question: 'هل يمكنني إرسال إنذار قانوني في دبي وأنا خارج الإمارات؟', answer: 'نعم. أرسل لنا العقد والوقائع عبر واتساب أو البريد الإلكتروني من أي دولة، ونتولى صياغة الإنذار وإعلانه داخل الإمارات، وإذا لزم توكيل نشرح لك طريقة توقيعه من الخارج.' },
        ],
        ...ctaAr,
        whatsappMessage: 'مرحباً، أحتاج إلى إرسال إنذار قانوني.',
      },
    },
  },
};

export const SERVICE_LANDING_SLUGS = Object.keys(SERVICE_LANDINGS);

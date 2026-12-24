import type { Locale } from '@/lib/translations';

/**
 * Industry ("who we serve") pages.
 * Each industry gets a dashboard-style page that shows a business owner,
 * at a glance, the legal and corporate services Almahy offers their sector.
 * No prices are published: quotes are given privately via WhatsApp or contact.
 */

export type IndustryDesk = {
  icon: IndustryIcon;
  title: string;
  items: string[];
  href: string;
};

export type IndustryCopy = {
  name: string;
  shortName: string;
  audience: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroIntro: string;
  cardSummary: string;
  dashboardTitle: string;
  dashboardIntro: string;
  desks: IndustryDesk[];
  risksTitle: string;
  risks: Array<{ title: string; text: string }>;
  faqs: Array<{ question: string; answer: string }>;
  whatsappText: string;
};

export type IndustryIcon =
  | 'licence'
  | 'contract'
  | 'people'
  | 'shield'
  | 'scale'
  | 'coins'
  | 'building'
  | 'stamp'
  | 'chart';

export type Industry = {
  slug: string;
  icon: IndustryIcon;
  image: string;
  fallbackImage: string;
  logoKeys: string[];
  en: IndustryCopy;
  ar: IndustryCopy;
};

const FALLBACK_HERO = '/assets/banner/services-hero-bg.jpg';

export const INDUSTRIES: Industry[] = [
  // ---------------------------------------------------------------- CLINICS
  {
    slug: 'clinics-healthcare',
    icon: 'shield',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['rosmetic', 'dermaCare', 'blueTree', 'oneClinic', 'bpGamma', 'medisure', 'novoNordisk', 'stada'],
    en: {
      name: 'Clinics & Healthcare',
      shortName: 'Clinics',
      audience: 'For clinic owners, medical centres, dental and aesthetic practices',
      seoTitle: 'Legal Services for Clinics & Medical Centres in Dubai | Almahy',
      seoDescription:
        'Legal and corporate support for clinic owners in Dubai and the UAE: clinic setup and licensing, doctor contracts, patient consent, medical liability, debt collection and compliance. Quote via WhatsApp.',
      heroTitle: 'Your clinic’s legal desk, in one place',
      heroIntro:
        'You run the clinic, we protect it. From company setup and DHA or MOHAP licensing to doctor contracts, patient consent forms, insurance claims and medical liability, Almahy gives clinic owners one trusted team for every legal and corporate need.',
      cardSummary: 'Setup, licensing, doctor contracts, patient consent, liability and collections.',
      dashboardTitle: 'Clinic owner dashboard',
      dashboardIntro: 'Everything a clinic needs from a legal consultant, organised the way you run your practice.',
      desks: [
        {
          icon: 'licence',
          title: 'Setup & licensing',
          items: [
            'Clinic company formation (mainland or free zone)',
            'Health authority facility licensing support',
            'Trade licence renewals and activity changes',
            'Partner and shareholder agreements',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'people',
          title: 'Doctors & staff',
          items: [
            'Doctor and specialist employment contracts',
            'Revenue-share and visiting consultant agreements',
            'Non-compete and patient non-solicitation clauses',
            'Labour disputes and MOHRE matters',
          ],
          href: '/legal-services',
        },
        {
          icon: 'shield',
          title: 'Patients & liability',
          items: [
            'Patient consent and treatment forms review',
            'Medical liability risk review',
            'Handling patient complaints and claims',
            'Data privacy for patient records',
          ],
          href: '/legal-services',
        },
        {
          icon: 'contract',
          title: 'Commercial contracts',
          items: [
            'Insurance company and TPA agreements',
            'Supplier, equipment and lease contracts',
            'Clinic premises lease review',
            'Marketing and influencer agreements',
          ],
          href: '/legal-services',
        },
        {
          icon: 'coins',
          title: 'Collections & finance',
          items: [
            'Unpaid patient and insurance claims recovery',
            'Bounced cheque follow-up',
            'Bookkeeping and accounting support',
            'Corporate tax and VAT registration',
          ],
          href: '/accounting-services',
        },
        {
          icon: 'stamp',
          title: 'Notary & documents',
          items: [
            'Power of attorney for clinic managers',
            'Attestation of medical certificates and degrees',
            'Legal translation of documents',
            'Expert reports for disputes',
          ],
          href: '/notary-public-services',
        },
      ],
      risksTitle: 'Where clinics usually get exposed',
      risks: [
        { title: 'Weak doctor contracts', text: 'Unclear revenue-share, notice or non-compete terms cause costly exits when a doctor leaves with patients.' },
        { title: 'Consent forms copied from templates', text: 'Generic consent forms often do not protect the clinic when a patient complains about a treatment result.' },
        { title: 'Rejected insurance claims', text: 'Claims rejected under the provider agreement go unrecovered without a clear process and a firm follow-up.' },
        { title: 'Licensing changes', text: 'Adding a specialty, partner or branch without updating licences and the company structure creates compliance risk.' },
      ],
      faqs: [
        { question: 'Can you help me open a new clinic in Dubai?', answer: 'Yes. We handle the company setup, shareholder agreements and trade licence, and support you through the health authority facility licensing steps, so you can focus on the medical side.' },
        { question: 'Do you review doctor and staff contracts?', answer: 'Yes. We draft and review employment, revenue-share and visiting consultant contracts so they comply with UAE labour law and protect the clinic’s patients and goodwill.' },
        { question: 'Can you recover unpaid insurance and patient bills?', answer: 'Yes. Debt collection is part of our licensed activities. We follow up unpaid claims and bounced cheques and escalate when needed.' },
        { question: 'How much does it cost?', answer: 'Every clinic is different, so we do not publish prices. Send us a WhatsApp message and we will give you a clear quote, including monthly retainer options.' },
      ],
      whatsappText: 'Hello Almahy, I own a clinic and would like legal support.',
    },
    ar: {
      name: 'العيادات والقطاع الصحي',
      shortName: 'العيادات',
      audience: 'لأصحاب العيادات والمراكز الطبية وعيادات الأسنان والتجميل',
      seoTitle: 'خدمات قانونية للعيادات والمراكز الطبية في دبي | الماحي',
      seoDescription:
        'دعم قانوني ومؤسسي لأصحاب العيادات في دبي والإمارات: تأسيس وترخيص العيادة، عقود الأطباء، نماذج موافقة المرضى، المسؤولية الطبية، تحصيل الديون والامتثال. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'مكتبك القانوني للعيادة في مكان واحد',
      heroIntro:
        'أنت تدير العيادة ونحن نحميها. من تأسيس الشركة وترخيص هيئة الصحة أو وزارة الصحة، إلى عقود الأطباء ونماذج موافقة المرضى ومطالبات التأمين والمسؤولية الطبية، يقدم الماحي لأصحاب العيادات فريقًا واحدًا موثوقًا لكل احتياجاتهم القانونية والمؤسسية.',
      cardSummary: 'التأسيس والترخيص، عقود الأطباء، موافقات المرضى، المسؤولية الطبية والتحصيل.',
      dashboardTitle: 'لوحة صاحب العيادة',
      dashboardIntro: 'كل ما تحتاجه العيادة من المستشار القانوني، مرتب بالطريقة التي تدير بها عيادتك.',
      desks: [
        {
          icon: 'licence',
          title: 'التأسيس والترخيص',
          items: [
            'تأسيس شركة العيادة في البر الرئيسي أو المنطقة الحرة',
            'دعم إجراءات ترخيص المنشأة الصحية',
            'تجديد الرخصة التجارية وتعديل الأنشطة',
            'اتفاقيات الشركاء والمساهمين',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'people',
          title: 'الأطباء والموظفون',
          items: [
            'عقود عمل الأطباء والاستشاريين',
            'اتفاقيات تقاسم الإيرادات والأطباء الزائرين',
            'بنود عدم المنافسة وعدم استقطاب المرضى',
            'نزاعات العمل وإجراءات وزارة الموارد البشرية',
          ],
          href: '/legal-services',
        },
        {
          icon: 'shield',
          title: 'المرضى والمسؤولية',
          items: [
            'مراجعة نماذج الموافقة والعلاج',
            'تقييم مخاطر المسؤولية الطبية',
            'التعامل مع شكاوى ومطالبات المرضى',
            'حماية بيانات وسجلات المرضى',
          ],
          href: '/legal-services',
        },
        {
          icon: 'contract',
          title: 'العقود التجارية',
          items: [
            'اتفاقيات شركات التأمين وشركات إدارة المطالبات',
            'عقود الموردين والأجهزة والإيجار',
            'مراجعة عقد إيجار مقر العيادة',
            'اتفاقيات التسويق والمؤثرين',
          ],
          href: '/legal-services',
        },
        {
          icon: 'coins',
          title: 'التحصيل والمالية',
          items: [
            'تحصيل مستحقات المرضى وشركات التأمين',
            'متابعة الشيكات المرتجعة',
            'دعم المحاسبة ومسك الدفاتر',
            'التسجيل في ضريبة الشركات والقيمة المضافة',
          ],
          href: '/accounting-services',
        },
        {
          icon: 'stamp',
          title: 'التوثيق والمستندات',
          items: [
            'توكيلات لمديري العيادات',
            'تصديق الشهادات الطبية والمؤهلات',
            'الترجمة القانونية للمستندات',
            'تقارير الخبرة في النزاعات',
          ],
          href: '/notary-public-services',
        },
      ],
      risksTitle: 'أين تتعرض العيادات للمخاطر عادة',
      risks: [
        { title: 'عقود أطباء ضعيفة', text: 'غموض بنود تقاسم الإيرادات أو الإشعار أو عدم المنافسة يكلف العيادة كثيرًا عندما يغادر الطبيب ومعه المرضى.' },
        { title: 'نماذج موافقة منسوخة', text: 'نماذج الموافقة العامة لا تحمي العيادة غالبًا عند اعتراض المريض على نتيجة العلاج.' },
        { title: 'مطالبات تأمين مرفوضة', text: 'المطالبات المرفوضة وفق اتفاقية مقدم الخدمة تضيع دون إجراءات واضحة ومتابعة حازمة.' },
        { title: 'تغييرات الترخيص', text: 'إضافة تخصص أو شريك أو فرع دون تحديث الرخص وهيكل الشركة يخلق مخاطر امتثال.' },
      ],
      faqs: [
        { question: 'هل يمكنكم مساعدتي في افتتاح عيادة جديدة في دبي؟', answer: 'نعم. نتولى تأسيس الشركة واتفاقيات الشركاء والرخصة التجارية، وندعمك في خطوات ترخيص المنشأة الصحية لتتفرغ للجانب الطبي.' },
        { question: 'هل تراجعون عقود الأطباء والموظفين؟', answer: 'نعم. نصيغ ونراجع عقود العمل وتقاسم الإيرادات والأطباء الزائرين بما يتوافق مع قانون العمل الإماراتي ويحمي مرضى العيادة وسمعتها.' },
        { question: 'هل يمكنكم تحصيل مستحقات التأمين والمرضى؟', answer: 'نعم. تحصيل الديون من أنشطتنا المرخصة، ونتابع المطالبات غير المدفوعة والشيكات المرتجعة ونصعّد عند الحاجة.' },
        { question: 'كم التكلفة؟', answer: 'كل عيادة مختلفة، لذلك لا ننشر الأسعار. راسلنا عبر واتساب وسنرسل لك عرضًا واضحًا يشمل خيارات الاشتراك الشهري.' },
      ],
      whatsappText: 'مرحبًا الماحي، أنا صاحب عيادة وأحتاج دعمًا قانونيًا.',
    },
  },

  // ----------------------------------------------------------- CONTRACTORS
  {
    slug: 'contracting-construction',
    icon: 'building',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['drakeScull', 'naffco', 'firex', 'tadbery', 'elsewedy', 'bonyan', 'schneider'],
    en: {
      name: 'Contracting & Construction',
      shortName: 'Contractors',
      audience: 'For contracting companies, subcontractors and fit-out firms',
      seoTitle: 'Legal Services for Contracting Companies in Dubai | Almahy',
      seoDescription:
        'Legal support for contractors in Dubai and the UAE: construction contracts, subcontracts, variations and delay claims, payment recovery, bonds, labour and disputes. Quote via WhatsApp.',
      heroTitle: 'Get paid, stay protected, keep building',
      heroIntro:
        'Contractors carry the biggest risks on site and in the contract. Almahy reviews your contracts before you sign, documents variations and delays while the project runs, and recovers what you are owed when it ends.',
      cardSummary: 'Contracts, variations, delay claims, payment recovery, bonds and labour.',
      dashboardTitle: 'Contractor dashboard',
      dashboardIntro: 'Legal support for every stage of a project, from tender to final account.',
      desks: [
        {
          icon: 'contract',
          title: 'Tender & contracts',
          items: [
            'Main contract and FIDIC-based contract review',
            'Subcontract and supply agreements',
            'Joint venture and consortium agreements',
            'Risk summary before you sign',
          ],
          href: '/legal-services',
        },
        {
          icon: 'chart',
          title: 'Variations & delays',
          items: [
            'Variation and extension of time claims',
            'Notices and correspondence strategy',
            'Delay and disruption documentation',
            'Expert reports on quantities and delay',
          ],
          href: '/expert-reports',
        },
        {
          icon: 'coins',
          title: 'Payments & recovery',
          items: [
            'Unpaid invoices and retention recovery',
            'Bounced cheque follow-up',
            'Final account settlement',
            'Performance and advance bond disputes',
          ],
          href: '/legal-services',
        },
        {
          icon: 'people',
          title: 'Workforce',
          items: [
            'Employment contracts and site labour compliance',
            'MOHRE and labour dispute support',
            'Visa and PRO coordination',
            'Health and safety incident advice',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'scale',
          title: 'Disputes',
          items: [
            'Negotiation and amicable settlement',
            'Arbitration and court case support',
            'Claims against employers and subcontractors',
            'Engineering expert reports',
          ],
          href: '/legal-services',
        },
        {
          icon: 'building',
          title: 'Company & compliance',
          items: [
            'Company setup and licence classification changes',
            'Corporate tax and VAT compliance',
            'Accounting and project cost tracking',
            'Power of attorney and notarisation',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'Where contractors usually lose money',
      risks: [
        { title: 'Signing without review', text: 'Unbalanced payment, penalty and termination clauses decide the outcome of a dispute before work even starts.' },
        { title: 'Missed notices', text: 'Variation and delay claims are often rejected because notices were not sent on time or in the right form.' },
        { title: 'Retention left behind', text: 'Retention money and final accounts remain unpaid for years without a structured recovery plan.' },
        { title: 'Bond calls', text: 'Performance bonds can be called unfairly when the contract and correspondence are not managed carefully.' },
      ],
      faqs: [
        { question: 'Can you review a construction contract before we sign?', answer: 'Yes. We review the main contract or subcontract and give you a short risk summary with the clauses to negotiate.' },
        { question: 'Can you help us recover unpaid invoices and retention?', answer: 'Yes. We prepare demands, negotiate settlements, follow up bounced cheques and support escalation to arbitration or court when needed.' },
        { question: 'Do you prepare delay and variation claims?', answer: 'Yes. We help you document and present variation and extension of time claims, and can arrange engineering expert reports.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Message us on WhatsApp with your project or contract and we will send a clear quote.' },
      ],
      whatsappText: 'Hello Almahy, we are a contracting company and need legal support.',
    },
    ar: {
      name: 'المقاولات والإنشاءات',
      shortName: 'المقاولات',
      audience: 'لشركات المقاولات والمقاولين من الباطن وشركات التشطيبات',
      seoTitle: 'خدمات قانونية لشركات المقاولات في دبي | الماحي',
      seoDescription:
        'دعم قانوني لشركات المقاولات في دبي والإمارات: عقود الإنشاءات، عقود الباطن، الأوامر التغييرية ومطالبات التأخير، تحصيل المستحقات، الضمانات البنكية، العمالة والنزاعات. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'احصل على مستحقاتك، وابقَ محميًا، واستمر في البناء',
      heroIntro:
        'المقاول يتحمل أكبر المخاطر في الموقع وفي العقد. يراجع الماحي عقودك قبل التوقيع، ويوثق الأوامر التغييرية والتأخير أثناء المشروع، ويحصّل مستحقاتك عند انتهائه.',
      cardSummary: 'العقود، الأوامر التغييرية، مطالبات التأخير، التحصيل، الضمانات والعمالة.',
      dashboardTitle: 'لوحة شركة المقاولات',
      dashboardIntro: 'دعم قانوني لكل مرحلة من المشروع، من المناقصة حتى الحساب الختامي.',
      desks: [
        {
          icon: 'contract',
          title: 'المناقصات والعقود',
          items: [
            'مراجعة العقد الرئيسي وعقود فيديك',
            'عقود الباطن والتوريد',
            'اتفاقيات المشاريع المشتركة والتحالفات',
            'ملخص المخاطر قبل التوقيع',
          ],
          href: '/legal-services',
        },
        {
          icon: 'chart',
          title: 'الأوامر التغييرية والتأخير',
          items: [
            'مطالبات الأوامر التغييرية وتمديد المدة',
            'استراتيجية الإخطارات والمراسلات',
            'توثيق التأخير والإرباك',
            'تقارير خبرة في الكميات والتأخير',
          ],
          href: '/expert-reports',
        },
        {
          icon: 'coins',
          title: 'المستحقات والتحصيل',
          items: [
            'تحصيل الفواتير غير المدفوعة والمحتجزات',
            'متابعة الشيكات المرتجعة',
            'تسوية الحساب الختامي',
            'نزاعات ضمانات حسن التنفيذ والدفعة المقدمة',
          ],
          href: '/legal-services',
        },
        {
          icon: 'people',
          title: 'العمالة',
          items: [
            'عقود العمل والامتثال لعمالة المواقع',
            'دعم إجراءات ونزاعات وزارة الموارد البشرية',
            'تنسيق التأشيرات وخدمات المعقب',
            'استشارات حوادث الصحة والسلامة',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'scale',
          title: 'النزاعات',
          items: [
            'التفاوض والتسوية الودية',
            'دعم قضايا التحكيم والمحاكم',
            'المطالبات ضد المالك والمقاولين من الباطن',
            'تقارير الخبرة الهندسية',
          ],
          href: '/legal-services',
        },
        {
          icon: 'building',
          title: 'الشركة والامتثال',
          items: [
            'تأسيس الشركة وتعديل تصنيف الرخصة',
            'الامتثال لضريبة الشركات والقيمة المضافة',
            'المحاسبة ومتابعة تكاليف المشاريع',
            'التوكيلات والتوثيق',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'أين يخسر المقاولون أموالهم عادة',
      risks: [
        { title: 'التوقيع دون مراجعة', text: 'بنود الدفع والغرامات والإنهاء غير المتوازنة تحسم نتيجة النزاع قبل بدء العمل.' },
        { title: 'إخطارات فائتة', text: 'كثير من مطالبات التغيير والتأخير تُرفض لأن الإخطار لم يُرسل في وقته أو بالشكل الصحيح.' },
        { title: 'محتجزات منسية', text: 'تبقى المحتجزات والحسابات الختامية دون سداد لسنوات بدون خطة تحصيل منظمة.' },
        { title: 'تسييل الضمانات', text: 'قد تُسيَّل ضمانات حسن التنفيذ بشكل غير عادل إذا لم تُدار العقود والمراسلات بعناية.' },
      ],
      faqs: [
        { question: 'هل تراجعون عقد المقاولات قبل التوقيع؟', answer: 'نعم. نراجع العقد الرئيسي أو عقد الباطن ونقدم لك ملخصًا قصيرًا بالمخاطر والبنود التي يجب التفاوض عليها.' },
        { question: 'هل تساعدوننا في تحصيل الفواتير والمحتجزات؟', answer: 'نعم. نعد المطالبات ونفاوض على التسويات ونتابع الشيكات المرتجعة وندعم التصعيد إلى التحكيم أو المحكمة عند الحاجة.' },
        { question: 'هل تعدون مطالبات التأخير والأوامر التغييرية؟', answer: 'نعم. نساعدك في توثيق وتقديم مطالبات التغيير وتمديد المدة، ويمكننا ترتيب تقارير خبرة هندسية.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. راسلنا عبر واتساب بتفاصيل المشروع أو العقد وسنرسل لك عرضًا واضحًا.' },
      ],
      whatsappText: 'مرحبًا الماحي، نحن شركة مقاولات ونحتاج دعمًا قانونيًا.',
    },
  },

  // ---------------------------------------------------- REAL ESTATE DEVELOPERS
  {
    slug: 'real-estate-developers',
    icon: 'licence',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['alayeli', 'powerhouse', 'greenProperties', 'silverlake', 'bonyan', 'palaceGroup'],
    en: {
      name: 'Real Estate Developers',
      shortName: 'Developers',
      audience: 'For real estate developers, investors and property companies',
      seoTitle: 'Legal Services for Real Estate Developers in Dubai | Almahy',
      seoDescription:
        'Legal support for real estate developers in Dubai: project company structuring, off-plan sale agreements, escrow and RERA compliance, contractor contracts, buyer disputes and collections. Quote via WhatsApp.',
      heroTitle: 'From land to handover, legally sound',
      heroIntro:
        'Developing in the UAE means working with regulators, contractors, lenders and hundreds of buyers at once. Almahy structures your project, drafts the documents and handles buyer and contractor issues so your launch and handover run on time.',
      cardSummary: 'Project structuring, off-plan SPAs, escrow, contractor contracts and buyer disputes.',
      dashboardTitle: 'Developer dashboard',
      dashboardIntro: 'The legal workstreams of a development project, from launch to handover.',
      desks: [
        {
          icon: 'building',
          title: 'Project structuring',
          items: [
            'Project and SPV company formation',
            'Joint venture and land owner agreements',
            'Investor and shareholder agreements',
            'Corporate tax planning for projects',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'licence',
          title: 'Regulatory & escrow',
          items: [
            'Developer and project registration support',
            'Escrow account documentation',
            'Off-plan sales compliance',
            'Marketing and brochure review',
          ],
          href: '/legal-services',
        },
        {
          icon: 'contract',
          title: 'Sales documents',
          items: [
            'Sale and purchase agreements (SPA)',
            'Reservation forms and payment plans',
            'Broker and agency agreements',
            'Handover and snagging documentation',
          ],
          href: '/legal-services',
        },
        {
          icon: 'people',
          title: 'Buyers & collections',
          items: [
            'Late payment notices and default process',
            'Buyer complaints and settlements',
            'Unit cancellation procedures',
            'Owners association matters',
          ],
          href: '/legal-services',
        },
        {
          icon: 'scale',
          title: 'Contractors & disputes',
          items: [
            'Main contractor and consultant agreements',
            'Delay and defect claims',
            'Arbitration and court case support',
            'Engineering and valuation expert reports',
          ],
          href: '/expert-reports',
        },
        {
          icon: 'stamp',
          title: 'Notary & admin',
          items: [
            'Powers of attorney for sales teams',
            'Board resolutions and attestations',
            'Legal translation for buyers',
            'Accounting and VAT on property sales',
          ],
          href: '/notary-public-services',
        },
      ],
      risksTitle: 'Where developers usually face trouble',
      risks: [
        { title: 'One-sided SPAs', text: 'Sale agreements that ignore regulatory requirements can be challenged by buyers and regulators.' },
        { title: 'Buyer defaults', text: 'Without a correct notice and default process, recovering or reselling units takes far longer.' },
        { title: 'Contractor delays', text: 'Weak contractor agreements leave the developer carrying buyer delay claims alone.' },
        { title: 'Escrow and reporting gaps', text: 'Missing documents and reports can block releases from the project escrow account.' },
      ],
      faqs: [
        { question: 'Do you draft off-plan sale and purchase agreements?', answer: 'Yes. We draft and update SPAs, reservation forms and payment plans in line with UAE real estate regulations.' },
        { question: 'Can you manage buyer defaults and late payments?', answer: 'Yes. We prepare the required notices, run the default process and negotiate settlements or cancellations.' },
        { question: 'Do you support disputes with contractors?', answer: 'Yes. We review contractor agreements, prepare delay and defect claims and support arbitration or court proceedings with expert reports.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Share your project details on WhatsApp and we will send a tailored quote.' },
      ],
      whatsappText: 'Hello Almahy, we are a real estate developer and need legal support.',
    },
    ar: {
      name: 'المطورون العقاريون',
      shortName: 'المطورون',
      audience: 'للمطورين العقاريين والمستثمرين وشركات العقارات',
      seoTitle: 'خدمات قانونية للمطورين العقاريين في دبي | الماحي',
      seoDescription:
        'دعم قانوني للمطورين العقاريين في دبي: هيكلة شركات المشاريع، عقود البيع على الخارطة، حسابات الضمان والامتثال، عقود المقاولين، نزاعات المشترين والتحصيل. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'من الأرض حتى التسليم، بأساس قانوني سليم',
      heroIntro:
        'التطوير العقاري في الإمارات يعني التعامل مع الجهات التنظيمية والمقاولين والممولين ومئات المشترين في وقت واحد. يتولى الماحي هيكلة مشروعك وصياغة مستنداته ومعالجة قضايا المشترين والمقاولين ليتم الإطلاق والتسليم في موعدهما.',
      cardSummary: 'هيكلة المشاريع، عقود البيع على الخارطة، الضمان، عقود المقاولين ونزاعات المشترين.',
      dashboardTitle: 'لوحة المطور العقاري',
      dashboardIntro: 'المسارات القانونية لمشروع التطوير العقاري، من الإطلاق حتى التسليم.',
      desks: [
        {
          icon: 'building',
          title: 'هيكلة المشروع',
          items: [
            'تأسيس شركة المشروع والشركات ذات الغرض الخاص',
            'اتفاقيات المشاريع المشتركة وملاك الأراضي',
            'اتفاقيات المستثمرين والمساهمين',
            'التخطيط لضريبة الشركات في المشاريع',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'licence',
          title: 'التنظيم وحساب الضمان',
          items: [
            'دعم تسجيل المطور والمشروع',
            'مستندات حساب الضمان',
            'الامتثال في البيع على الخارطة',
            'مراجعة المواد التسويقية والكتيبات',
          ],
          href: '/legal-services',
        },
        {
          icon: 'contract',
          title: 'مستندات البيع',
          items: [
            'اتفاقيات البيع والشراء',
            'نماذج الحجز وخطط السداد',
            'اتفاقيات الوسطاء والوكالات',
            'مستندات التسليم والملاحظات',
          ],
          href: '/legal-services',
        },
        {
          icon: 'people',
          title: 'المشترون والتحصيل',
          items: [
            'إخطارات التأخر في السداد وإجراءات الإخلال',
            'شكاوى المشترين والتسويات',
            'إجراءات إلغاء الوحدات',
            'شؤون جمعيات الملاك',
          ],
          href: '/legal-services',
        },
        {
          icon: 'scale',
          title: 'المقاولون والنزاعات',
          items: [
            'اتفاقيات المقاول الرئيسي والاستشاري',
            'مطالبات التأخير والعيوب',
            'دعم قضايا التحكيم والمحاكم',
            'تقارير الخبرة الهندسية والتقييم',
          ],
          href: '/expert-reports',
        },
        {
          icon: 'stamp',
          title: 'التوثيق والإدارة',
          items: [
            'توكيلات لفرق المبيعات',
            'قرارات مجلس الإدارة والتصديقات',
            'الترجمة القانونية للمشترين',
            'المحاسبة وضريبة القيمة المضافة على المبيعات العقارية',
          ],
          href: '/notary-public-services',
        },
      ],
      risksTitle: 'أين يواجه المطورون المشكلات عادة',
      risks: [
        { title: 'عقود بيع من طرف واحد', text: 'عقود البيع التي تتجاهل المتطلبات التنظيمية قد يطعن فيها المشترون والجهات المختصة.' },
        { title: 'تعثر المشترين', text: 'بدون إجراءات إخطار وإخلال صحيحة يستغرق استرداد الوحدات أو إعادة بيعها وقتًا أطول بكثير.' },
        { title: 'تأخر المقاولين', text: 'اتفاقيات المقاولين الضعيفة تترك المطور يتحمل مطالبات التأخير من المشترين وحده.' },
        { title: 'ثغرات الضمان والتقارير', text: 'نقص المستندات والتقارير قد يوقف صرف الدفعات من حساب ضمان المشروع.' },
      ],
      faqs: [
        { question: 'هل تصيغون عقود البيع على الخارطة؟', answer: 'نعم. نصيغ ونحدّث عقود البيع والشراء ونماذج الحجز وخطط السداد بما يتوافق مع أنظمة العقارات في الإمارات.' },
        { question: 'هل تديرون حالات تعثر المشترين والتأخر في السداد؟', answer: 'نعم. نعد الإخطارات المطلوبة وننفذ إجراءات الإخلال ونفاوض على التسوية أو الإلغاء.' },
        { question: 'هل تدعمون النزاعات مع المقاولين؟', answer: 'نعم. نراجع اتفاقيات المقاولين ونعد مطالبات التأخير والعيوب وندعم إجراءات التحكيم أو المحاكم بتقارير الخبرة.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. شاركنا تفاصيل مشروعك عبر واتساب وسنرسل لك عرضًا مخصصًا.' },
      ],
      whatsappText: 'مرحبًا الماحي، نحن مطور عقاري ونحتاج دعمًا قانونيًا.',
    },
  },

  // ------------------------------------------------------------ CAR SHOWROOMS
  {
    slug: 'car-showrooms-automotive',
    icon: 'contract',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['mansory', 'trxAuto'],
    en: {
      name: 'Car Showrooms & Automotive',
      shortName: 'Car showrooms',
      audience: 'For car showrooms, dealers, rental and auto service companies',
      seoTitle: 'Legal Services for Car Showrooms & Dealers in Dubai | Almahy',
      seoDescription:
        'Legal support for car showrooms in Dubai and the UAE: sale and finance contracts, warranties, consumer complaints, import and customs, agency agreements, debt collection. Quote via WhatsApp.',
      heroTitle: 'Sell with confidence, every deal documented',
      heroIntro:
        'Every car sale involves a buyer, a bank, a warranty and often an export or import. Almahy gives showrooms and dealers clear contracts, fast handling of customer complaints and firm recovery of unpaid deals and bounced cheques.',
      cardSummary: 'Sale and finance contracts, warranties, complaints, customs and collections.',
      dashboardTitle: 'Showroom dashboard',
      dashboardIntro: 'Legal support for the daily life of a showroom, from the sales floor to the back office.',
      desks: [
        {
          icon: 'contract',
          title: 'Sales contracts',
          items: [
            'New and used car sale agreements',
            'Consignment and trade-in agreements',
            'Bank finance and instalment documents',
            'Export sale documentation',
          ],
          href: '/legal-services',
        },
        {
          icon: 'shield',
          title: 'Customers & warranty',
          items: [
            'Warranty and after-sales terms',
            'Consumer protection complaints',
            'Refund and return disputes',
            'Online and social media sales terms',
          ],
          href: '/legal-services',
        },
        {
          icon: 'licence',
          title: 'Trade & customs',
          items: [
            'Showroom company setup and licence activities',
            'Customs consultancy for vehicle imports',
            'Commercial agency and distribution agreements',
            'Supplier and dealer contracts',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'coins',
          title: 'Collections',
          items: [
            'Bounced cheque follow-up',
            'Unpaid instalments recovery',
            'Settlement negotiations',
            'Escalation to court when needed',
          ],
          href: '/legal-services',
        },
        {
          icon: 'people',
          title: 'Team',
          items: [
            'Sales staff contracts and commissions',
            'Non-compete and client data clauses',
            'Labour disputes',
            'Visa and PRO coordination',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'chart',
          title: 'Finance & tax',
          items: [
            'VAT on new, used and export sales',
            'Corporate tax registration and filing',
            'Bookkeeping and stock accounting',
            'Vehicle valuation expert reports',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'Where showrooms usually get caught',
      risks: [
        { title: 'Verbal promises', text: 'Warranty or condition promises made on the sales floor become disputes when they are not in the contract.' },
        { title: 'Bounced cheques', text: 'Deals paid by cheque turn into long recoveries without a fast and correct legal follow-up.' },
        { title: 'VAT on exports', text: 'Export and used car sales carry VAT rules that create penalties when documents are missing.' },
        { title: 'Agency terms', text: 'Unclear distribution or consignment agreements cause disputes over stock, territory and commissions.' },
      ],
      faqs: [
        { question: 'Can you prepare our car sale and consignment contracts?', answer: 'Yes. We draft clear sale, consignment and trade-in agreements that cover condition, warranty and payment terms.' },
        { question: 'Do you handle customer complaints?', answer: 'Yes. We advise on consumer protection complaints and refund disputes and help you settle them quickly.' },
        { question: 'Can you recover bounced cheques and unpaid instalments?', answer: 'Yes. Debt collection is one of our licensed activities, and we escalate when a settlement is not reached.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Message us on WhatsApp and we will send a quote or a monthly retainer option.' },
      ],
      whatsappText: 'Hello Almahy, I own a car showroom and need legal support.',
    },
    ar: {
      name: 'معارض السيارات وقطاع المركبات',
      shortName: 'معارض السيارات',
      audience: 'لمعارض السيارات والوكلاء وشركات التأجير وخدمات السيارات',
      seoTitle: 'خدمات قانونية لمعارض السيارات في دبي | الماحي',
      seoDescription:
        'دعم قانوني لمعارض السيارات في دبي والإمارات: عقود البيع والتمويل، الضمان، شكاوى العملاء، الاستيراد والجمارك، عقود الوكالة، تحصيل الديون. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'بِع بثقة، وكل صفقة موثقة',
      heroIntro:
        'كل عملية بيع سيارة تشمل مشتريًا وبنكًا وضمانًا وغالبًا تصديرًا أو استيرادًا. يقدم الماحي للمعارض والوكلاء عقودًا واضحة، ومعالجة سريعة لشكاوى العملاء، وتحصيلًا حازمًا للصفقات غير المدفوعة والشيكات المرتجعة.',
      cardSummary: 'عقود البيع والتمويل، الضمان، الشكاوى، الجمارك والتحصيل.',
      dashboardTitle: 'لوحة معرض السيارات',
      dashboardIntro: 'دعم قانوني للعمل اليومي في المعرض، من صالة البيع حتى الإدارة.',
      desks: [
        {
          icon: 'contract',
          title: 'عقود البيع',
          items: [
            'عقود بيع السيارات الجديدة والمستعملة',
            'اتفاقيات البيع بالأمانة والاستبدال',
            'مستندات التمويل البنكي والتقسيط',
            'مستندات بيع التصدير',
          ],
          href: '/legal-services',
        },
        {
          icon: 'shield',
          title: 'العملاء والضمان',
          items: [
            'شروط الضمان وخدمة ما بعد البيع',
            'شكاوى حماية المستهلك',
            'نزاعات الاسترجاع والاسترداد',
            'شروط البيع عبر الإنترنت ووسائل التواصل',
          ],
          href: '/legal-services',
        },
        {
          icon: 'licence',
          title: 'التجارة والجمارك',
          items: [
            'تأسيس شركة المعرض وأنشطة الرخصة',
            'الاستشارات الجمركية لاستيراد المركبات',
            'اتفاقيات الوكالة التجارية والتوزيع',
            'عقود الموردين والوكلاء',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'coins',
          title: 'التحصيل',
          items: [
            'متابعة الشيكات المرتجعة',
            'تحصيل الأقساط غير المدفوعة',
            'التفاوض على التسويات',
            'التصعيد إلى المحكمة عند الحاجة',
          ],
          href: '/legal-services',
        },
        {
          icon: 'people',
          title: 'فريق العمل',
          items: [
            'عقود موظفي المبيعات والعمولات',
            'بنود عدم المنافسة وبيانات العملاء',
            'نزاعات العمل',
            'تنسيق التأشيرات وخدمات المعقب',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'chart',
          title: 'المالية والضرائب',
          items: [
            'ضريبة القيمة المضافة على البيع الجديد والمستعمل والتصدير',
            'التسجيل والإقرار في ضريبة الشركات',
            'مسك الدفاتر ومحاسبة المخزون',
            'تقارير خبرة لتقييم المركبات',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'أين تقع المعارض في المشكلات عادة',
      risks: [
        { title: 'الوعود الشفهية', text: 'وعود الضمان أو حالة السيارة في صالة البيع تتحول إلى نزاعات إذا لم تُكتب في العقد.' },
        { title: 'الشيكات المرتجعة', text: 'الصفقات المدفوعة بشيكات تتحول إلى تحصيل طويل بدون متابعة قانونية سريعة وصحيحة.' },
        { title: 'ضريبة التصدير', text: 'لمبيعات التصدير والسيارات المستعملة قواعد ضريبية تؤدي إلى غرامات عند نقص المستندات.' },
        { title: 'شروط الوكالة', text: 'غموض اتفاقيات التوزيع أو البيع بالأمانة يسبب نزاعات حول المخزون والمنطقة والعمولات.' },
      ],
      faqs: [
        { question: 'هل تعدون عقود بيع السيارات والبيع بالأمانة؟', answer: 'نعم. نصيغ عقود بيع وأمانة واستبدال واضحة تغطي حالة السيارة والضمان وشروط الدفع.' },
        { question: 'هل تتعاملون مع شكاوى العملاء؟', answer: 'نعم. نقدم المشورة في شكاوى حماية المستهلك ونزاعات الاسترداد ونساعدك على تسويتها بسرعة.' },
        { question: 'هل تحصّلون الشيكات المرتجعة والأقساط؟', answer: 'نعم. تحصيل الديون من أنشطتنا المرخصة، ونصعّد عندما لا يتم التوصل إلى تسوية.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. راسلنا عبر واتساب وسنرسل لك عرض سعر أو خيار اشتراك شهري.' },
      ],
      whatsappText: 'مرحبًا الماحي، أملك معرض سيارات وأحتاج دعمًا قانونيًا.',
    },
  },

  // ------------------------------------------------------- SECURITIES BROKERS
  {
    slug: 'financial-brokers-securities',
    icon: 'chart',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['bhmCapital', 'supremeFx', 'ubi', 'tabarak', 'qashio'],
    en: {
      name: 'Financial & Securities Brokers',
      shortName: 'Brokers',
      audience: 'For securities brokers and financial intermediaries regulated by the SCA',
      seoTitle: 'Legal Services for SCA-Licensed Brokers in the UAE | Almahy',
      seoDescription:
        'Legal and compliance support for securities and financial brokers regulated by the UAE Securities and Commodities Authority: licensing, client agreements, AML, complaints and disputes. Quote via WhatsApp.',
      heroTitle: 'Compliance you can rely on, clients you can keep',
      heroIntro:
        'Brokers registered with the Securities and Commodities Authority (SCA) work under strict rules for licensing, client onboarding, anti-money laundering and reporting. Almahy helps brokers set up correctly, keep their documents up to date and handle client disputes calmly.',
      cardSummary: 'SCA licensing support, client agreements, AML, complaints and disputes.',
      dashboardTitle: 'Broker dashboard',
      dashboardIntro: 'The legal and compliance areas a regulated broker needs to keep under control.',
      desks: [
        {
          icon: 'licence',
          title: 'Licensing & structure',
          items: [
            'Company setup for regulated activities',
            'Licence applications and activity changes support',
            'Shareholder and fit-and-proper documentation',
            'Branch and representative office setup',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'shield',
          title: 'AML & compliance',
          items: [
            'AML/CFT policies and procedures',
            'KYC and client onboarding documents',
            'Compliance manuals review',
            'Regulatory inspection preparation',
          ],
          href: '/legal-services',
        },
        {
          icon: 'contract',
          title: 'Client documents',
          items: [
            'Client account opening agreements',
            'Risk disclosure statements',
            'Introducing broker and partner agreements',
            'Website and app terms and privacy policy',
          ],
          href: '/legal-services',
        },
        {
          icon: 'scale',
          title: 'Complaints & disputes',
          items: [
            'Client complaint handling procedures',
            'Responses to regulator queries',
            'Trading loss and margin call disputes',
            'Arbitration and court case support',
          ],
          href: '/legal-services',
        },
        {
          icon: 'people',
          title: 'People',
          items: [
            'Employment contracts for licensed staff',
            'Confidentiality and client data clauses',
            'Commission and bonus structures',
            'Labour disputes',
          ],
          href: '/legal-services',
        },
        {
          icon: 'chart',
          title: 'Finance & tax',
          items: [
            'Corporate tax for financial services',
            'VAT on financial services',
            'Accounting and audit support',
            'Financial expert reports',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'Where brokers usually face regulatory risk',
      risks: [
        { title: 'Outdated client agreements', text: 'Agreements and risk disclosures that do not follow current rules weaken your position in any complaint.' },
        { title: 'AML gaps', text: 'Incomplete KYC files and policies are among the most common findings in inspections.' },
        { title: 'Introducer relationships', text: 'Unregulated marketing by introducers can expose the licensed broker to sanctions.' },
        { title: 'Unmanaged complaints', text: 'A complaint handled late or informally can escalate to the regulator or to court.' },
      ],
      faqs: [
        { question: 'Do you work with SCA-regulated brokers?', answer: 'Yes. We support securities and financial brokers with company structure, client documentation, AML policies and disputes.' },
        { question: 'Can you review our client agreements and risk disclosures?', answer: 'Yes. We review and update account opening agreements, risk disclosures and introducing broker agreements.' },
        { question: 'Do you help with client complaints and disputes?', answer: 'Yes. We help you set a complaint procedure, respond to clients and regulators, and support arbitration or court cases.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Contact us on WhatsApp for a confidential quote.' },
      ],
      whatsappText: 'Hello Almahy, we are a financial brokerage and need legal support.',
    },
    ar: {
      name: 'الوسطاء الماليون ووسطاء الأوراق المالية',
      shortName: 'الوسطاء الماليون',
      audience: 'لوسطاء الأوراق المالية والوسطاء الماليين المسجلين لدى هيئة الأوراق المالية والسلع',
      seoTitle: 'خدمات قانونية لوسطاء الأوراق المالية في الإمارات | الماحي',
      seoDescription:
        'دعم قانوني وامتثال لوسطاء الأوراق المالية والوسطاء الماليين المرخصين من هيئة الأوراق المالية والسلع: الترخيص، اتفاقيات العملاء، مكافحة غسل الأموال، الشكاوى والنزاعات. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'امتثال تعتمد عليه، وعملاء تحافظ عليهم',
      heroIntro:
        'يعمل الوسطاء المسجلون لدى هيئة الأوراق المالية والسلع وفق قواعد صارمة في الترخيص وقبول العملاء ومكافحة غسل الأموال والتقارير. يساعد الماحي الوسطاء على التأسيس الصحيح وتحديث مستنداتهم والتعامل بهدوء مع نزاعات العملاء.',
      cardSummary: 'دعم الترخيص، اتفاقيات العملاء، مكافحة غسل الأموال، الشكاوى والنزاعات.',
      dashboardTitle: 'لوحة الوسيط المالي',
      dashboardIntro: 'المجالات القانونية ومجالات الامتثال التي يحتاج الوسيط المرخص إلى إحكامها.',
      desks: [
        {
          icon: 'licence',
          title: 'الترخيص والهيكلة',
          items: [
            'تأسيس الشركة للأنشطة الخاضعة للرقابة',
            'دعم طلبات الترخيص وتعديل الأنشطة',
            'مستندات المساهمين والملاءمة',
            'تأسيس الفروع ومكاتب التمثيل',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'shield',
          title: 'مكافحة غسل الأموال والامتثال',
          items: [
            'سياسات وإجراءات مكافحة غسل الأموال وتمويل الإرهاب',
            'مستندات اعرف عميلك وفتح الحسابات',
            'مراجعة أدلة الامتثال',
            'الاستعداد للتفتيش الرقابي',
          ],
          href: '/legal-services',
        },
        {
          icon: 'contract',
          title: 'مستندات العملاء',
          items: [
            'اتفاقيات فتح حسابات العملاء',
            'إفصاحات المخاطر',
            'اتفاقيات الوسطاء المعرّفين والشركاء',
            'شروط الموقع والتطبيق وسياسة الخصوصية',
          ],
          href: '/legal-services',
        },
        {
          icon: 'scale',
          title: 'الشكاوى والنزاعات',
          items: [
            'إجراءات معالجة شكاوى العملاء',
            'الرد على استفسارات الجهة الرقابية',
            'نزاعات خسائر التداول ونداءات الهامش',
            'دعم قضايا التحكيم والمحاكم',
          ],
          href: '/legal-services',
        },
        {
          icon: 'people',
          title: 'الموظفون',
          items: [
            'عقود عمل الموظفين المرخصين',
            'بنود السرية وبيانات العملاء',
            'هياكل العمولات والمكافآت',
            'نزاعات العمل',
          ],
          href: '/legal-services',
        },
        {
          icon: 'chart',
          title: 'المالية والضرائب',
          items: [
            'ضريبة الشركات للخدمات المالية',
            'ضريبة القيمة المضافة على الخدمات المالية',
            'دعم المحاسبة والتدقيق',
            'تقارير الخبرة المالية',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'أين يواجه الوسطاء المخاطر التنظيمية عادة',
      risks: [
        { title: 'اتفاقيات عملاء قديمة', text: 'الاتفاقيات وإفصاحات المخاطر غير المحدثة تضعف موقفك في أي شكوى.' },
        { title: 'ثغرات مكافحة غسل الأموال', text: 'ملفات اعرف عميلك والسياسات غير المكتملة من أكثر ملاحظات التفتيش شيوعًا.' },
        { title: 'علاقات الوسطاء المعرّفين', text: 'التسويق غير المنظم من الوسطاء المعرّفين قد يعرض الوسيط المرخص للعقوبات.' },
        { title: 'شكاوى غير مُدارة', text: 'الشكوى التي تُعالج متأخرة أو بشكل غير رسمي قد تتصاعد إلى الجهة الرقابية أو المحكمة.' },
      ],
      faqs: [
        { question: 'هل تعملون مع الوسطاء المرخصين من هيئة الأوراق المالية والسلع؟', answer: 'نعم. ندعم وسطاء الأوراق المالية والوسطاء الماليين في هيكلة الشركة ومستندات العملاء وسياسات مكافحة غسل الأموال والنزاعات.' },
        { question: 'هل تراجعون اتفاقيات العملاء وإفصاحات المخاطر؟', answer: 'نعم. نراجع ونحدّث اتفاقيات فتح الحسابات وإفصاحات المخاطر واتفاقيات الوسطاء المعرّفين.' },
        { question: 'هل تساعدون في شكاوى ونزاعات العملاء؟', answer: 'نعم. نساعدك في وضع إجراءات الشكاوى والرد على العملاء والجهة الرقابية، وندعم قضايا التحكيم أو المحاكم.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. تواصل معنا عبر واتساب للحصول على عرض سري.' },
      ],
      whatsappText: 'مرحبًا الماحي، نحن شركة وساطة مالية ونحتاج دعمًا قانونيًا.',
    },
  },
];

export const INDUSTRY_SLUGS = INDUSTRIES.map((industry) => industry.slug);

export const getIndustry = (slug: string) => INDUSTRIES.find((industry) => industry.slug === slug);

export const getIndustryCopy = (industry: Industry, locale: Locale) =>
  locale === 'ar' ? industry.ar : industry.en;

export const INDUSTRIES_HUB_COPY = {
  en: {
    eyebrow: 'Industries we serve',
    title: 'Legal services built around your business',
    intro:
      'Every sector has its own contracts, regulators and risks. Choose your industry to see, at a glance, how Almahy supports businesses like yours, from setup and contracts to compliance, collections and disputes.',
    seoTitle: 'Legal Services by Industry in Dubai & UAE | Almahy Legal Services',
    seoDescription:
      'Sector-focused legal and corporate services in Dubai for clinics, contractors, real estate developers, car showrooms and SCA-licensed brokers. Get a quote via WhatsApp.',
    explore: 'Open dashboard',
    stepsTitle: 'How we start working with you',
    steps: [
      { title: 'Free introductory call', text: 'Tell us about your business and what is worrying you today.' },
      { title: 'Legal health check', text: 'We review your key contracts, licences and open issues.' },
      { title: 'Clear plan and quote', text: 'You receive priorities and a private quote via WhatsApp or email.' },
      { title: 'Ongoing support', text: 'One team on call through a monthly retainer or per matter.' },
    ],
    otherIndustry: 'Your industry is not listed?',
    otherIndustryText:
      'We also support trading, logistics, hospitality, technology and many other sectors. Message us and we will tell you how we can help.',
    clientsTitle: 'Businesses in this sector that trust Almahy',
    whatsappCta: 'Get a quote on WhatsApp',
    callCta: 'Call the office',
    contactCta: 'Book a consultation',
    risksEyebrow: 'Common risks',
    faqTitle: 'Questions from business owners',
    otherIndustriesTitle: 'Other industries',
    viewService: 'View service',
    breadcrumbHome: 'Home',
  },
  ar: {
    eyebrow: 'القطاعات التي نخدمها',
    title: 'خدمات قانونية مصممة حول نشاطك',
    intro:
      'لكل قطاع عقوده وجهاته الرقابية ومخاطره الخاصة. اختر قطاعك لترى بنظرة واحدة كيف يدعم الماحي الشركات المماثلة لشركتك، من التأسيس والعقود إلى الامتثال والتحصيل والنزاعات.',
    seoTitle: 'خدمات قانونية حسب القطاع في دبي والإمارات | الماحي للخدمات القانونية',
    seoDescription:
      'خدمات قانونية ومؤسسية متخصصة في دبي للعيادات وشركات المقاولات والمطورين العقاريين ومعارض السيارات والوسطاء الماليين المرخصين. اطلب عرض السعر عبر واتساب.',
    explore: 'افتح اللوحة',
    stepsTitle: 'كيف نبدأ العمل معك',
    steps: [
      { title: 'مكالمة تعارف مجانية', text: 'حدثنا عن نشاطك وما يقلقك اليوم.' },
      { title: 'فحص قانوني شامل', text: 'نراجع أهم عقودك ورخصك والقضايا المفتوحة.' },
      { title: 'خطة واضحة وعرض سعر', text: 'تستلم الأولويات وعرض سعر خاص عبر واتساب أو البريد.' },
      { title: 'دعم مستمر', text: 'فريق واحد معك باشتراك شهري أو حسب كل ملف.' },
    ],
    otherIndustry: 'قطاعك غير موجود؟',
    otherIndustryText:
      'ندعم أيضًا التجارة والخدمات اللوجستية والضيافة والتكنولوجيا وقطاعات أخرى كثيرة. راسلنا وسنخبرك كيف يمكننا المساعدة.',
    clientsTitle: 'شركات من هذا القطاع تثق في الماحي',
    whatsappCta: 'اطلب عرض سعر عبر واتساب',
    callCta: 'اتصل بالمكتب',
    contactCta: 'احجز استشارة',
    risksEyebrow: 'مخاطر شائعة',
    faqTitle: 'أسئلة أصحاب الأعمال',
    otherIndustriesTitle: 'قطاعات أخرى',
    viewService: 'عرض الخدمة',
    breadcrumbHome: 'الرئيسية',
  },
} as const;

export const ALMAHY_WHATSAPP_NUMBER = '971504096028';
export const ALMAHY_PHONE = '+97142648831';

export const buildWhatsappLink = (text: string) =>
  `https://wa.me/${ALMAHY_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

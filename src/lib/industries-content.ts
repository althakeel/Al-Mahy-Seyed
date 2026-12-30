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
  /** Focus sectors are featured first on the hub and homepage. */
  focus?: boolean;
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
    focus: true,
    icon: 'shield',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['rosmetic', 'dermaCare', 'blueTree', 'oneClinic', 'bpGamma', 'medisure', 'novoNordisk', 'stada'],
    en: {
      name: 'Clinics & Medical Centres',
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
          href: '/debt-collection-dubai',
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
      name: 'العيادات والمراكز الطبية',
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
          href: '/debt-collection-dubai',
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

  // ---------------------------------------------------------------- HOSPITALS
  {
    slug: 'hospitals',
    focus: true,
    icon: 'building',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['novoNordisk', 'stada', 'bpGamma', 'medisure'],
    en: {
      name: 'Hospitals',
      shortName: 'Hospitals',
      audience: 'For private hospitals, day-surgery centres and hospital groups',
      seoTitle: 'Legal Services for Private Hospitals in Dubai & UAE | Almahy',
      seoDescription:
        'Legal and corporate support for private hospitals in the UAE: medical staff contracts, insurer network agreements, receivables collection, medical liability files, outsourcing and supply contracts, licensing and compliance. Quote via WhatsApp.',
      heroTitle: 'One legal team for the whole hospital',
      heroIntro:
        'A hospital is a medical facility, an employer of hundreds, a buyer from dozens of suppliers and a creditor of insurers and companies. Almahy organises the hospital’s legal work by department, so management sees every contract, receivable and risk in one place.',
      cardSummary: 'Medical staff contracts, insurer networks, receivables, liability files and supply contracts.',
      dashboardTitle: 'Hospital management dashboard',
      dashboardIntro: 'Legal support mapped to the hospital’s departments.',
      desks: [
        {
          icon: 'people',
          title: 'Medical staff',
          items: [
            'Consultant, specialist and nursing contracts',
            'Clinical privileges and medical staff by-laws',
            'Visiting doctor and session agreements',
            'Disciplinary matters and exits',
          ],
          href: '/legal-services',
        },
        {
          icon: 'coins',
          title: 'Receivables',
          items: [
            'Insurer, TPA and corporate receivables',
            'Self-pay patient balances',
            'Returned cheques and guarantees',
            'Payment orders and execution',
          ],
          href: '/debt-collection-dubai',
        },
        {
          icon: 'contract',
          title: 'Payers & clients',
          items: [
            'Insurance network agreements and price lists',
            'Corporate and government healthcare contracts',
            'Claim audits and clawbacks',
            'Medical tourism and referral agreements',
          ],
          href: '/legal-services',
        },
        {
          icon: 'shield',
          title: 'Medical liability',
          items: [
            'Incident files and committee responses',
            'Consent and patient rights policies',
            'Malpractice insurance review',
            'Patient complaints and settlements',
          ],
          href: '/legal-services',
        },
        {
          icon: 'building',
          title: 'Procurement & outsourcing',
          items: [
            'Pharmaceutical and medical supply agreements',
            'Equipment purchase, lease and maintenance',
            'Laboratory, imaging, catering and cleaning outsourcing',
            'Construction and expansion contracts',
          ],
          href: '/legal-services',
        },
        {
          icon: 'licence',
          title: 'Corporate & compliance',
          items: [
            'Hospital company and group structure',
            'Facility licensing and renewals',
            'Health data and privacy compliance',
            'Corporate tax, VAT and accounting',
          ],
          href: '/corporate-services',
        },
      ],
      risksTitle: 'Where hospitals usually carry hidden risk',
      risks: [
        { title: 'Aged receivables', text: 'Insurer and corporate balances that age past a year become disputes over audits and deductions.' },
        { title: 'Consultant contracts', text: 'Unclear privileges, exclusivity and exit terms disrupt departments when a senior consultant leaves.' },
        { title: 'Liability files', text: 'Incident files without a legal review weaken the hospital before the medical liability committee.' },
        { title: 'Supplier dependence', text: 'Weak supply and maintenance contracts leave critical equipment and medicines exposed to delays.' },
      ],
      faqs: [
        { question: 'Can you manage our insurer and corporate receivables?', answer: 'Yes. We review the agreements, sort the debts, send formal demands and use payment orders and execution where needed.' },
        { question: 'Do you support medical liability files?', answer: 'Yes. We help prepare the hospital’s position, documents and responses for medical liability committees and related claims.' },
        { question: 'Can you work with our in-house legal or management team?', answer: 'Yes. We work as an extension of your team, by department or on a monthly retainer.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Contact us on WhatsApp for a confidential quote.' },
      ],
      whatsappText: 'Hello Almahy, we are a private hospital and need legal support.',
    },
    ar: {
      name: 'المستشفيات',
      shortName: 'المستشفيات',
      audience: 'للمستشفيات الخاصة ومراكز جراحة اليوم الواحد ومجموعات المستشفيات',
      seoTitle: 'خدمات قانونية للمستشفيات الخاصة في دبي والإمارات | الماحي',
      seoDescription:
        'دعم قانوني ومؤسسي للمستشفيات الخاصة في الإمارات: عقود الطاقم الطبي، اتفاقيات شبكات التأمين، تحصيل المستحقات، ملفات المسؤولية الطبية، عقود التعهيد والتوريد، الترخيص والامتثال. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'فريق قانوني واحد للمستشفى كله',
      heroIntro:
        'المستشفى منشأة طبية، وصاحب عمل لمئات الموظفين، ومشترٍ من عشرات الموردين، ودائن لشركات التأمين والشركات. ينظم الماحي العمل القانوني للمستشفى حسب الأقسام، لترى الإدارة كل عقد ومستحق وخطر في مكان واحد.',
      cardSummary: 'عقود الطاقم الطبي، شبكات التأمين، المستحقات، ملفات المسؤولية وعقود التوريد.',
      dashboardTitle: 'لوحة إدارة المستشفى',
      dashboardIntro: 'دعم قانوني موزع على أقسام المستشفى.',
      desks: [
        {
          icon: 'people',
          title: 'الطاقم الطبي',
          items: [
            'عقود الاستشاريين والأخصائيين والتمريض',
            'الامتيازات السريرية ولائحة الطاقم الطبي',
            'اتفاقيات الأطباء الزائرين والجلسات',
            'المسائل التأديبية والمغادرة',
          ],
          href: '/legal-services',
        },
        {
          icon: 'coins',
          title: 'المستحقات',
          items: [
            'مستحقات التأمين وإدارة المطالبات والشركات',
            'أرصدة المرضى النقديين',
            'الشيكات المرتجعة والضمانات',
            'أوامر الأداء والتنفيذ',
          ],
          href: '/debt-collection-dubai',
        },
        {
          icon: 'contract',
          title: 'الجهات الدافعة والعملاء',
          items: [
            'اتفاقيات شبكات التأمين وقوائم الأسعار',
            'عقود الرعاية الصحية للشركات والجهات الحكومية',
            'تدقيق المطالبات والاستردادات',
            'اتفاقيات السياحة العلاجية والإحالة',
          ],
          href: '/legal-services',
        },
        {
          icon: 'shield',
          title: 'المسؤولية الطبية',
          items: [
            'ملفات الحوادث والرد أمام اللجان',
            'سياسات الموافقة وحقوق المرضى',
            'مراجعة تأمين الأخطاء الطبية',
            'شكاوى المرضى والتسويات',
          ],
          href: '/legal-services',
        },
        {
          icon: 'building',
          title: 'المشتريات والتعهيد',
          items: [
            'اتفاقيات توريد الأدوية والمستلزمات الطبية',
            'شراء الأجهزة وتأجيرها وصيانتها',
            'تعهيد المختبر والأشعة والتغذية والنظافة',
            'عقود الإنشاء والتوسعة',
          ],
          href: '/legal-services',
        },
        {
          icon: 'licence',
          title: 'الشركة والامتثال',
          items: [
            'هيكل شركة المستشفى والمجموعة',
            'ترخيص المنشأة وتجديده',
            'الامتثال للبيانات الصحية والخصوصية',
            'ضريبة الشركات والقيمة المضافة والمحاسبة',
          ],
          href: '/corporate-services',
        },
      ],
      risksTitle: 'أين تحمل المستشفيات مخاطر خفية عادة',
      risks: [
        { title: 'مستحقات متقادمة', text: 'أرصدة التأمين والشركات التي تتجاوز سنة تتحول إلى نزاعات حول التدقيق والخصومات.' },
        { title: 'عقود الاستشاريين', text: 'غموض الامتيازات والحصرية وشروط المغادرة يربك الأقسام عند رحيل استشاري كبير.' },
        { title: 'ملفات المسؤولية', text: 'ملفات الحوادث دون مراجعة قانونية تضعف موقف المستشفى أمام لجنة المسؤولية الطبية.' },
        { title: 'الاعتماد على الموردين', text: 'ضعف عقود التوريد والصيانة يعرض الأجهزة والأدوية الحيوية للتأخير.' },
      ],
      faqs: [
        { question: 'هل تديرون مستحقات التأمين والشركات لدينا؟', answer: 'نعم. نراجع الاتفاقيات ونفرز الديون ونرسل المطالبات الرسمية ونستخدم أوامر الأداء والتنفيذ عند الحاجة.' },
        { question: 'هل تدعمون ملفات المسؤولية الطبية؟', answer: 'نعم. نساعد في إعداد موقف المستشفى ومستنداته وردوده أمام لجان المسؤولية الطبية والمطالبات المرتبطة.' },
        { question: 'هل تعملون مع الإدارة أو الفريق القانوني الداخلي؟', answer: 'نعم. نعمل امتدادًا لفريقك، حسب القسم أو باشتراك شهري.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. تواصل معنا عبر واتساب للحصول على عرض سري.' },
      ],
      whatsappText: 'مرحبًا الماحي، نحن مستشفى خاص ونحتاج دعمًا قانونيًا.',
    },
  },

  // ----------------------------------------------------------- CONTRACTORS
  {
    slug: 'contracting-construction',
    focus: true,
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
          href: '/debt-collection-dubai',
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
          href: '/debt-collection-dubai',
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
    focus: true,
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
    focus: true,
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
          href: '/debt-collection-dubai',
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
          href: '/debt-collection-dubai',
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
    focus: true,
    icon: 'chart',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['bhmCapital', 'supremeFx', 'ubi', 'tabarak', 'qashio'],
    en: {
      name: 'Securities Firms & Financial Brokers',
      shortName: 'Securities firms',
      audience: 'For securities firms and brokers regulated by the Capital Market Authority (formerly SCA)',
      seoTitle: 'Legal Services for Securities Firms & Brokers in the UAE (CMA) | Almahy',
      seoDescription:
        'Legal and compliance support for securities and financial brokers regulated by the UAE Capital Market Authority (formerly SCA): licensing, client agreements, AML, complaints and disputes. Quote via WhatsApp.',
      heroTitle: 'Compliance you can rely on, clients you can keep',
      heroIntro:
        'Securities firms and brokers licensed by the Capital Market Authority (CMA), which replaced the SCA on 1 January 2026, work under strict rules for licensing, client onboarding, anti-money laundering and reporting. Almahy helps brokers set up correctly, keep their documents up to date and handle client disputes calmly.',
      cardSummary: 'CMA licensing support, client agreements, AML, complaints and disputes.',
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
        { question: 'Do you work with CMA-regulated (formerly SCA) securities firms?', answer: 'Yes. We support securities and financial brokers with company structure, client documentation, AML policies and disputes.' },
        { question: 'Can you review our client agreements and risk disclosures?', answer: 'Yes. We review and update account opening agreements, risk disclosures and introducing broker agreements.' },
        { question: 'Do you help with client complaints and disputes?', answer: 'Yes. We help you set a complaint procedure, respond to clients and regulators, and support arbitration or court cases.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Contact us on WhatsApp for a confidential quote.' },
      ],
      whatsappText: 'Hello Almahy, we are a financial brokerage and need legal support.',
    },
    ar: {
      name: 'شركات الأوراق المالية والوسطاء الماليون',
      shortName: 'شركات الأوراق المالية',
      audience: 'لشركات ووسطاء الأوراق المالية المرخصين من هيئة سوق رأس المال (هيئة الأوراق المالية والسلع سابقًا)',
      seoTitle: 'خدمات قانونية لوسطاء الأوراق المالية في الإمارات | الماحي',
      seoDescription:
        'دعم قانوني وامتثال لوسطاء الأوراق المالية والوسطاء الماليين المرخصين من هيئة سوق رأس المال (هيئة الأوراق المالية والسلع سابقًا): الترخيص، اتفاقيات العملاء، مكافحة غسل الأموال، الشكاوى والنزاعات. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'امتثال تعتمد عليه، وعملاء تحافظ عليهم',
      heroIntro:
        'تعمل شركات ووسطاء الأوراق المالية المرخصون من هيئة سوق رأس المال، التي حلت محل هيئة الأوراق المالية والسلع في 1 يناير 2026، وفق قواعد صارمة في الترخيص وقبول العملاء ومكافحة غسل الأموال والتقارير. يساعد الماحي الوسطاء على التأسيس الصحيح وتحديث مستنداتهم والتعامل بهدوء مع نزاعات العملاء.',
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
        { question: 'هل تعملون مع شركات الوساطة المرخصة من هيئة سوق رأس المال؟', answer: 'نعم. ندعم وسطاء الأوراق المالية والوسطاء الماليين في هيكلة الشركة ومستندات العملاء وسياسات مكافحة غسل الأموال والنزاعات.' },
        { question: 'هل تراجعون اتفاقيات العملاء وإفصاحات المخاطر؟', answer: 'نعم. نراجع ونحدّث اتفاقيات فتح الحسابات وإفصاحات المخاطر واتفاقيات الوسطاء المعرّفين.' },
        { question: 'هل تساعدون في شكاوى ونزاعات العملاء؟', answer: 'نعم. نساعدك في وضع إجراءات الشكاوى والرد على العملاء والجهة الرقابية، وندعم قضايا التحكيم أو المحاكم.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. تواصل معنا عبر واتساب للحصول على عرض سري.' },
      ],
      whatsappText: 'مرحبًا الماحي، نحن شركة وساطة مالية ونحتاج دعمًا قانونيًا.',
    },
  },
  // -------------------------------------------------------------------- BANKS
  {
    slug: 'banks-finance-companies',
    focus: true,
    icon: 'coins',
    image: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['ubi', 'bhmCapital', 'tabarak'],
    en: {
      name: 'Banks & Finance Companies',
      shortName: 'Banks',
      audience: 'For banks, finance companies and lenders licensed by the Central Bank',
      seoTitle: 'Legal & Debt Collection Services for Banks in the UAE | Almahy',
      seoDescription:
        'Legal support for UAE banks and finance companies: retail and corporate debt collection, legal notices, payment orders and execution, security enforcement, restructuring and settlement agreements, finance documents and complaints. Quote via WhatsApp.',
      heroTitle: 'Recovery and documentation for regulated lenders',
      heroIntro:
        'Banks and finance companies need recoveries that are effective and fair at the same time. Almahy supports lenders across the credit cycle, from finance and security documents to notices, payment orders, execution and settlement, in line with Central Bank expectations.',
      cardSummary: 'Debt collection, notices, payment orders, security enforcement and finance documents.',
      dashboardTitle: 'Bank & lender dashboard',
      dashboardIntro: 'Legal support across the credit book.',
      desks: [
        {
          icon: 'coins',
          title: 'Retail & SME collections',
          items: [
            'Personal loans, cards and auto finance',
            'SME facilities and overdrafts',
            'Fair collection practices',
            'Settlement and instalment plans',
          ],
          href: '/debt-collection-dubai',
        },
        {
          icon: 'stamp',
          title: 'Notices',
          items: [
            'Payment demand and acceleration notices',
            'Notices to guarantors',
            'Covenant breach notices',
            'Pre-enforcement notices on security',
          ],
          href: '/legal-notice-dubai',
        },
        {
          icon: 'scale',
          title: 'Enforcement',
          items: [
            'Payment orders on facilities and cards',
            'Execution of cheques and judgments',
            'Enforcement of mortgages and pledges',
            'Creditor claims in bankruptcy',
          ],
          href: '/legal-services',
        },
        {
          icon: 'contract',
          title: 'Finance documents',
          items: [
            'Facility and Islamic finance agreements',
            'Mortgage, pledge and guarantee documents',
            'Restructuring and rescheduling agreements',
            'Customer terms and product documents',
          ],
          href: '/legal-services',
        },
        {
          icon: 'shield',
          title: 'Complaints & compliance',
          items: [
            'Customer complaint responses',
            'Ombudsman (Sanadak) cases',
            'Collection agency oversight',
            'Data protection in collections',
          ],
          href: '/legal-services',
        },
        {
          icon: 'chart',
          title: 'Expertise & reports',
          items: [
            'Financial and accounting expert reports',
            'Asset tracing support',
            'Valuation of collateral',
            'Portfolio status reporting',
          ],
          href: '/expert-reports',
        },
      ],
      risksTitle: 'Where recoveries usually stall',
      risks: [
        { title: 'Missing documents', text: 'Unsigned amendments or missing statements weaken payment orders and claims.' },
        { title: 'Unfair collection', text: 'Collection that does not follow consumer protection standards creates complaints and regulatory risk.' },
        { title: 'Late enforcement', text: 'Delays in acting on cheques, guarantees and security reduce what can be recovered.' },
        { title: 'Weak restructurings', text: 'Rescheduling agreements without proper security and default terms fail on the next default.' },
      ],
      faqs: [
        { question: 'Do you handle retail and SME debt portfolios?', answer: 'Yes. Debt collection is one of our licensed activities. We run structured collections with notices, settlements, payment orders and execution.' },
        { question: 'Do your collection practices follow Central Bank standards?', answer: 'We design our collection process around fair treatment and consumer protection expectations for licensed financial institutions.' },
        { question: 'Can you enforce mortgages and other security?', answer: 'Yes. We prepare notices and the enforcement file for mortgages, pledges and guarantees.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Contact us on WhatsApp for a confidential proposal for your portfolio.' },
      ],
      whatsappText: 'Hello Almahy, we are a bank or finance company and need collection and legal support.',
    },
    ar: {
      name: 'البنوك وشركات التمويل',
      shortName: 'البنوك',
      audience: 'للبنوك وشركات التمويل والجهات الممولة المرخصة من المصرف المركزي',
      seoTitle: 'خدمات قانونية وتحصيل ديون للبنوك في الإمارات | الماحي',
      seoDescription:
        'دعم قانوني للبنوك وشركات التمويل في الإمارات: تحصيل ديون الأفراد والشركات، الإنذارات القانونية، أوامر الأداء والتنفيذ، التنفيذ على الضمانات، اتفاقيات إعادة الهيكلة والتسوية، مستندات التمويل والشكاوى. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'تحصيل وتوثيق للجهات الممولة المرخصة',
      heroIntro:
        'تحتاج البنوك وشركات التمويل إلى تحصيل فعال وعادل في الوقت نفسه. يدعم الماحي الجهات الممولة في دورة الائتمان كاملة، من مستندات التمويل والضمانات إلى الإنذارات وأوامر الأداء والتنفيذ والتسوية، بما يتوافق مع متطلبات المصرف المركزي.',
      cardSummary: 'تحصيل الديون، الإنذارات، أوامر الأداء، التنفيذ على الضمانات ومستندات التمويل.',
      dashboardTitle: 'لوحة البنك والجهة الممولة',
      dashboardIntro: 'دعم قانوني لمحفظة الائتمان كاملة.',
      desks: [
        {
          icon: 'coins',
          title: 'تحصيل الأفراد والشركات الصغيرة',
          items: [
            'القروض الشخصية والبطاقات وتمويل السيارات',
            'تسهيلات الشركات الصغيرة والمتوسطة والسحب على المكشوف',
            'ممارسات التحصيل العادلة',
            'خطط التسوية والتقسيط',
          ],
          href: '/debt-collection-dubai',
        },
        {
          icon: 'stamp',
          title: 'الإنذارات',
          items: [
            'إنذارات المطالبة وحلول الأجل',
            'إنذارات الكفلاء',
            'إنذارات الإخلال بالتعهدات',
            'إنذارات ما قبل التنفيذ على الضمانات',
          ],
          href: '/legal-notice-dubai',
        },
        {
          icon: 'scale',
          title: 'التنفيذ',
          items: [
            'أوامر الأداء على التسهيلات والبطاقات',
            'تنفيذ الشيكات والأحكام',
            'التنفيذ على الرهون والتعهدات',
            'مطالبات الدائنين في الإفلاس',
          ],
          href: '/legal-services',
        },
        {
          icon: 'contract',
          title: 'مستندات التمويل',
          items: [
            'اتفاقيات التسهيلات والتمويل الإسلامي',
            'مستندات الرهن والتعهد والكفالة',
            'اتفاقيات إعادة الهيكلة والجدولة',
            'شروط العملاء ومستندات المنتجات',
          ],
          href: '/legal-services',
        },
        {
          icon: 'shield',
          title: 'الشكاوى والامتثال',
          items: [
            'الرد على شكاوى العملاء',
            'ملفات وحدة سندك',
            'الإشراف على وكالات التحصيل',
            'حماية البيانات أثناء التحصيل',
          ],
          href: '/legal-services',
        },
        {
          icon: 'chart',
          title: 'الخبرة والتقارير',
          items: [
            'تقارير الخبرة المالية والمحاسبية',
            'دعم تتبع الأصول',
            'تقييم الضمانات',
            'تقارير حالة المحفظة',
          ],
          href: '/expert-reports',
        },
      ],
      risksTitle: 'أين يتعثر التحصيل عادة',
      risks: [
        { title: 'نقص المستندات', text: 'التعديلات غير الموقعة أو نقص كشوف الحساب يضعف أوامر الأداء والدعاوى.' },
        { title: 'تحصيل غير عادل', text: 'التحصيل الذي لا يلتزم بمعايير حماية المستهلك يخلق شكاوى ومخاطر رقابية.' },
        { title: 'تأخر التنفيذ', text: 'التأخر في التصرف في الشيكات والكفالات والضمانات يقلل ما يمكن استرداده.' },
        { title: 'إعادة هيكلة ضعيفة', text: 'اتفاقيات الجدولة دون ضمانات وشروط إخلال سليمة تفشل عند التعثر التالي.' },
      ],
      faqs: [
        { question: 'هل تتولون محافظ ديون الأفراد والشركات الصغيرة؟', answer: 'نعم. تحصيل الديون من أنشطتنا المرخصة، وندير تحصيلًا منظمًا بالإنذارات والتسويات وأوامر الأداء والتنفيذ.' },
        { question: 'هل تلتزم ممارسات التحصيل لديكم بمعايير المصرف المركزي؟', answer: 'نصمم إجراءات التحصيل على أساس المعاملة العادلة ومتطلبات حماية المستهلك للمنشآت المالية المرخصة.' },
        { question: 'هل تنفذون على الرهون والضمانات الأخرى؟', answer: 'نعم. نجهز الإنذارات وملف التنفيذ للرهون والتعهدات والكفالات.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. تواصل معنا عبر واتساب للحصول على عرض سري لمحفظتك.' },
      ],
      whatsappText: 'مرحبًا الماحي، نحن بنك أو شركة تمويل ونحتاج دعمًا في التحصيل والشؤون القانونية.',
    },
  },

  // ---------------------------------------------------------- TRADING & IMPORT
  {
    slug: 'trading-import-export',
    icon: 'coins',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['alThakeel', 'sedco', 'iTech', 'dntFoods', 'gulfBeam', 'trendLogistics'],
    en: {
      name: 'Trading, Import & Export',
      shortName: 'Trading',
      audience: 'For trading companies, importers, exporters and distributors',
      seoTitle: 'Legal Services for Trading & Import Companies in Dubai | Almahy',
      seoDescription:
        'Legal support for trading companies in Dubai and the UAE: debt collection and bounced cheques, supply and distribution contracts, customs consultancy, trademarks and commercial disputes. Quote via WhatsApp.',
      heroTitle: 'Trade more, chase less',
      heroIntro:
        'Trading companies live on credit terms, supplier contracts and shipments that cross borders. Almahy collects what your customers owe, puts your supply and distribution terms in writing, advises on customs and protects your brand.',
      cardSummary: 'Debt collection, supply and distribution contracts, customs, trademarks and disputes.',
      dashboardTitle: 'Trading company dashboard',
      dashboardIntro: 'The legal work behind every order, shipment and invoice.',
      desks: [
        {
          icon: 'coins',
          title: 'Collections',
          items: [
            'Unpaid invoices and customer debt recovery',
            'Bounced cheque follow-up',
            'Formal legal notices to late payers',
            'Settlement and instalment agreements',
          ],
          href: '/debt-collection-dubai',
        },
        {
          icon: 'contract',
          title: 'Supply & distribution',
          items: [
            'Supply and purchase agreements',
            'Distribution and exclusivity agreements',
            'Credit terms and sales conditions',
            'Agency agreements with foreign brands',
          ],
          href: '/legal-services',
        },
        {
          icon: 'licence',
          title: 'Customs & trade',
          items: [
            'Customs consultancy for imports and re-exports',
            'Customs classification and valuation questions',
            'Customs penalties and objections',
            'Licence activities for new product lines',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'shield',
          title: 'Brand protection',
          items: [
            'Trademark registration in the UAE',
            'Action against counterfeit goods',
            'Brand licensing agreements',
            'Trademark watch and renewals',
          ],
          href: '/trademark-registration-uae',
        },
        {
          icon: 'scale',
          title: 'Disputes',
          items: [
            'Claims for damaged or non-conforming goods',
            'Disputes with suppliers and shipping lines',
            'Commercial court and arbitration support',
            'Expert reports on goods and accounts',
          ],
          href: '/legal-services',
        },
        {
          icon: 'chart',
          title: 'Company & finance',
          items: [
            'Company setup, branches and licence changes',
            'Corporate tax and VAT on trading',
            'Bookkeeping and stock accounting',
            'Powers of attorney and attestations',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'Where trading companies usually lose money',
      risks: [
        { title: 'Credit without paperwork', text: 'Goods delivered on trust, with no signed terms, are much harder to recover when a customer stops paying.' },
        { title: 'Waiting too long', text: 'The longer an invoice or bounced cheque waits, the lower the chance of full recovery.' },
        { title: 'Unclear exclusivity', text: 'Distribution deals without clear territory and termination terms lead to costly disputes.' },
        { title: 'Customs surprises', text: 'Wrong classification or missing documents lead to penalties and goods held at the port.' },
      ],
      faqs: [
        { question: 'Can you collect unpaid invoices and bounced cheques?', answer: 'Yes. Debt collection is one of our licensed activities. We send formal notices, negotiate settlements and escalate when needed.' },
        { question: 'Do you draft supply and distribution contracts?', answer: 'Yes. We draft and review supply, distribution, agency and credit terms that protect your margins and your payments.' },
        { question: 'Do you give customs advice?', answer: 'Yes. Customs consultancy is part of our licence. We advise on imports, re-exports, classification and penalties.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Send us your case on WhatsApp and we will give you a clear quote, including monthly retainer options.' },
      ],
      whatsappText: 'Hello Almahy, we are a trading company and need legal support.',
    },
    ar: {
      name: 'التجارة والاستيراد والتصدير',
      shortName: 'التجارة والاستيراد',
      audience: 'لشركات التجارة والمستوردين والمصدرين والموزعين',
      seoTitle: 'خدمات قانونية لشركات التجارة والاستيراد في دبي | الماحي',
      seoDescription:
        'دعم قانوني لشركات التجارة في دبي والإمارات: تحصيل الديون والشيكات المرتجعة، عقود التوريد والتوزيع، الاستشارات الجمركية، العلامات التجارية والنزاعات التجارية. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'تاجر أكثر، وطارد مستحقاتك أقل',
      heroIntro:
        'تعتمد شركات التجارة على البيع الآجل وعقود الموردين وشحنات تعبر الحدود. يحصّل الماحي مستحقاتك لدى العملاء، ويكتب شروط التوريد والتوزيع بوضوح، ويقدم الاستشارات الجمركية، ويحمي علامتك التجارية.',
      cardSummary: 'تحصيل الديون، عقود التوريد والتوزيع، الجمارك، العلامات التجارية والنزاعات.',
      dashboardTitle: 'لوحة شركة التجارة',
      dashboardIntro: 'العمل القانوني وراء كل طلبية وشحنة وفاتورة.',
      desks: [
        {
          icon: 'coins',
          title: 'التحصيل',
          items: [
            'تحصيل الفواتير غير المدفوعة وديون العملاء',
            'متابعة الشيكات المرتجعة',
            'إنذارات قانونية رسمية للمتأخرين',
            'اتفاقيات التسوية والتقسيط',
          ],
          href: '/debt-collection-dubai',
        },
        {
          icon: 'contract',
          title: 'التوريد والتوزيع',
          items: [
            'عقود التوريد والشراء',
            'اتفاقيات التوزيع والحصرية',
            'شروط البيع الآجل والبيع',
            'اتفاقيات الوكالة مع العلامات الأجنبية',
          ],
          href: '/legal-services',
        },
        {
          icon: 'licence',
          title: 'الجمارك والتجارة',
          items: [
            'الاستشارات الجمركية للاستيراد وإعادة التصدير',
            'مسائل التصنيف والتقييم الجمركي',
            'الغرامات الجمركية والتظلمات',
            'أنشطة الرخصة لخطوط المنتجات الجديدة',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'shield',
          title: 'حماية العلامة',
          items: [
            'تسجيل العلامة التجارية في الإمارات',
            'الإجراءات ضد البضائع المقلدة',
            'اتفاقيات ترخيص العلامة',
            'مراقبة العلامة وتجديدها',
          ],
          href: '/trademark-registration-uae',
        },
        {
          icon: 'scale',
          title: 'النزاعات',
          items: [
            'مطالبات البضائع التالفة أو غير المطابقة',
            'النزاعات مع الموردين وشركات الشحن',
            'دعم القضايا التجارية والتحكيم',
            'تقارير خبرة في البضائع والحسابات',
          ],
          href: '/legal-services',
        },
        {
          icon: 'chart',
          title: 'الشركة والمالية',
          items: [
            'تأسيس الشركة والفروع وتعديل الرخصة',
            'ضريبة الشركات والقيمة المضافة على التجارة',
            'مسك الدفاتر ومحاسبة المخزون',
            'التوكيلات والتصديقات',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'أين تخسر شركات التجارة أموالها عادة',
      risks: [
        { title: 'بيع آجل بلا مستندات', text: 'البضاعة المسلّمة بالثقة دون شروط موقعة يصعب استرداد قيمتها عندما يتوقف العميل عن الدفع.' },
        { title: 'الانتظار طويلًا', text: 'كلما طال انتظار الفاتورة أو الشيك المرتجع قلّت فرصة التحصيل الكامل.' },
        { title: 'حصرية غير واضحة', text: 'صفقات التوزيع بلا منطقة وشروط إنهاء واضحة تؤدي إلى نزاعات مكلفة.' },
        { title: 'مفاجآت الجمارك', text: 'التصنيف الخاطئ أو نقص المستندات يؤدي إلى غرامات وحجز البضائع في الميناء.' },
      ],
      faqs: [
        { question: 'هل تحصّلون الفواتير غير المدفوعة والشيكات المرتجعة؟', answer: 'نعم. تحصيل الديون من أنشطتنا المرخصة، نرسل الإنذارات الرسمية ونفاوض على التسوية ونصعّد عند الحاجة.' },
        { question: 'هل تصيغون عقود التوريد والتوزيع؟', answer: 'نعم. نصيغ ونراجع عقود التوريد والتوزيع والوكالة وشروط البيع الآجل بما يحمي أرباحك ومستحقاتك.' },
        { question: 'هل تقدمون استشارات جمركية؟', answer: 'نعم. الاستشارات الجمركية من أنشطة رخصتنا، ونقدم المشورة في الاستيراد وإعادة التصدير والتصنيف والغرامات.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. أرسل لنا حالتك عبر واتساب وسنرسل لك عرضًا واضحًا يشمل خيارات الاشتراك الشهري.' },
      ],
      whatsappText: 'مرحبًا الماحي، نحن شركة تجارة ونحتاج دعمًا قانونيًا.',
    },
  },

  // ------------------------------------------------------ RESTAURANTS & CAFES
  {
    slug: 'restaurants-cafes',
    icon: 'people',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: [],
    en: {
      name: 'Restaurants & Cafés',
      shortName: 'Restaurants',
      audience: 'For restaurant, café, cloud kitchen and franchise owners',
      seoTitle: 'Legal Services for Restaurants & Cafés in Dubai | Almahy',
      seoDescription:
        'Legal support for restaurant and café owners in Dubai: shop lease and rental disputes, franchise agreements, staff contracts, trademark registration, supplier and delivery app contracts. Quote via WhatsApp.',
      heroTitle: 'Run the kitchen, we handle the paperwork',
      heroIntro:
        'A restaurant carries a long lease, a large team, many suppliers and a brand that others can copy. Almahy reviews your lease before you sign, sets up franchise and partner agreements, keeps staff contracts compliant and registers your name and logo.',
      cardSummary: 'Shop lease, franchise, staff contracts, trademark, suppliers and delivery apps.',
      dashboardTitle: 'Restaurant owner dashboard',
      dashboardIntro: 'The legal side of opening, running and growing a food business.',
      desks: [
        {
          icon: 'building',
          title: 'Premises & lease',
          items: [
            'Shop and mall lease review before signing',
            'Fit-out and rent-free period terms',
            'Rent increase and renewal questions',
            'Landlord disputes and eviction notices',
          ],
          href: '/rental-disputes-dubai',
        },
        {
          icon: 'contract',
          title: 'Franchise & partners',
          items: [
            'Franchise agreements (taking or granting)',
            'Partner and investor agreements',
            'Management and operating agreements',
            'Exit and sale of the business',
          ],
          href: '/legal-services',
        },
        {
          icon: 'people',
          title: 'Staff',
          items: [
            'Employment contracts for kitchen and floor staff',
            'Working hours, leave and end of service',
            'Labour disputes and MOHRE matters',
            'Visa and PRO coordination',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'shield',
          title: 'Brand',
          items: [
            'Trademark registration for name and logo',
            'Action against copycat brands',
            'Recipe and know-how confidentiality',
            'Influencer and marketing agreements',
          ],
          href: '/trademark-registration-uae',
        },
        {
          icon: 'coins',
          title: 'Suppliers & delivery apps',
          items: [
            'Supplier agreements and price terms',
            'Delivery app and aggregator contracts',
            'Catering and event contracts',
            'Recovery of unpaid catering invoices',
          ],
          href: '/debt-collection-dubai',
        },
        {
          icon: 'licence',
          title: 'Licence & finance',
          items: [
            'Company setup and licence activities',
            'New branch and outlet licensing',
            'VAT and corporate tax compliance',
            'Bookkeeping and payroll support',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'Where restaurants usually get caught',
      risks: [
        { title: 'Signing the lease first', text: 'Long leases with weak exit, fit-out and renewal terms are the biggest risk for a new restaurant.' },
        { title: 'Brand registered by someone else', text: 'Without trademark registration, a competitor can register a similar name and block your growth.' },
        { title: 'Informal partners', text: 'Partners and investors without a written agreement often end in disputes over profits and control.' },
        { title: 'Staff claims', text: 'Missing contracts and unpaid end-of-service benefits lead to labour complaints.' },
      ],
      faqs: [
        { question: 'Can you review my restaurant lease before I sign?', answer: 'Yes. We review the lease and tell you which terms to negotiate, including fit-out, rent-free period, renewal and exit.' },
        { question: 'Do you prepare franchise agreements?', answer: 'Yes. We review franchise agreements if you are taking a brand, and draft them if you want to franchise your own.' },
        { question: 'Can you register my restaurant name and logo?', answer: 'Yes. We handle trademark registration in the UAE and can act against copycat brands.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Message us on WhatsApp and we will send a quote or a monthly retainer option.' },
      ],
      whatsappText: 'Hello Almahy, I own a restaurant or café and need legal support.',
    },
    ar: {
      name: 'المطاعم والكافيهات',
      shortName: 'المطاعم',
      audience: 'لأصحاب المطاعم والكافيهات والمطابخ السحابية والامتيازات التجارية',
      seoTitle: 'خدمات قانونية للمطاعم والكافيهات في دبي | الماحي',
      seoDescription:
        'دعم قانوني لأصحاب المطاعم والكافيهات في دبي: عقد إيجار المحل والنزاعات الإيجارية، عقود الفرنشايز، عقود الموظفين، تسجيل العلامة التجارية، عقود الموردين وتطبيقات التوصيل. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'أدِر المطبخ، ونحن نتولى الأوراق',
      heroIntro:
        'المطعم يحمل عقد إيجار طويلًا وفريقًا كبيرًا وموردين كثيرين وعلامة يمكن أن يقلدها الآخرون. يراجع الماحي عقد الإيجار قبل التوقيع، ويجهز اتفاقيات الفرنشايز والشركاء، ويحافظ على امتثال عقود الموظفين، ويسجل اسمك وشعارك.',
      cardSummary: 'إيجار المحل، الفرنشايز، عقود الموظفين، العلامة التجارية، الموردون وتطبيقات التوصيل.',
      dashboardTitle: 'لوحة صاحب المطعم',
      dashboardIntro: 'الجانب القانوني لافتتاح مشروع الطعام وتشغيله وتوسيعه.',
      desks: [
        {
          icon: 'building',
          title: 'المحل والإيجار',
          items: [
            'مراجعة عقد إيجار المحل أو المول قبل التوقيع',
            'شروط التجهيز وفترة السماح من الإيجار',
            'زيادة الإيجار والتجديد',
            'نزاعات المالك وإنذارات الإخلاء',
          ],
          href: '/rental-disputes-dubai',
        },
        {
          icon: 'contract',
          title: 'الفرنشايز والشركاء',
          items: [
            'عقود الفرنشايز (أخذ علامة أو منحها)',
            'اتفاقيات الشركاء والمستثمرين',
            'اتفاقيات الإدارة والتشغيل',
            'التخارج وبيع المشروع',
          ],
          href: '/legal-services',
        },
        {
          icon: 'people',
          title: 'الموظفون',
          items: [
            'عقود عمل موظفي المطبخ والصالة',
            'ساعات العمل والإجازات ونهاية الخدمة',
            'نزاعات العمل وإجراءات وزارة الموارد البشرية',
            'تنسيق التأشيرات وخدمات المعقب',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'shield',
          title: 'العلامة التجارية',
          items: [
            'تسجيل الاسم والشعار كعلامة تجارية',
            'الإجراءات ضد العلامات المقلدة',
            'سرية الوصفات والخبرات',
            'اتفاقيات المؤثرين والتسويق',
          ],
          href: '/trademark-registration-uae',
        },
        {
          icon: 'coins',
          title: 'الموردون وتطبيقات التوصيل',
          items: [
            'اتفاقيات الموردين وشروط الأسعار',
            'عقود تطبيقات التوصيل والمنصات',
            'عقود التموين والمناسبات',
            'تحصيل فواتير التموين غير المدفوعة',
          ],
          href: '/debt-collection-dubai',
        },
        {
          icon: 'licence',
          title: 'الرخصة والمالية',
          items: [
            'تأسيس الشركة وأنشطة الرخصة',
            'ترخيص الفروع والمنافذ الجديدة',
            'الامتثال لضريبة القيمة المضافة وضريبة الشركات',
            'دعم مسك الدفاتر والرواتب',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'أين تقع المطاعم في المشكلات عادة',
      risks: [
        { title: 'توقيع الإيجار أولًا', text: 'عقود الإيجار الطويلة بشروط خروج وتجهيز وتجديد ضعيفة هي أكبر خطر على المطعم الجديد.' },
        { title: 'علامة سجلها غيرك', text: 'بدون تسجيل العلامة يمكن لمنافس أن يسجل اسمًا مشابهًا ويعيق توسعك.' },
        { title: 'شركاء بلا عقد', text: 'الشركاء والمستثمرون دون اتفاق مكتوب ينتهون غالبًا بنزاعات على الأرباح والإدارة.' },
        { title: 'مطالبات الموظفين', text: 'غياب العقود وعدم صرف مستحقات نهاية الخدمة يؤديان إلى شكاوى عمالية.' },
      ],
      faqs: [
        { question: 'هل تراجعون عقد إيجار المطعم قبل التوقيع؟', answer: 'نعم. نراجع العقد ونوضح لك البنود التي يجب التفاوض عليها، ومنها التجهيز وفترة السماح والتجديد والخروج.' },
        { question: 'هل تجهزون عقود الفرنشايز؟', answer: 'نعم. نراجع عقد الفرنشايز إذا كنت تأخذ علامة، ونصيغه إذا أردت منح امتياز علامتك.' },
        { question: 'هل تسجلون اسم المطعم وشعاره؟', answer: 'نعم. نتولى تسجيل العلامة التجارية في الإمارات ويمكننا اتخاذ إجراءات ضد العلامات المقلدة.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. راسلنا عبر واتساب وسنرسل لك عرض سعر أو خيار اشتراك شهري.' },
      ],
      whatsappText: 'مرحبًا الماحي، أملك مطعمًا أو كافيه وأحتاج دعمًا قانونيًا.',
    },
  },

  // ----------------------------------------- PROPERTY BROKERAGE & MANAGEMENT
  {
    slug: 'property-brokerage-management',
    icon: 'building',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['silverlake', 'greenProperties', 'powerhouse', 'alayeli'],
    en: {
      name: 'Property Brokerage & Management',
      shortName: 'Property management',
      audience: 'For real estate brokers, property managers and landlords',
      seoTitle: 'Legal Services for Property Brokers & Managers in Dubai | Almahy',
      seoDescription:
        'Legal support for real estate brokers, property managers and landlords in Dubai: brokerage and management agreements, commission recovery, rent collection, legal notices, eviction and rental disputes. Quote via WhatsApp.',
      heroTitle: 'Rent collected, commissions paid, tenants handled',
      heroIntro:
        'Brokers and property managers deal with owners, tenants and buyers every day, and every deal depends on the paperwork. Almahy drafts your brokerage and management agreements, recovers unpaid rent and commissions, and handles notices and rental disputes.',
      cardSummary: 'Brokerage and management agreements, rent and commission recovery, notices and rental disputes.',
      dashboardTitle: 'Property management dashboard',
      dashboardIntro: 'Legal support for listings, tenancies and the money that comes with them.',
      desks: [
        {
          icon: 'contract',
          title: 'Agreements',
          items: [
            'Brokerage and listing agreements',
            'Property management agreements with owners',
            'Commission sharing between agents',
            'Tenancy contract templates review',
          ],
          href: '/legal-services',
        },
        {
          icon: 'coins',
          title: 'Rent & commissions',
          items: [
            'Unpaid rent recovery',
            'Bounced rent cheque follow-up',
            'Unpaid commission claims',
            'Service charge arrears',
          ],
          href: '/debt-collection-dubai',
        },
        {
          icon: 'stamp',
          title: 'Notices',
          items: [
            'Legal notices to tenants and owners',
            'Eviction notices through the notary',
            'Rent increase and renewal notices',
            'Notices for breach of contract',
          ],
          href: '/legal-notice-dubai',
        },
        {
          icon: 'scale',
          title: 'Rental disputes',
          items: [
            'Eviction cases',
            'Rent and deposit disputes',
            'Maintenance and damage claims',
            'Support before the rental dispute committee',
          ],
          href: '/rental-disputes-dubai',
        },
        {
          icon: 'people',
          title: 'Owners & buyers',
          items: [
            'Sale and purchase disputes',
            'Powers of attorney for property sales',
            'Owners association questions',
            'Buyer complaints',
          ],
          href: '/notary-public-services',
        },
        {
          icon: 'building',
          title: 'Company & finance',
          items: [
            'Brokerage company setup and licence',
            'Agent employment contracts',
            'VAT on commercial rent and commissions',
            'Bookkeeping for managed properties',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'Where brokers and managers usually lose money',
      risks: [
        { title: 'Verbal commission deals', text: 'Commissions agreed by phone or message are hard to claim when the owner or co-agent refuses to pay.' },
        { title: 'Wrong notice, wrong time', text: 'Eviction and rent increase notices fail when they are not served in the correct form and period.' },
        { title: 'Unclear management mandate', text: 'Without a written mandate, managers carry liability for decisions the owner later rejects.' },
        { title: 'Cheques left too long', text: 'Bounced rent cheques lose value when follow-up is delayed.' },
      ],
      faqs: [
        { question: 'Can you recover unpaid rent and bounced rent cheques?', answer: 'Yes. We send formal notices, negotiate settlements and support rental dispute cases when needed.' },
        { question: 'Do you prepare eviction and legal notices?', answer: 'Yes. We prepare and serve legal and eviction notices in the correct form, including through the notary where required.' },
        { question: 'Can you help us claim unpaid commissions?', answer: 'Yes. We review your agreements and messages and pursue the commission through notices, negotiation or a claim.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Share your case on WhatsApp and we will send a clear quote.' },
      ],
      whatsappText: 'Hello Almahy, we are a property brokerage or management company and need legal support.',
    },
    ar: {
      name: 'الوساطة وإدارة العقارات',
      shortName: 'إدارة العقارات',
      audience: 'لوسطاء العقارات وشركات إدارة الأملاك والملاك',
      seoTitle: 'خدمات قانونية لوسطاء وشركات إدارة العقارات في دبي | الماحي',
      seoDescription:
        'دعم قانوني لوسطاء العقارات وشركات إدارة الأملاك والملاك في دبي: عقود الوساطة والإدارة، تحصيل العمولات والإيجارات، الإنذارات القانونية، الإخلاء والنزاعات الإيجارية. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'إيجار محصّل، وعمولة مدفوعة، ومستأجر تحت السيطرة',
      heroIntro:
        'يتعامل الوسطاء ومديرو العقارات يوميًا مع الملاك والمستأجرين والمشترين، وكل صفقة تعتمد على المستندات. يصيغ الماحي عقود الوساطة والإدارة، ويحصّل الإيجارات والعمولات المتأخرة، ويتولى الإنذارات والنزاعات الإيجارية.',
      cardSummary: 'عقود الوساطة والإدارة، تحصيل الإيجارات والعمولات، الإنذارات والنزاعات الإيجارية.',
      dashboardTitle: 'لوحة إدارة العقارات',
      dashboardIntro: 'دعم قانوني للعروض والإيجارات والأموال المرتبطة بها.',
      desks: [
        {
          icon: 'contract',
          title: 'العقود',
          items: [
            'عقود الوساطة والتسويق',
            'عقود إدارة الأملاك مع الملاك',
            'تقاسم العمولة بين الوسطاء',
            'مراجعة نماذج عقود الإيجار',
          ],
          href: '/legal-services',
        },
        {
          icon: 'coins',
          title: 'الإيجارات والعمولات',
          items: [
            'تحصيل الإيجارات المتأخرة',
            'متابعة شيكات الإيجار المرتجعة',
            'مطالبات العمولات غير المدفوعة',
            'متأخرات رسوم الخدمات',
          ],
          href: '/debt-collection-dubai',
        },
        {
          icon: 'stamp',
          title: 'الإنذارات',
          items: [
            'إنذارات قانونية للمستأجرين والملاك',
            'إنذارات الإخلاء عن طريق الكاتب العدل',
            'إنذارات زيادة الإيجار والتجديد',
            'إنذارات الإخلال بالعقد',
          ],
          href: '/legal-notice-dubai',
        },
        {
          icon: 'scale',
          title: 'النزاعات الإيجارية',
          items: [
            'قضايا الإخلاء',
            'نزاعات الإيجار والتأمين',
            'مطالبات الصيانة والأضرار',
            'الدعم أمام لجنة فض المنازعات الإيجارية',
          ],
          href: '/rental-disputes-dubai',
        },
        {
          icon: 'people',
          title: 'الملاك والمشترون',
          items: [
            'نزاعات البيع والشراء',
            'توكيلات بيع العقارات',
            'مسائل جمعيات الملاك',
            'شكاوى المشترين',
          ],
          href: '/notary-public-services',
        },
        {
          icon: 'building',
          title: 'الشركة والمالية',
          items: [
            'تأسيس شركة الوساطة ورخصتها',
            'عقود عمل الوسطاء',
            'ضريبة القيمة المضافة على الإيجار التجاري والعمولات',
            'مسك دفاتر العقارات المُدارة',
          ],
          href: '/accounting-services',
        },
      ],
      risksTitle: 'أين يخسر الوسطاء ومديرو العقارات أموالهم عادة',
      risks: [
        { title: 'عمولات بالاتفاق الشفهي', text: 'العمولات المتفق عليها بالهاتف أو الرسائل يصعب المطالبة بها عندما يرفض المالك أو الوسيط الآخر الدفع.' },
        { title: 'إنذار خاطئ في وقت خاطئ', text: 'تفشل إنذارات الإخلاء وزيادة الإيجار إذا لم تُبلَّغ بالشكل والمدة الصحيحين.' },
        { title: 'تفويض إدارة غير واضح', text: 'بدون تفويض مكتوب يتحمل المدير مسؤولية قرارات قد يرفضها المالك لاحقًا.' },
        { title: 'شيكات تُترك طويلًا', text: 'تفقد شيكات الإيجار المرتجعة قيمتها عندما تتأخر المتابعة.' },
      ],
      faqs: [
        { question: 'هل تحصّلون الإيجارات المتأخرة وشيكات الإيجار المرتجعة؟', answer: 'نعم. نرسل الإنذارات الرسمية ونفاوض على التسوية وندعم القضايا الإيجارية عند الحاجة.' },
        { question: 'هل تجهزون إنذارات الإخلاء والإنذارات القانونية؟', answer: 'نعم. نجهز الإنذارات القانونية وإنذارات الإخلاء ونبلغها بالشكل الصحيح، ومنها عن طريق الكاتب العدل عند اللزوم.' },
        { question: 'هل تساعدوننا في المطالبة بالعمولات غير المدفوعة؟', answer: 'نعم. نراجع عقودك ورسائلك ونطالب بالعمولة عبر الإنذار أو التفاوض أو الدعوى.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. شاركنا حالتك عبر واتساب وسنرسل لك عرضًا واضحًا.' },
      ],
      whatsappText: 'مرحبًا الماحي، نحن شركة وساطة أو إدارة عقارات ونحتاج دعمًا قانونيًا.',
    },
  },

  // --------------------------------------------------------- FAMILY BUSINESSES
  {
    slug: 'family-businesses',
    icon: 'scale',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: ['alAmoudi', 'azemco', 'nikols'],
    en: {
      name: 'Family Businesses & Private Wealth',
      shortName: 'Family businesses',
      audience: 'For family-owned groups, founders and high-net-worth families',
      seoTitle: 'Legal Services for Family Businesses in Dubai | Almahy',
      seoDescription:
        'Legal support for family businesses and private wealth in Dubai: family charters, shareholder agreements, succession planning, wills and estates, holding structures and dispute prevention. Confidential quote via WhatsApp.',
      heroTitle: 'Protect the business, and the family behind it',
      heroIntro:
        'Family businesses are built over decades and can be put at risk in a single dispute or an unplanned succession. Almahy helps families set clear rules for ownership and management, plan the next generation and keep their wealth structured and protected.',
      cardSummary: 'Family charters, shareholder agreements, succession, wills and holding structures.',
      dashboardTitle: 'Family business dashboard',
      dashboardIntro: 'Long-term legal planning for the family, the company and the wealth.',
      desks: [
        {
          icon: 'people',
          title: 'Family governance',
          items: [
            'Family charter and family council rules',
            'Roles of family members in the business',
            'Dividend and employment policies',
            'Rules for in-laws and next generation',
          ],
          href: '/legal-services',
        },
        {
          icon: 'contract',
          title: 'Shareholders',
          items: [
            'Shareholder agreements between family branches',
            'Share transfer and pre-emption rights',
            'Buy-out and exit mechanisms',
            'Board and decision-making rules',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'shield',
          title: 'Succession & wills',
          items: [
            'Succession planning for owners',
            'Wills for UAE assets',
            'Estate and inheritance procedures',
            'Guardianship planning for minors',
          ],
          href: '/legal-services',
        },
        {
          icon: 'building',
          title: 'Holding structures',
          items: [
            'Holding company setup',
            'Separating business and personal assets',
            'Restructuring group companies',
            'Real estate holding vehicles',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'scale',
          title: 'Dispute prevention',
          items: [
            'Mediation between family members',
            'Shareholder dispute resolution',
            'Arbitration clauses for the family',
            'Support in court cases when needed',
          ],
          href: '/legal-services',
        },
        {
          icon: 'chart',
          title: 'Finance & residency',
          items: [
            'Corporate tax for group companies',
            'Group accounting and reporting',
            'Golden visa for family members',
            'Powers of attorney across the family',
          ],
          href: '/golden-visa-dubai',
        },
      ],
      risksTitle: 'Where family businesses usually face risk',
      risks: [
        { title: 'No written rules', text: 'Without a charter or shareholder agreement, disagreements between family branches have no clear way out.' },
        { title: 'Unplanned succession', text: 'When an owner passes away without a plan, shares, bank accounts and decisions can be frozen.' },
        { title: 'Mixed assets', text: 'Business and personal assets held together expose the family wealth to business risks.' },
        { title: 'Silent tensions', text: 'Unspoken disputes over roles and dividends often grow into court cases between relatives.' },
      ],
      faqs: [
        { question: 'Can you prepare a family charter or shareholder agreement?', answer: 'Yes. We work with the family to agree clear rules on ownership, management, dividends and exits, then put them in writing.' },
        { question: 'Do you help with wills and succession for UAE assets?', answer: 'Yes. We help owners plan succession and prepare wills and estate procedures for assets in the UAE.' },
        { question: 'Is our information kept confidential?', answer: 'Yes. Family matters are handled with strict confidentiality and only by the team assigned to your file.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Contact us on WhatsApp for a confidential discussion and quote.' },
      ],
      whatsappText: 'Hello Almahy, I would like a confidential discussion about our family business.',
    },
    ar: {
      name: 'الشركات العائلية والثروات الخاصة',
      shortName: 'الشركات العائلية',
      audience: 'للمجموعات العائلية والمؤسسين والعائلات أصحاب الثروات',
      seoTitle: 'خدمات قانونية للشركات العائلية في دبي | الماحي',
      seoDescription:
        'دعم قانوني للشركات العائلية والثروات الخاصة في دبي: ميثاق العائلة، اتفاقيات المساهمين، التخطيط لانتقال الملكية، الوصايا والتركات، الشركات القابضة والوقاية من النزاعات. عرض سري عبر واتساب.',
      heroTitle: 'احمِ الشركة، والعائلة التي تقف خلفها',
      heroIntro:
        'تُبنى الشركات العائلية على مدى عقود، وقد يعرضها للخطر نزاع واحد أو انتقال ملكية غير مخطط. يساعد الماحي العائلات على وضع قواعد واضحة للملكية والإدارة، والتخطيط للجيل القادم، وإبقاء ثرواتها منظمة ومحمية.',
      cardSummary: 'ميثاق العائلة، اتفاقيات المساهمين، انتقال الملكية، الوصايا والشركات القابضة.',
      dashboardTitle: 'لوحة الشركة العائلية',
      dashboardIntro: 'تخطيط قانوني طويل المدى للعائلة والشركة والثروة.',
      desks: [
        {
          icon: 'people',
          title: 'حوكمة العائلة',
          items: [
            'ميثاق العائلة وقواعد مجلس العائلة',
            'أدوار أفراد العائلة في الشركة',
            'سياسات توزيع الأرباح والتوظيف',
            'قواعد الأصهار والجيل القادم',
          ],
          href: '/legal-services',
        },
        {
          icon: 'contract',
          title: 'المساهمون',
          items: [
            'اتفاقيات المساهمين بين فروع العائلة',
            'نقل الحصص وحق الأولوية',
            'آليات الشراء والتخارج',
            'قواعد مجلس الإدارة واتخاذ القرار',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'shield',
          title: 'انتقال الملكية والوصايا',
          items: [
            'التخطيط لانتقال الملكية',
            'الوصايا للأصول في الإمارات',
            'إجراءات التركات والإرث',
            'التخطيط للولاية على القاصرين',
          ],
          href: '/legal-services',
        },
        {
          icon: 'building',
          title: 'الهياكل القابضة',
          items: [
            'تأسيس الشركة القابضة',
            'فصل أصول الشركة عن الأصول الشخصية',
            'إعادة هيكلة شركات المجموعة',
            'شركات تملك العقارات',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'scale',
          title: 'الوقاية من النزاعات',
          items: [
            'الوساطة بين أفراد العائلة',
            'حل نزاعات المساهمين',
            'بنود التحكيم للعائلة',
            'الدعم في القضايا عند الحاجة',
          ],
          href: '/legal-services',
        },
        {
          icon: 'chart',
          title: 'المالية والإقامة',
          items: [
            'ضريبة الشركات لمجموعة الشركات',
            'المحاسبة والتقارير الموحدة',
            'الإقامة الذهبية لأفراد العائلة',
            'التوكيلات بين أفراد العائلة',
          ],
          href: '/golden-visa-dubai',
        },
      ],
      risksTitle: 'أين تواجه الشركات العائلية المخاطر عادة',
      risks: [
        { title: 'غياب القواعد المكتوبة', text: 'بدون ميثاق أو اتفاقية مساهمين لا يوجد مخرج واضح للخلافات بين فروع العائلة.' },
        { title: 'انتقال ملكية غير مخطط', text: 'عند وفاة المالك دون خطة قد تتجمد الحصص والحسابات البنكية والقرارات.' },
        { title: 'خلط الأصول', text: 'جمع أصول الشركة والأصول الشخصية معًا يعرض ثروة العائلة لمخاطر النشاط.' },
        { title: 'توترات صامتة', text: 'الخلافات غير المعلنة حول الأدوار والأرباح تتحول غالبًا إلى قضايا بين الأقارب.' },
      ],
      faqs: [
        { question: 'هل تجهزون ميثاق العائلة أو اتفاقية المساهمين؟', answer: 'نعم. نعمل مع العائلة للاتفاق على قواعد واضحة للملكية والإدارة والأرباح والتخارج، ثم نوثقها كتابيًا.' },
        { question: 'هل تساعدون في الوصايا وانتقال الملكية للأصول في الإمارات؟', answer: 'نعم. نساعد الملاك في التخطيط لانتقال الملكية وإعداد الوصايا وإجراءات التركات للأصول في الإمارات.' },
        { question: 'هل تبقى معلوماتنا سرية؟', answer: 'نعم. نتعامل مع شؤون العائلة بسرية تامة، ولا يطلع عليها إلا الفريق المكلف بملفك.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. تواصل معنا عبر واتساب لنقاش سري وعرض سعر.' },
      ],
      whatsappText: 'مرحبًا الماحي، أرغب في نقاش سري بخصوص شركتنا العائلية.',
    },
  },

  // --------------------------------------------------------- FOREIGN INVESTORS
  {
    slug: 'foreign-investors',
    icon: 'stamp',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1600&h=900&fit=crop',
    fallbackImage: FALLBACK_HERO,
    logoKeys: [],
    en: {
      name: 'Foreign Investors & Companies Entering the UAE',
      shortName: 'Foreign investors',
      audience: 'For foreign investors, entrepreneurs and companies expanding into the UAE',
      seoTitle: 'Legal Services for Foreign Investors in Dubai & UAE | Almahy',
      seoDescription:
        'Legal and corporate support for foreign investors entering the UAE: mainland or free zone setup, commercial agency, partner agreements, golden visa, bank account support, attestation and tax registration. Quote via WhatsApp.',
      heroTitle: 'Your first step into the UAE, done right',
      heroIntro:
        'Entering the UAE means choosing the right structure, partners and licences from day one. Almahy guides foreign investors and companies from the first question to an operating company, with residency, contracts and compliance in place.',
      cardSummary: 'Mainland or free zone setup, partners, commercial agency, golden visa and compliance.',
      dashboardTitle: 'Investor dashboard',
      dashboardIntro: 'Everything you need to set up, settle and operate in the UAE.',
      desks: [
        {
          icon: 'building',
          title: 'Market entry',
          items: [
            'Choosing mainland or free zone',
            'Company formation and licensing',
            'Branch of a foreign company',
            'Office and virtual office solutions',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'contract',
          title: 'Partners & agents',
          items: [
            'Shareholder and joint venture agreements',
            'Commercial agency and distribution agreements',
            'Local partner and service agent arrangements',
            'Due diligence on UAE partners',
          ],
          href: '/legal-services',
        },
        {
          icon: 'stamp',
          title: 'Residency',
          items: [
            'Golden visa for investors and entrepreneurs',
            'Investor and partner visas',
            'Family sponsorship',
            'Emirates ID and PRO coordination',
          ],
          href: '/golden-visa-dubai',
        },
        {
          icon: 'licence',
          title: 'Documents',
          items: [
            'Attestation of foreign documents',
            'Powers of attorney and notarisation',
            'Legal translation',
            'Board resolutions for the UAE entity',
          ],
          href: '/notary-public-services',
        },
        {
          icon: 'chart',
          title: 'Tax & accounting',
          items: [
            'Corporate tax and VAT registration',
            'Bookkeeping and financial statements',
            'Economic substance and UBO filings',
            'Audit coordination',
          ],
          href: '/accounting-services',
        },
        {
          icon: 'shield',
          title: 'Protection',
          items: [
            'Trademark registration in the UAE',
            'Employment contracts for your first hires',
            'Commercial contract templates',
            'Dispute support if things go wrong',
          ],
          href: '/trademark-registration-uae',
        },
      ],
      risksTitle: 'Where new investors usually go wrong',
      risks: [
        { title: 'Wrong structure', text: 'Choosing a free zone or mainland licence that does not match your clients limits where you can trade.' },
        { title: 'Unprotected partner deals', text: 'Side agreements with local partners that are not properly documented create serious ownership risk.' },
        { title: 'Missed registrations', text: 'Late corporate tax, VAT or UBO registration leads to penalties in the first year.' },
        { title: 'Brand left unregistered', text: 'A brand that is famous abroad can still be registered by someone else in the UAE.' },
      ],
      faqs: [
        { question: 'Should I choose mainland or a free zone?', answer: 'It depends on your clients, activity and office needs. We compare the options for your case before you apply.' },
        { question: 'Can you help with the golden visa?', answer: 'Yes. We check your eligibility as an investor or entrepreneur and handle the application steps.' },
        { question: 'Can you work with our lawyers or advisers abroad?', answer: 'Yes. We regularly coordinate with foreign advisers and partner offices to handle documents and cross-border questions.' },
        { question: 'How much does it cost?', answer: 'We do not publish prices. Tell us about your plans on WhatsApp and we will send a clear quote.' },
      ],
      whatsappText: 'Hello Almahy, I am a foreign investor planning to set up in the UAE.',
    },
    ar: {
      name: 'المستثمرون الأجانب والشركات الداخلة إلى الإمارات',
      shortName: 'المستثمرون الأجانب',
      audience: 'للمستثمرين الأجانب ورواد الأعمال والشركات التي تتوسع في الإمارات',
      seoTitle: 'خدمات قانونية للمستثمرين الأجانب في دبي والإمارات | الماحي',
      seoDescription:
        'دعم قانوني ومؤسسي للمستثمرين الأجانب الداخلين إلى الإمارات: التأسيس في البر الرئيسي أو المنطقة الحرة، الوكالات التجارية، اتفاقيات الشركاء، الإقامة الذهبية، التصديقات والتسجيل الضريبي. اطلب عرض السعر عبر واتساب.',
      heroTitle: 'خطوتك الأولى في الإمارات، بالشكل الصحيح',
      heroIntro:
        'الدخول إلى الإمارات يعني اختيار الهيكل والشركاء والرخص الصحيحة من اليوم الأول. يرافق الماحي المستثمرين والشركات الأجنبية من أول سؤال حتى تشغيل الشركة، مع ترتيب الإقامة والعقود والامتثال.',
      cardSummary: 'التأسيس في البر الرئيسي أو المنطقة الحرة، الشركاء، الوكالات، الإقامة الذهبية والامتثال.',
      dashboardTitle: 'لوحة المستثمر',
      dashboardIntro: 'كل ما تحتاجه للتأسيس والاستقرار والعمل في الإمارات.',
      desks: [
        {
          icon: 'building',
          title: 'دخول السوق',
          items: [
            'الاختيار بين البر الرئيسي والمنطقة الحرة',
            'تأسيس الشركة والترخيص',
            'فرع لشركة أجنبية',
            'حلول المكاتب والمكاتب الافتراضية',
          ],
          href: '/corporate-services',
        },
        {
          icon: 'contract',
          title: 'الشركاء والوكلاء',
          items: [
            'اتفاقيات المساهمين والمشاريع المشتركة',
            'اتفاقيات الوكالة التجارية والتوزيع',
            'ترتيبات الشريك المحلي ووكيل الخدمات',
            'الفحص النافي للجهالة للشركاء في الإمارات',
          ],
          href: '/legal-services',
        },
        {
          icon: 'stamp',
          title: 'الإقامة',
          items: [
            'الإقامة الذهبية للمستثمرين ورواد الأعمال',
            'تأشيرات المستثمرين والشركاء',
            'كفالة العائلة',
            'الهوية الإماراتية وخدمات المعقب',
          ],
          href: '/golden-visa-dubai',
        },
        {
          icon: 'licence',
          title: 'المستندات',
          items: [
            'تصديق المستندات الأجنبية',
            'التوكيلات والتوثيق',
            'الترجمة القانونية',
            'قرارات مجلس الإدارة للكيان في الإمارات',
          ],
          href: '/notary-public-services',
        },
        {
          icon: 'chart',
          title: 'الضرائب والمحاسبة',
          items: [
            'التسجيل في ضريبة الشركات والقيمة المضافة',
            'مسك الدفاتر والقوائم المالية',
            'إقرارات المادة الاقتصادية والمستفيد الحقيقي',
            'تنسيق التدقيق',
          ],
          href: '/accounting-services',
        },
        {
          icon: 'shield',
          title: 'الحماية',
          items: [
            'تسجيل العلامة التجارية في الإمارات',
            'عقود عمل أول الموظفين',
            'نماذج العقود التجارية',
            'الدعم في النزاعات عند حدوثها',
          ],
          href: '/trademark-registration-uae',
        },
      ],
      risksTitle: 'أين يخطئ المستثمرون الجدد عادة',
      risks: [
        { title: 'هيكل غير مناسب', text: 'اختيار رخصة منطقة حرة أو بر رئيسي لا تناسب عملاءك يحد من الأماكن التي يمكنك العمل فيها.' },
        { title: 'صفقات شركاء غير محمية', text: 'الاتفاقيات الجانبية مع الشركاء المحليين غير الموثقة جيدًا تخلق خطرًا كبيرًا على الملكية.' },
        { title: 'تسجيلات فائتة', text: 'التأخر في تسجيل ضريبة الشركات أو القيمة المضافة أو المستفيد الحقيقي يؤدي إلى غرامات في السنة الأولى.' },
        { title: 'علامة غير مسجلة', text: 'العلامة المشهورة في الخارج يمكن أن يسجلها غيرك في الإمارات.' },
      ],
      faqs: [
        { question: 'هل أختار البر الرئيسي أم المنطقة الحرة؟', answer: 'يعتمد ذلك على عملائك ونشاطك واحتياجك للمكتب. نقارن الخيارات لحالتك قبل التقديم.' },
        { question: 'هل تساعدون في الإقامة الذهبية؟', answer: 'نعم. نتحقق من أهليتك كمستثمر أو رائد أعمال ونتولى خطوات الطلب.' },
        { question: 'هل تتعاونون مع محامينا أو مستشارينا في الخارج؟', answer: 'نعم. ننسق بانتظام مع المستشارين الأجانب والمكاتب الشريكة لإنجاز المستندات والمسائل العابرة للحدود.' },
        { question: 'كم التكلفة؟', answer: 'لا ننشر الأسعار. حدثنا عن خططك عبر واتساب وسنرسل لك عرضًا واضحًا.' },
      ],
      whatsappText: 'مرحبًا الماحي، أنا مستثمر أجنبي وأخطط للتأسيس في الإمارات.',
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
      'Sector-focused legal and corporate services in Dubai for clinics, contractors, developers, car showrooms, brokers, trading companies, restaurants, property managers, family businesses and foreign investors. Get a quote via WhatsApp.',
    explore: 'Open dashboard',
    focusEyebrow: 'Focus sectors',
    focusTitle: 'Sectors we know from the inside',
    moreTitle: 'More sectors we serve',
    stepsTitle: 'How we start working with you',
    steps: [
      { title: 'Free introductory call', text: 'Tell us about your business and what is worrying you today.' },
      { title: 'Legal health check', text: 'We review your key contracts, licences and open issues.' },
      { title: 'Clear plan and quote', text: 'You receive priorities and a private quote via WhatsApp or email.' },
      { title: 'Ongoing support', text: 'One team on call through a monthly retainer or per matter.' },
    ],
    otherIndustry: 'Your industry is not listed?',
    otherIndustryText:
      'We also support logistics, hospitality, education, technology and many other sectors. Message us and we will tell you how we can help.',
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
      'خدمات قانونية ومؤسسية متخصصة في دبي للعيادات والمقاولات والمطورين العقاريين ومعارض السيارات والوسطاء الماليين وشركات التجارة والمطاعم وإدارة العقارات والشركات العائلية والمستثمرين الأجانب. اطلب عرض السعر عبر واتساب.',
    explore: 'افتح اللوحة',
    focusEyebrow: 'قطاعات التركيز',
    focusTitle: 'قطاعات نعرفها من الداخل',
    moreTitle: 'قطاعات أخرى نخدمها',
    stepsTitle: 'كيف نبدأ العمل معك',
    steps: [
      { title: 'مكالمة تعارف مجانية', text: 'حدثنا عن نشاطك وما يقلقك اليوم.' },
      { title: 'فحص قانوني شامل', text: 'نراجع أهم عقودك ورخصك والقضايا المفتوحة.' },
      { title: 'خطة واضحة وعرض سعر', text: 'تستلم الأولويات وعرض سعر خاص عبر واتساب أو البريد.' },
      { title: 'دعم مستمر', text: 'فريق واحد معك باشتراك شهري أو حسب كل ملف.' },
    ],
    otherIndustry: 'قطاعك غير موجود؟',
    otherIndustryText:
      'ندعم أيضًا الخدمات اللوجستية والضيافة والتعليم والتكنولوجيا وقطاعات أخرى كثيرة. راسلنا وسنخبرك كيف يمكننا المساعدة.',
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

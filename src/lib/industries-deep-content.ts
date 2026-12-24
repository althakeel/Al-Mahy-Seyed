import type { Locale } from '@/lib/translations';

/**
 * In-depth content for the focus sectors: the sector's business cycle with the
 * legal touchpoints at each stage, collection and enforcement tools, legal
 * notices, a contract library, dispute forums and the regulatory framework.
 *
 * Regulatory references checked December 2026:
 * - UAE Civil Code, Federal Decree-Law No. 25 of 2025 (in force 1 June 2026)
 * - Civil Procedure Law, Federal Decree-Law No. 42 of 2022 (payment orders)
 * - Capital Market Authority (formerly SCA), Federal Laws No. 32 and 33 of 2025 (1 January 2026)
 * - Central Bank law, Federal Decree-Law No. 6 of 2025 (in force 16 September 2025)
 * - Medical Liability, Federal Decree-Law No. 4 of 2016 as amended
 * - Dubai Law No. 13 of 2008 as amended by Law No. 19 of 2017; Dubai Law No. 8 of 2007 (escrow)
 */

export type DeepCopy = {
  cycleTitle: string;
  cycleIntro: string;
  cycle: Array<{ stage: string; items: string[] }>;
  recoveryTitle: string;
  recovery: Array<{ title: string; text: string }>;
  notices: string[];
  contracts: string[];
  forums: Array<{ name: string; text: string }>;
  laws: Array<{ name: string; text: string }>;
};

export const DEEP_LABELS = {
  en: {
    cycleEyebrow: 'Your business cycle',
    recoveryEyebrow: 'Collections & enforcement',
    noticesTitle: 'Legal notices we prepare',
    contractsTitle: 'Contract library',
    forumsTitle: 'Where disputes are resolved',
    lawsTitle: 'Regulatory framework we work with',
    litigationNote:
      'Litigation support covers case strategy, the case file and legal memoranda, expert reports and follow-up through judgment and execution. Court appearance is handled by licensed advocates where the law requires it.',
    lawsNote: 'Laws and regulators listed as in force in December 2026. We confirm the current rules for every file.',
  },
  ar: {
    cycleEyebrow: 'دورة عملك',
    recoveryEyebrow: 'التحصيل والتنفيذ',
    noticesTitle: 'الإنذارات القانونية التي نجهزها',
    contractsTitle: 'مكتبة العقود',
    forumsTitle: 'أين تُحل النزاعات',
    lawsTitle: 'الإطار التنظيمي الذي نعمل به',
    litigationNote:
      'يشمل دعم التقاضي وضع استراتيجية القضية وإعداد ملف الدعوى والمذكرات القانونية وتقارير الخبرة والمتابعة حتى الحكم والتنفيذ، ويتولى الحضور أمام المحاكم محامون مرخصون حيث يشترط القانون ذلك.',
    lawsNote: 'القوانين والجهات المذكورة سارية حتى ديسمبر 2026، ونتحقق من القواعد الحالية في كل ملف.',
  },
} as const;

const DEEP: Record<string, { en: DeepCopy; ar: DeepCopy }> = {
  // ------------------------------------------------------------------ CLINICS
  'clinics-healthcare': {
    en: {
      cycleTitle: 'The legal side of every stage of your clinic',
      cycleIntro: 'From the first licence to the day you sell or add a branch, these are the legal touchpoints we handle.',
      cycle: [
        { stage: 'Opening', items: ['Company and trade licence', 'Health facility licensing file (DHA, DoH or MOHAP)', 'Premises lease and fit-out terms'] },
        { stage: 'Team', items: ['Doctor licensing and privileging support', 'Employment and revenue-share contracts', 'Malpractice insurance for practitioners'] },
        { stage: 'Patients', items: ['Consent forms per specialty', 'Patient rights and complaints policy', 'Medical records and data privacy'] },
        { stage: 'Revenue', items: ['Insurer and TPA provider agreements', 'Claim rejections and resubmissions', 'Self-pay patient collections'] },
        { stage: 'Growth', items: ['New branch or specialty', 'Partner entry, exit or sale', 'Franchise and management agreements'] },
      ],
      recoveryTitle: 'How we recover what the clinic is owed',
      recovery: [
        { title: 'Formal legal notice', text: 'A clear demand to the patient, company client or insurer, often enough to settle without a case.' },
        { title: 'Payment order', text: 'For documented debts, a fast-track payment order under the Civil Procedure Law instead of a full lawsuit.' },
        { title: 'Bounced cheques', text: 'A returned cheque is an enforceable instrument and can go directly to execution.' },
        { title: 'Insurer disputes', text: 'Review of the provider agreement, rejection reasons and escalation of unpaid claims.' },
      ],
      notices: [
        'Payment demand to patients and corporate clients',
        'Notice to insurers and TPAs for unpaid claims',
        'Notice to a departing doctor (non-compete, patient files)',
        'Notice to landlords and suppliers for breach',
        'Response to a patient complaint or claim letter',
      ],
      contracts: [
        'Doctor employment contract',
        'Revenue-share and visiting consultant agreement',
        'Partnership and shareholder agreement',
        'Insurance provider (network) agreement',
        'Medical equipment purchase and maintenance',
        'Clinic premises lease',
        'Laboratory and radiology outsourcing',
        'Patient consent and financial consent forms',
        'Marketing, social media and influencer agreement',
        'Non-disclosure and patient data agreement',
      ],
      forums: [
        { name: 'Medical liability committees', text: 'Medical error claims are first reviewed by medical liability committees; their findings can now be challenged.' },
        { name: 'Health authority complaints', text: 'Patient complaints filed with DHA, DoH or MOHAP and responses to inspections.' },
        { name: 'Civil and commercial courts', text: 'Debt claims, contract disputes and compensation cases.' },
        { name: 'Labour disputes', text: 'Doctor and staff claims through MOHRE and the labour courts.' },
      ],
      laws: [
        { name: 'Medical Liability Law', text: 'Federal Decree-Law No. 4 of 2016 as amended, including mandatory malpractice insurance and the committee process.' },
        { name: 'Health authority licensing', text: 'DHA in Dubai, DoH in Abu Dhabi and MOHAP in the northern emirates license facilities and practitioners.' },
        { name: 'Health data', text: 'Federal rules on the use of health data and technology, including where patient data may be stored.' },
        { name: 'Health insurance', text: 'Emirate health insurance schemes and the provider agreements under them.' },
      ],
    },
    ar: {
      cycleTitle: 'الجانب القانوني في كل مرحلة من عمر عيادتك',
      cycleIntro: 'من أول رخصة حتى يوم بيع العيادة أو افتتاح فرع، هذه هي المحطات القانونية التي نتولاها.',
      cycle: [
        { stage: 'الافتتاح', items: ['تأسيس الشركة والرخصة التجارية', 'ملف ترخيص المنشأة الصحية (هيئة الصحة بدبي أو دائرة الصحة أو وزارة الصحة)', 'عقد إيجار المقر وشروط التجهيز'] },
        { stage: 'الفريق', items: ['دعم ترخيص الأطباء ومنح الامتيازات', 'عقود العمل وتقاسم الإيرادات', 'تأمين المسؤولية الطبية للممارسين'] },
        { stage: 'المرضى', items: ['نماذج موافقة لكل تخصص', 'سياسة حقوق المرضى والشكاوى', 'السجلات الطبية وخصوصية البيانات'] },
        { stage: 'الإيرادات', items: ['اتفاقيات شركات التأمين وإدارة المطالبات', 'رفض المطالبات وإعادة تقديمها', 'تحصيل مستحقات المرضى النقدية'] },
        { stage: 'التوسع', items: ['فرع أو تخصص جديد', 'دخول شريك أو خروجه أو بيع العيادة', 'اتفاقيات الامتياز والإدارة'] },
      ],
      recoveryTitle: 'كيف نسترد مستحقات العيادة',
      recovery: [
        { title: 'إنذار قانوني رسمي', text: 'مطالبة واضحة للمريض أو الشركة العميلة أو شركة التأمين، وكثيرًا ما تكفي للتسوية دون دعوى.' },
        { title: 'أمر الأداء', text: 'للديون الموثقة، طلب أمر أداء سريع وفق قانون الإجراءات المدنية بدلًا من دعوى كاملة.' },
        { title: 'الشيكات المرتجعة', text: 'الشيك المرتجع سند تنفيذي يمكن تقديمه مباشرة إلى التنفيذ.' },
        { title: 'نزاعات التأمين', text: 'مراجعة اتفاقية مقدم الخدمة وأسباب الرفض وتصعيد المطالبات غير المدفوعة.' },
      ],
      notices: [
        'مطالبة بالسداد للمرضى والشركات العميلة',
        'إنذار لشركات التأمين وإدارة المطالبات بالمستحقات',
        'إنذار لطبيب مغادر (عدم المنافسة وملفات المرضى)',
        'إنذار للمالك أو المورد بسبب الإخلال',
        'رد على شكوى أو مطالبة من مريض',
      ],
      contracts: [
        'عقد عمل طبيب',
        'اتفاقية تقاسم الإيرادات والطبيب الزائر',
        'اتفاقية الشراكة والمساهمين',
        'اتفاقية مقدم الخدمة مع شركة التأمين',
        'عقد شراء وصيانة الأجهزة الطبية',
        'عقد إيجار مقر العيادة',
        'عقود التعهيد للمختبر والأشعة',
        'نماذج الموافقة الطبية والمالية للمريض',
        'اتفاقية التسويق ووسائل التواصل والمؤثرين',
        'اتفاقية السرية وبيانات المرضى',
      ],
      forums: [
        { name: 'لجان المسؤولية الطبية', text: 'تُعرض مطالبات الخطأ الطبي أولًا على لجان المسؤولية الطبية، وأصبح الطعن على قراراتها ممكنًا.' },
        { name: 'شكاوى الجهات الصحية', text: 'شكاوى المرضى أمام هيئة الصحة بدبي أو دائرة الصحة أو وزارة الصحة والرد على التفتيش.' },
        { name: 'المحاكم المدنية والتجارية', text: 'دعاوى الديون ونزاعات العقود وقضايا التعويض.' },
        { name: 'نزاعات العمل', text: 'مطالبات الأطباء والموظفين أمام وزارة الموارد البشرية ومحاكم العمل.' },
      ],
      laws: [
        { name: 'قانون المسؤولية الطبية', text: 'المرسوم بقانون اتحادي رقم 4 لسنة 2016 وتعديلاته، ومنه التأمين الإلزامي ضد الأخطاء الطبية وإجراءات اللجان.' },
        { name: 'ترخيص الجهات الصحية', text: 'هيئة الصحة بدبي ودائرة الصحة بأبوظبي ووزارة الصحة ووقاية المجتمع في الإمارات الشمالية ترخص المنشآت والممارسين.' },
        { name: 'البيانات الصحية', text: 'القواعد الاتحادية لاستخدام البيانات والتقنية في المجال الصحي، ومنها أماكن حفظ بيانات المرضى.' },
        { name: 'التأمين الصحي', text: 'أنظمة التأمين الصحي في كل إمارة واتفاقيات مقدمي الخدمة المرتبطة بها.' },
      ],
    },
  },

  // ---------------------------------------------------------------- HOSPITALS
  'hospitals': {
    en: {
      cycleTitle: 'Legal support across the hospital’s operations',
      cycleIntro: 'Hospitals run many businesses at once. We organise the legal work around how a hospital actually operates.',
      cycle: [
        { stage: 'Establishment', items: ['Project company and investor structure', 'Hospital facility licence and accreditation file', 'Construction, equipment and design contracts'] },
        { stage: 'Medical staff', items: ['Consultant and specialist contracts', 'Clinical privileges and credentialing policies', 'Nursing and allied staff recruitment'] },
        { stage: 'Operations', items: ['Outsourcing (laboratory, catering, cleaning, security)', 'Pharmacy and medical supply agreements', 'Biomedical maintenance contracts'] },
        { stage: 'Payers', items: ['Insurer and TPA network agreements', 'Government and corporate client contracts', 'Claims, rejections and audits'] },
        { stage: 'Risk', items: ['Medical error incidents and committee files', 'Patient complaints and media risk', 'Data protection and cyber incidents'] },
      ],
      recoveryTitle: 'Hospital receivables, recovered with a process',
      recovery: [
        { title: 'Receivables triage', text: 'We sort insurer, corporate and self-pay debts and choose the fastest route for each.' },
        { title: 'Notices and settlement', text: 'Formal notices and negotiated payment plans for large accounts.' },
        { title: 'Payment orders and execution', text: 'Payment orders for documented debts and direct execution of bounced cheques and guarantees.' },
        { title: 'Insurer audits', text: 'Support when payers audit, reject or claw back claims under the network agreement.' },
      ],
      notices: [
        'Demand to insurers for rejected or delayed claims',
        'Demand to corporate clients and government payers',
        'Notice to suppliers and outsourcing contractors for breach',
        'Notice to consultants on contract breach or exit',
        'Formal response to patient complaints and claim letters',
      ],
      contracts: [
        'Consultant and specialist employment contract',
        'Clinical privileges and medical staff by-laws',
        'Insurer and TPA network agreement',
        'Corporate healthcare services agreement',
        'Outsourcing agreements (lab, imaging, catering, cleaning)',
        'Pharmaceutical and medical supply agreement',
        'Biomedical equipment purchase, lease and maintenance',
        'Hospital management and operation agreement',
        'Medical tourism and referral agreements',
        'Data processing and health information agreements',
      ],
      forums: [
        { name: 'Medical liability committees', text: 'Expert committees review alleged medical errors; their findings can be challenged before the courts.' },
        { name: 'Health authorities', text: 'Licensing, inspections, patient complaints and disciplinary matters before DHA, DoH or MOHAP.' },
        { name: 'Courts and arbitration', text: 'Payer, supplier and construction disputes, often under arbitration clauses.' },
        { name: 'Labour disputes', text: 'Consultant and staff claims through MOHRE and the labour courts.' },
      ],
      laws: [
        { name: 'Medical Liability Law', text: 'Federal Decree-Law No. 4 of 2016 as amended, covering duties of facilities, mandatory insurance and committees.' },
        { name: 'Private health facilities', text: 'Federal and emirate rules on licensing private hospitals and their medical staff.' },
        { name: 'Health data', text: 'Federal rules on health data and technology, alongside the UAE data protection law.' },
        { name: 'UAE Civil Code', text: 'Federal Decree-Law No. 25 of 2025, in force since 1 June 2026, governing contracts and liability.' },
      ],
    },
    ar: {
      cycleTitle: 'دعم قانوني لكل عمليات المستشفى',
      cycleIntro: 'المستشفى يدير أنشطة كثيرة في وقت واحد، لذلك ننظم العمل القانوني حسب طريقة تشغيل المستشفى فعليًا.',
      cycle: [
        { stage: 'التأسيس', items: ['شركة المشروع وهيكل المستثمرين', 'ملف ترخيص المستشفى والاعتماد', 'عقود الإنشاء والأجهزة والتصميم'] },
        { stage: 'الطاقم الطبي', items: ['عقود الاستشاريين والأخصائيين', 'سياسات الامتيازات السريرية والاعتماد المهني', 'توظيف التمريض والمهن الصحية المساندة'] },
        { stage: 'التشغيل', items: ['عقود التعهيد (المختبر والتغذية والنظافة والأمن)', 'اتفاقيات الصيدلية والمستلزمات الطبية', 'عقود صيانة الأجهزة الطبية'] },
        { stage: 'الجهات الدافعة', items: ['اتفاقيات شبكات التأمين وإدارة المطالبات', 'عقود الجهات الحكومية والشركات', 'المطالبات والرفض والتدقيق'] },
        { stage: 'المخاطر', items: ['حوادث الأخطاء الطبية وملفات اللجان', 'شكاوى المرضى والمخاطر الإعلامية', 'حماية البيانات والحوادث السيبرانية'] },
      ],
      recoveryTitle: 'تحصيل مستحقات المستشفى بإجراءات منظمة',
      recovery: [
        { title: 'فرز المستحقات', text: 'نفرز ديون التأمين والشركات والمرضى النقديين ونختار أسرع طريق لكل منها.' },
        { title: 'الإنذارات والتسوية', text: 'إنذارات رسمية وخطط سداد متفق عليها للحسابات الكبيرة.' },
        { title: 'أوامر الأداء والتنفيذ', text: 'أوامر أداء للديون الموثقة، وتنفيذ مباشر للشيكات المرتجعة والضمانات.' },
        { title: 'تدقيق شركات التأمين', text: 'الدعم عندما تدقق الجهات الدافعة المطالبات أو ترفضها أو تسترد مبالغ وفق اتفاقية الشبكة.' },
      ],
      notices: [
        'مطالبة شركات التأمين بالمطالبات المرفوضة أو المتأخرة',
        'مطالبة الشركات العميلة والجهات الحكومية',
        'إنذار الموردين ومقاولي التعهيد بسبب الإخلال',
        'إنذار الاستشاريين عند الإخلال بالعقد أو المغادرة',
        'رد رسمي على شكاوى ومطالبات المرضى',
      ],
      contracts: [
        'عقد عمل استشاري وأخصائي',
        'لائحة الامتيازات السريرية والطاقم الطبي',
        'اتفاقية شبكة التأمين وإدارة المطالبات',
        'اتفاقية خدمات الرعاية الصحية للشركات',
        'عقود التعهيد (المختبر والأشعة والتغذية والنظافة)',
        'اتفاقية توريد الأدوية والمستلزمات الطبية',
        'شراء وتأجير وصيانة الأجهزة الطبية',
        'اتفاقية إدارة وتشغيل المستشفى',
        'اتفاقيات السياحة العلاجية والإحالة',
        'اتفاقيات معالجة البيانات والمعلومات الصحية',
      ],
      forums: [
        { name: 'لجان المسؤولية الطبية', text: 'لجان فنية تراجع الأخطاء الطبية المدعاة، ويمكن الطعن على قراراتها أمام المحاكم.' },
        { name: 'الجهات الصحية', text: 'الترخيص والتفتيش وشكاوى المرضى والمسائل التأديبية أمام هيئة الصحة أو دائرة الصحة أو الوزارة.' },
        { name: 'المحاكم والتحكيم', text: 'نزاعات الجهات الدافعة والموردين والإنشاءات، وكثير منها بشرط تحكيم.' },
        { name: 'نزاعات العمل', text: 'مطالبات الاستشاريين والموظفين أمام وزارة الموارد البشرية ومحاكم العمل.' },
      ],
      laws: [
        { name: 'قانون المسؤولية الطبية', text: 'المرسوم بقانون اتحادي رقم 4 لسنة 2016 وتعديلاته، ويشمل التزامات المنشآت والتأمين الإلزامي واللجان.' },
        { name: 'المنشآت الصحية الخاصة', text: 'القواعد الاتحادية والمحلية لترخيص المستشفيات الخاصة وطواقمها الطبية.' },
        { name: 'البيانات الصحية', text: 'القواعد الاتحادية للبيانات والتقنية الصحية إلى جانب قانون حماية البيانات الشخصية.' },
        { name: 'القانون المدني الإماراتي', text: 'المرسوم بقانون اتحادي رقم 25 لسنة 2025، الساري منذ 1 يونيو 2026، وينظم العقود والمسؤولية.' },
      ],
    },
  },

  // -------------------------------------------------------------- CONTRACTING
  'contracting-construction': {
    en: {
      cycleTitle: 'From tender to final account, step by step',
      cycleIntro: 'Most construction losses are decided by paperwork. We support you at each stage of the project.',
      cycle: [
        { stage: 'Tender', items: ['Tender conditions and qualifications', 'Bid bond terms', 'Risk summary of the draft contract'] },
        { stage: 'Contract', items: ['Main contract or FIDIC-based negotiation', 'Advance payment and performance bonds', 'Subcontract and supply terms passed down'] },
        { stage: 'Execution', items: ['Notices for variations, delays and defects in employer materials', 'Interim payment applications', 'Site labour and safety compliance'] },
        { stage: 'Completion', items: ['Taking over and snag lists', 'Retention release', 'Final account and claims'] },
        { stage: 'After handover', items: ['Defects liability period', 'Decennial liability exposure', 'Recourse against subcontractors'] },
      ],
      recoveryTitle: 'Getting paid on construction projects',
      recovery: [
        { title: 'Payment notices', text: 'Formal notices for overdue interim payments, retention and final accounts, issued on time and in the right form.' },
        { title: 'Payment orders', text: 'For certified or acknowledged amounts, a payment order can be faster than a full case.' },
        { title: 'Cheques and guarantees', text: 'Direct execution of returned cheques, and action against unfair bond calls.' },
        { title: 'Claims and arbitration', text: 'Variation, delay and disruption claims prepared with expert support for court or arbitration.' },
      ],
      notices: [
        'Notice of variation and request for instruction',
        'Notice of delay and extension of time claim',
        'Immediate notice of defects in employer-supplied materials',
        'Payment demand for interim certificates and retention',
        'Suspension or termination notice',
        'Notice to a subcontractor for delay or defective work',
      ],
      contracts: [
        'Main construction contract (including FIDIC-based)',
        'Design and build contract',
        'Subcontract (domestic and nominated)',
        'Supply and install agreement',
        'Joint venture and consortium agreement',
        'Equipment rental agreement',
        'Labour supply agreement',
        'Performance, advance payment and retention bonds',
        'Settlement and final account agreement',
        'Maintenance contract after handover',
      ],
      forums: [
        { name: 'Arbitration', text: 'Most large construction contracts refer disputes to arbitration, often at the Dubai International Arbitration Centre.' },
        { name: 'Commercial courts', text: 'Payment claims, bond disputes and smaller contracts without arbitration clauses.' },
        { name: 'Engineering expertise', text: 'Court-appointed or party engineering experts on delay, quantities and defects.' },
        { name: 'Labour disputes', text: 'Workforce claims through MOHRE and the labour courts.' },
      ],
      laws: [
        { name: 'UAE Civil Code', text: 'Federal Decree-Law No. 25 of 2025, in force since 1 June 2026. It governs muqawala contracts, notice duties and termination.' },
        { name: 'Decennial liability', text: 'Contractor and engineer remain jointly liable for ten years for collapse and structural defects; this cannot be excluded by contract.' },
        { name: 'Civil Procedure Law', text: 'Federal Decree-Law No. 42 of 2022, including payment orders and interim measures.' },
        { name: 'Licensing', text: 'Contractor classification and permits from the municipality or free zone authority.' },
      ],
    },
    ar: {
      cycleTitle: 'من المناقصة حتى الحساب الختامي، خطوة بخطوة',
      cycleIntro: 'معظم خسائر المقاولات تحسمها المستندات، لذلك ندعمك في كل مرحلة من المشروع.',
      cycle: [
        { stage: 'المناقصة', items: ['شروط المناقصة والتأهيل', 'شروط ضمان العطاء', 'ملخص مخاطر مسودة العقد'] },
        { stage: 'العقد', items: ['التفاوض على العقد الرئيسي أو عقود فيديك', 'ضمانات الدفعة المقدمة وحسن التنفيذ', 'نقل الشروط إلى عقود الباطن والتوريد'] },
        { stage: 'التنفيذ', items: ['إخطارات الأوامر التغييرية والتأخير وعيوب مواد المالك', 'طلبات الدفعات المرحلية', 'الامتثال لعمالة الموقع والسلامة'] },
        { stage: 'الإنجاز', items: ['الاستلام وقوائم الملاحظات', 'الإفراج عن المحتجزات', 'الحساب الختامي والمطالبات'] },
        { stage: 'بعد التسليم', items: ['فترة ضمان العيوب', 'مخاطر المسؤولية العشرية', 'الرجوع على المقاولين من الباطن'] },
      ],
      recoveryTitle: 'كيف تحصل على مستحقاتك في مشاريع المقاولات',
      recovery: [
        { title: 'إخطارات الدفع', text: 'إخطارات رسمية للدفعات المرحلية المتأخرة والمحتجزات والحساب الختامي، في وقتها وبالشكل الصحيح.' },
        { title: 'أوامر الأداء', text: 'للمبالغ المعتمدة أو المقر بها، قد يكون أمر الأداء أسرع من الدعوى الكاملة.' },
        { title: 'الشيكات والضمانات', text: 'التنفيذ المباشر للشيكات المرتجعة، والتصدي لتسييل الضمانات غير المبرر.' },
        { title: 'المطالبات والتحكيم', text: 'مطالبات التغيير والتأخير والإرباك بدعم الخبرة الفنية أمام المحكمة أو التحكيم.' },
      ],
      notices: [
        'إخطار بأمر تغييري وطلب تعليمات',
        'إخطار بالتأخير ومطالبة بتمديد المدة',
        'إخطار فوري بعيوب المواد الموردة من المالك',
        'مطالبة بالدفعات المرحلية والمحتجزات',
        'إخطار بالتعليق أو الإنهاء',
        'إنذار لمقاول الباطن بسبب التأخير أو العمل المعيب',
      ],
      contracts: [
        'عقد المقاولة الرئيسي (ومنه عقود فيديك)',
        'عقد التصميم والتنفيذ',
        'عقد المقاولة من الباطن (المحلي والمسمى)',
        'اتفاقية التوريد والتركيب',
        'اتفاقية المشروع المشترك والتحالف',
        'عقد تأجير المعدات',
        'اتفاقية توريد العمالة',
        'ضمانات حسن التنفيذ والدفعة المقدمة والمحتجزات',
        'اتفاقية التسوية والحساب الختامي',
        'عقد الصيانة بعد التسليم',
      ],
      forums: [
        { name: 'التحكيم', text: 'تحيل معظم عقود المقاولات الكبيرة نزاعاتها إلى التحكيم، وغالبًا أمام مركز دبي للتحكيم الدولي.' },
        { name: 'المحاكم التجارية', text: 'مطالبات الدفع ونزاعات الضمانات والعقود الأصغر دون شرط تحكيم.' },
        { name: 'الخبرة الهندسية', text: 'خبراء هندسيون تعينهم المحكمة أو الأطراف في التأخير والكميات والعيوب.' },
        { name: 'نزاعات العمل', text: 'مطالبات العمالة أمام وزارة الموارد البشرية ومحاكم العمل.' },
      ],
      laws: [
        { name: 'القانون المدني الإماراتي', text: 'المرسوم بقانون اتحادي رقم 25 لسنة 2025، الساري منذ 1 يونيو 2026، وينظم عقد المقاولة وواجبات الإخطار والإنهاء.' },
        { name: 'المسؤولية العشرية', text: 'يبقى المقاول والمهندس مسؤولين بالتضامن عشر سنوات عن التهدم والعيوب الإنشائية، ولا يجوز استبعادها بالعقد.' },
        { name: 'قانون الإجراءات المدنية', text: 'المرسوم بقانون اتحادي رقم 42 لسنة 2022، ومنه أوامر الأداء والإجراءات الوقتية.' },
        { name: 'الترخيص', text: 'تصنيف المقاولين والتصاريح من البلدية أو سلطة المنطقة الحرة.' },
      ],
    },
  },

  // --------------------------------------------------------------- DEVELOPERS
  'real-estate-developers': {
    en: {
      cycleTitle: 'The development cycle, legally covered',
      cycleIntro: 'Each phase of a project brings its own regulator, counterparties and documents.',
      cycle: [
        { stage: 'Land & structure', items: ['Land acquisition or joint development', 'Project company and investor agreements', 'Financing and security documents'] },
        { stage: 'Registration', items: ['Developer and project registration with the land department', 'Escrow account opening and trust agreement', 'Approval of marketing and sales materials'] },
        { stage: 'Sales', items: ['Reservation forms and SPAs', 'Interim registration of off-plan sales', 'Broker agreements and commissions'] },
        { stage: 'Construction', items: ['Main contractor and consultant contracts', 'Progress certification for escrow releases', 'Delay management and buyer communication'] },
        { stage: 'Handover', items: ['Completion and title transfer', 'Defects and service charge set-up', 'Owners association and community rules'] },
      ],
      recoveryTitle: 'Handling buyer defaults the correct way',
      recovery: [
        { title: 'Default notice', text: 'The statutory notice through the land department process, giving the buyer the legal period to pay.' },
        { title: 'Termination options', text: 'The developer’s options depend on how much of the project is complete and how much the buyer has paid.' },
        { title: 'Recovery of balances', text: 'Payment orders and claims for amounts due after handover, including service charges.' },
        { title: 'Settlements and resale', text: 'Negotiated settlements, unit transfers or resale to limit vacancy and losses.' },
      ],
      notices: [
        'Default notice to off-plan buyers',
        'Handover and completion notice',
        'Service charge demand',
        'Notice to the main contractor for delay or defects',
        'Response to buyer claims for delay or changes',
      ],
      contracts: [
        'Sale and purchase agreement (off-plan and ready)',
        'Reservation form and payment plan',
        'Joint development and land owner agreement',
        'Escrow (trust) account agreement',
        'Main contractor and project consultant agreements',
        'Broker and sales agency agreement',
        'Project finance and security documents',
        'Jointly owned property declaration and community rules',
        'Facilities management agreement',
        'Lease and rental management agreements',
      ],
      forums: [
        { name: 'Land department process', text: 'Default and termination procedures for off-plan sales follow the land department route.' },
        { name: 'Real estate courts', text: 'Buyer and developer disputes over delay, changes and refunds.' },
        { name: 'Arbitration', text: 'Contractor and consultant disputes under construction contracts.' },
        { name: 'Rental disputes', text: 'Disputes over leased units through the rental dispute committee.' },
      ],
      laws: [
        { name: 'Interim Real Property Register', text: 'Dubai Law No. 13 of 2008 as amended by Law No. 19 of 2017, setting the off-plan default and termination rules.' },
        { name: 'Escrow accounts', text: 'Dubai Law No. 8 of 2007 on escrow accounts for real estate development.' },
        { name: 'RERA regulations', text: 'Rules of the Real Estate Regulatory Agency on developers, brokers and marketing.' },
        { name: 'UAE Civil Code', text: 'Federal Decree-Law No. 25 of 2025, including decennial liability for buildings.' },
      ],
    },
    ar: {
      cycleTitle: 'دورة التطوير العقاري مغطاة قانونيًا',
      cycleIntro: 'كل مرحلة في المشروع لها جهتها التنظيمية وأطرافها ومستنداتها.',
      cycle: [
        { stage: 'الأرض والهيكلة', items: ['شراء الأرض أو التطوير المشترك', 'شركة المشروع واتفاقيات المستثمرين', 'مستندات التمويل والضمانات'] },
        { stage: 'التسجيل', items: ['تسجيل المطور والمشروع لدى دائرة الأراضي', 'فتح حساب الضمان واتفاقية الأمانة', 'اعتماد المواد التسويقية والبيعية'] },
        { stage: 'المبيعات', items: ['نماذج الحجز وعقود البيع', 'التسجيل المبدئي للمبيعات على الخارطة', 'اتفاقيات الوسطاء والعمولات'] },
        { stage: 'الإنشاء', items: ['عقود المقاول الرئيسي والاستشاري', 'شهادات الإنجاز لصرف دفعات الضمان', 'إدارة التأخير والتواصل مع المشترين'] },
        { stage: 'التسليم', items: ['الإنجاز ونقل الملكية', 'العيوب وتأسيس رسوم الخدمات', 'جمعية الملاك وقواعد المجتمع'] },
      ],
      recoveryTitle: 'التعامل الصحيح مع تعثر المشترين',
      recovery: [
        { title: 'إشعار الإخلال', text: 'الإشعار القانوني عبر إجراءات دائرة الأراضي، مع منح المشتري المهلة القانونية للسداد.' },
        { title: 'خيارات الفسخ', text: 'تعتمد خيارات المطور على نسبة إنجاز المشروع والمبلغ الذي سدده المشتري.' },
        { title: 'تحصيل الأرصدة', text: 'أوامر أداء ودعاوى للمبالغ المستحقة بعد التسليم، ومنها رسوم الخدمات.' },
        { title: 'التسوية وإعادة البيع', text: 'تسويات متفق عليها أو نقل الوحدات أو إعادة بيعها للحد من الشواغر والخسائر.' },
      ],
      notices: [
        'إشعار إخلال للمشترين على الخارطة',
        'إشعار الإنجاز والتسليم',
        'مطالبة برسوم الخدمات',
        'إنذار المقاول الرئيسي بسبب التأخير أو العيوب',
        'رد على مطالبات المشترين بالتأخير أو التعديلات',
      ],
      contracts: [
        'عقد البيع والشراء (على الخارطة وجاهز)',
        'نموذج الحجز وخطة السداد',
        'اتفاقية التطوير المشترك ومالك الأرض',
        'اتفاقية حساب الضمان (الأمانة)',
        'عقود المقاول الرئيسي واستشاري المشروع',
        'اتفاقية الوساطة ووكالة البيع',
        'مستندات تمويل المشروع والضمانات',
        'بيان العقار المشترك وقواعد المجتمع',
        'اتفاقية إدارة المرافق',
        'عقود الإيجار وإدارة التأجير',
      ],
      forums: [
        { name: 'إجراءات دائرة الأراضي', text: 'تتبع إجراءات الإخلال والفسخ في المبيعات على الخارطة مسار دائرة الأراضي.' },
        { name: 'المحاكم العقارية', text: 'نزاعات المشترين والمطورين بشأن التأخير والتعديلات والاسترداد.' },
        { name: 'التحكيم', text: 'نزاعات المقاولين والاستشاريين بموجب عقود الإنشاء.' },
        { name: 'المنازعات الإيجارية', text: 'نزاعات الوحدات المؤجرة أمام لجنة فض المنازعات الإيجارية.' },
      ],
      laws: [
        { name: 'السجل العقاري المبدئي', text: 'قانون دبي رقم 13 لسنة 2008 المعدل بالقانون رقم 19 لسنة 2017، وينظم إخلال المشتري والفسخ في البيع على الخارطة.' },
        { name: 'حسابات الضمان', text: 'قانون دبي رقم 8 لسنة 2007 بشأن حسابات ضمان التطوير العقاري.' },
        { name: 'أنظمة ريرا', text: 'قواعد مؤسسة التنظيم العقاري للمطورين والوسطاء والتسويق.' },
        { name: 'القانون المدني الإماراتي', text: 'المرسوم بقانون اتحادي رقم 25 لسنة 2025، ومنه المسؤولية العشرية عن المباني.' },
      ],
    },
  },

  // ------------------------------------------------------------ CAR SHOWROOMS
  'car-showrooms-automotive': {
    en: {
      cycleTitle: 'The life of a car deal, legally covered',
      cycleIntro: 'Every vehicle passes through sourcing, sale, finance and after-sales. Each step carries legal risk.',
      cycle: [
        { stage: 'Sourcing', items: ['Import, customs and re-export documents', 'Dealer and agency agreements', 'Consignment and trade-in intake'] },
        { stage: 'Sale', items: ['Sale contract with condition and history disclosure', 'Deposits and reservation terms', 'Online and social media sales terms'] },
        { stage: 'Finance', items: ['Bank finance and instalment documents', 'Security cheques and guarantees', 'Insurance and registration transfer'] },
        { stage: 'After-sales', items: ['Warranty and service terms', 'Recalls and defect complaints', 'Workshop and parts disputes'] },
        { stage: 'Default', items: ['Unpaid balances and instalments', 'Returned cheques', 'Vehicle recovery where the contract allows'] },
      ],
      recoveryTitle: 'Recovering unpaid deals quickly',
      recovery: [
        { title: 'Legal notice', text: 'Formal demand to the buyer, often enough to settle within days.' },
        { title: 'Cheque execution', text: 'Returned cheques can go directly to execution without a full lawsuit.' },
        { title: 'Payment order', text: 'For documented balances and instalments, a fast-track payment order.' },
        { title: 'Settlement plans', text: 'Written instalment settlements with security for repayment.' },
      ],
      notices: [
        'Payment demand for unpaid balances and instalments',
        'Notice to a consignor or dealer for breach',
        'Response to a consumer protection complaint',
        'Warranty claim response',
        'Notice to a supplier or shipping company for damage or delay',
      ],
      contracts: [
        'New and used vehicle sale agreement',
        'Consignment agreement',
        'Trade-in agreement',
        'Instalment and in-house finance agreement',
        'Dealer and distribution agreement',
        'Commercial agency agreement',
        'Extended warranty and service plan terms',
        'Workshop and parts supply agreement',
        'Vehicle export sale documents',
        'Sales staff commission agreement',
      ],
      forums: [
        { name: 'Consumer protection', text: 'Complaints by buyers to the economic department or Ministry of Economy consumer protection.' },
        { name: 'Execution courts', text: 'Direct execution of returned cheques and enforcement of judgments.' },
        { name: 'Commercial courts', text: 'Dealer, agency and supplier disputes.' },
        { name: 'Customs', text: 'Objections to customs decisions on imported vehicles.' },
      ],
      laws: [
        { name: 'Consumer Protection Law', text: 'Federal Law No. 15 of 2020 on consumer rights, warranties and after-sales service.' },
        { name: 'Commercial Agencies Law', text: 'Federal Decree-Law No. 3 of 2022 on registered agencies and distributors.' },
        { name: 'Civil Procedure Law', text: 'Federal Decree-Law No. 42 of 2022, including payment orders and execution of cheques.' },
        { name: 'VAT', text: 'VAT rules on new, used and export vehicle sales.' },
      ],
    },
    ar: {
      cycleTitle: 'رحلة صفقة السيارة مغطاة قانونيًا',
      cycleIntro: 'كل سيارة تمر بالتوريد والبيع والتمويل وما بعد البيع، ولكل خطوة مخاطر قانونية.',
      cycle: [
        { stage: 'التوريد', items: ['مستندات الاستيراد والجمارك وإعادة التصدير', 'اتفاقيات الوكلاء والموزعين', 'استلام السيارات بالأمانة والاستبدال'] },
        { stage: 'البيع', items: ['عقد بيع يفصح عن الحالة والتاريخ', 'شروط العربون والحجز', 'شروط البيع عبر الإنترنت ووسائل التواصل'] },
        { stage: 'التمويل', items: ['مستندات التمويل البنكي والتقسيط', 'شيكات الضمان والكفالات', 'التأمين ونقل التسجيل'] },
        { stage: 'ما بعد البيع', items: ['شروط الضمان والصيانة', 'الاستدعاءات وشكاوى العيوب', 'نزاعات الورش وقطع الغيار'] },
        { stage: 'التعثر', items: ['الأرصدة والأقساط غير المدفوعة', 'الشيكات المرتجعة', 'استرداد السيارة حيث يسمح العقد'] },
      ],
      recoveryTitle: 'تحصيل الصفقات غير المدفوعة بسرعة',
      recovery: [
        { title: 'إنذار قانوني', text: 'مطالبة رسمية للمشتري، وكثيرًا ما تكفي للتسوية خلال أيام.' },
        { title: 'تنفيذ الشيكات', text: 'يمكن تقديم الشيكات المرتجعة مباشرة إلى التنفيذ دون دعوى كاملة.' },
        { title: 'أمر الأداء', text: 'للأرصدة والأقساط الموثقة، أمر أداء سريع.' },
        { title: 'خطط التسوية', text: 'تسويات تقسيط مكتوبة مع ضمانات للسداد.' },
      ],
      notices: [
        'مطالبة بالأرصدة والأقساط غير المدفوعة',
        'إنذار لصاحب سيارة بالأمانة أو وكيل بسبب الإخلال',
        'رد على شكوى حماية المستهلك',
        'رد على مطالبة الضمان',
        'إنذار لمورد أو شركة شحن بسبب الضرر أو التأخير',
      ],
      contracts: [
        'عقد بيع سيارة جديدة ومستعملة',
        'اتفاقية البيع بالأمانة',
        'اتفاقية الاستبدال',
        'اتفاقية التقسيط والتمويل الداخلي',
        'اتفاقية الوكيل والتوزيع',
        'اتفاقية الوكالة التجارية',
        'شروط الضمان الممتد وخطط الصيانة',
        'اتفاقية الورشة وتوريد قطع الغيار',
        'مستندات بيع التصدير',
        'اتفاقية عمولات موظفي المبيعات',
      ],
      forums: [
        { name: 'حماية المستهلك', text: 'شكاوى المشترين أمام الدائرة الاقتصادية أو حماية المستهلك بوزارة الاقتصاد.' },
        { name: 'محاكم التنفيذ', text: 'التنفيذ المباشر للشيكات المرتجعة وتنفيذ الأحكام.' },
        { name: 'المحاكم التجارية', text: 'نزاعات الوكلاء والوكالات والموردين.' },
        { name: 'الجمارك', text: 'التظلم من القرارات الجمركية على المركبات المستوردة.' },
      ],
      laws: [
        { name: 'قانون حماية المستهلك', text: 'القانون الاتحادي رقم 15 لسنة 2020 بشأن حقوق المستهلك والضمان وخدمات ما بعد البيع.' },
        { name: 'قانون الوكالات التجارية', text: 'المرسوم بقانون اتحادي رقم 3 لسنة 2022 بشأن الوكالات والموزعين المسجلين.' },
        { name: 'قانون الإجراءات المدنية', text: 'المرسوم بقانون اتحادي رقم 42 لسنة 2022، ومنه أوامر الأداء وتنفيذ الشيكات.' },
        { name: 'ضريبة القيمة المضافة', text: 'قواعد الضريبة على بيع السيارات الجديدة والمستعملة والتصدير.' },
      ],
    },
  },

  // ---------------------------------------------------------- SECURITIES FIRMS
  'financial-brokers-securities': {
    en: {
      cycleTitle: 'The regulated firm’s legal cycle',
      cycleIntro: 'Since 1 January 2026 the Capital Market Authority (CMA) has replaced the SCA. Here is where we support you.',
      cycle: [
        { stage: 'Licensing', items: ['Application file for the regulated activity', 'Fit-and-proper documents for owners and managers', 'Approval of board and key appointments'] },
        { stage: 'Onboarding', items: ['Client agreements and risk disclosures', 'KYC and client classification', 'Introducer and partner agreements'] },
        { stage: 'Operations', items: ['Compliance manual and AML programme', 'Marketing and communications review', 'Outsourcing and technology contracts'] },
        { stage: 'Supervision', items: ['Regulatory reporting and inspections', 'Responses to regulator queries', 'Remediation plans'] },
        { stage: 'Disputes', items: ['Client complaints and losses', 'Margin calls and closed positions', 'Recovery of client debit balances'] },
      ],
      recoveryTitle: 'Recovering client debit balances and fees',
      recovery: [
        { title: 'Account statement and demand', text: 'A documented demand based on the client agreement and statements.' },
        { title: 'Payment order', text: 'For clear debit balances, a payment order instead of a full case.' },
        { title: 'Settlement', text: 'Negotiated settlements that close the dispute and protect the licence record.' },
        { title: 'Introducer claims', text: 'Recovery of unpaid fees or clawbacks from introducers and partners.' },
      ],
      notices: [
        'Demand for a client debit balance',
        'Response to a client complaint',
        'Notice to an introducer for breach of marketing rules',
        'Termination of a client or partner relationship',
        'Response to a regulator query',
      ],
      contracts: [
        'Client account opening agreement',
        'Risk disclosure statement',
        'Introducing broker agreement',
        'Investment advisory or management agreement',
        'Custody and clearing arrangements',
        'Technology and trading platform agreements',
        'Outsourcing agreements',
        'Employment contracts for licensed staff',
        'Website, app terms and privacy policy',
        'Complaints handling policy',
      ],
      forums: [
        { name: 'Capital Market Authority', text: 'Licensing, inspections, enforcement and client complaints before the CMA.' },
        { name: 'Courts', text: 'Client loss claims, debit balance recovery and partner disputes.' },
        { name: 'Arbitration', text: 'Disputes under agreements with arbitration clauses.' },
        { name: 'AML authorities', text: 'Suspicious transaction reporting and AML inspections.' },
      ],
      laws: [
        { name: 'Capital Market Authority law', text: 'Federal Law No. 32 of 2025 establishing the CMA in place of the SCA, in force since 1 January 2026.' },
        { name: 'Capital Market Regulation', text: 'Federal Law No. 33 of 2025, the new framework for licensed activities, conduct and enforcement.' },
        { name: 'AML/CFT', text: 'UAE anti-money laundering and counter-terrorist financing laws and their implementing regulations.' },
        { name: 'Data protection', text: 'UAE personal data protection rules for client data.' },
      ],
    },
    ar: {
      cycleTitle: 'الدورة القانونية للشركة المرخصة',
      cycleIntro: 'منذ 1 يناير 2026 حلت هيئة سوق رأس المال محل هيئة الأوراق المالية والسلع، وهذه محطات دعمنا لك.',
      cycle: [
        { stage: 'الترخيص', items: ['ملف طلب ترخيص النشاط', 'مستندات الملاءمة للملاك والمديرين', 'اعتماد مجلس الإدارة والتعيينات الرئيسية'] },
        { stage: 'قبول العملاء', items: ['اتفاقيات العملاء وإفصاحات المخاطر', 'اعرف عميلك وتصنيف العملاء', 'اتفاقيات الوسطاء المعرّفين والشركاء'] },
        { stage: 'التشغيل', items: ['دليل الامتثال وبرنامج مكافحة غسل الأموال', 'مراجعة التسويق والاتصالات', 'عقود التعهيد والتقنية'] },
        { stage: 'الرقابة', items: ['التقارير الرقابية والتفتيش', 'الرد على استفسارات الهيئة', 'خطط المعالجة'] },
        { stage: 'النزاعات', items: ['شكاوى العملاء والخسائر', 'نداءات الهامش وإغلاق المراكز', 'تحصيل الأرصدة المدينة للعملاء'] },
      ],
      recoveryTitle: 'تحصيل الأرصدة المدينة والرسوم',
      recovery: [
        { title: 'كشف الحساب والمطالبة', text: 'مطالبة موثقة استنادًا إلى اتفاقية العميل وكشوف الحساب.' },
        { title: 'أمر الأداء', text: 'للأرصدة المدينة الواضحة، أمر أداء بدلًا من دعوى كاملة.' },
        { title: 'التسوية', text: 'تسويات متفق عليها تنهي النزاع وتحمي سجل الترخيص.' },
        { title: 'مطالبات الوسطاء المعرّفين', text: 'تحصيل الرسوم غير المدفوعة أو المبالغ المستردة من الوسطاء والشركاء.' },
      ],
      notices: [
        'مطالبة برصيد مدين على العميل',
        'رد على شكوى عميل',
        'إنذار لوسيط معرّف بسبب مخالفة قواعد التسويق',
        'إنهاء علاقة مع عميل أو شريك',
        'رد على استفسار من الجهة الرقابية',
      ],
      contracts: [
        'اتفاقية فتح حساب العميل',
        'بيان الإفصاح عن المخاطر',
        'اتفاقية الوسيط المعرّف',
        'اتفاقية الاستشارات أو إدارة الاستثمار',
        'ترتيبات الحفظ والمقاصة',
        'اتفاقيات التقنية ومنصات التداول',
        'اتفاقيات التعهيد',
        'عقود عمل الموظفين المرخصين',
        'شروط الموقع والتطبيق وسياسة الخصوصية',
        'سياسة معالجة الشكاوى',
      ],
      forums: [
        { name: 'هيئة سوق رأس المال', text: 'الترخيص والتفتيش والإجراءات الرقابية وشكاوى العملاء أمام الهيئة.' },
        { name: 'المحاكم', text: 'مطالبات خسائر العملاء وتحصيل الأرصدة المدينة ونزاعات الشركاء.' },
        { name: 'التحكيم', text: 'النزاعات بموجب اتفاقيات تتضمن شرط تحكيم.' },
        { name: 'جهات مكافحة غسل الأموال', text: 'الإبلاغ عن المعاملات المشبوهة وتفتيش مكافحة غسل الأموال.' },
      ],
      laws: [
        { name: 'قانون هيئة سوق رأس المال', text: 'القانون الاتحادي رقم 32 لسنة 2025 بإنشاء الهيئة بدلًا من هيئة الأوراق المالية والسلع، الساري منذ 1 يناير 2026.' },
        { name: 'تنظيم سوق رأس المال', text: 'القانون الاتحادي رقم 33 لسنة 2025، الإطار الجديد للأنشطة المرخصة والسلوك والإنفاذ.' },
        { name: 'مكافحة غسل الأموال', text: 'قوانين الإمارات لمكافحة غسل الأموال وتمويل الإرهاب ولوائحها التنفيذية.' },
        { name: 'حماية البيانات', text: 'قواعد حماية البيانات الشخصية لبيانات العملاء.' },
      ],
    },
  },

  // -------------------------------------------------------------------- BANKS
  'banks-finance-companies': {
    en: {
      cycleTitle: 'The credit cycle, from onboarding to recovery',
      cycleIntro: 'We support banks and finance companies where legal work meets the credit book.',
      cycle: [
        { stage: 'Onboarding', items: ['Customer terms and product documents', 'Corporate KYC and authority checks', 'Guarantor and security documents'] },
        { stage: 'Credit', items: ['Facility agreements and amendments', 'Mortgages, pledges and assignments', 'Islamic finance structures (murabaha, ijara)'] },
        { stage: 'Monitoring', items: ['Covenant breaches and early warnings', 'Restructuring and rescheduling', 'Standstill and forbearance agreements'] },
        { stage: 'Default', items: ['Demand and acceleration notices', 'Cheque, guarantee and payment order enforcement', 'Execution against mortgaged assets'] },
        { stage: 'Recovery', items: ['Retail and SME collections', 'Settlements and write-off support', 'Insolvency and bankruptcy claims'] },
      ],
      recoveryTitle: 'Collections built for regulated lenders',
      recovery: [
        { title: 'Retail and SME portfolios', text: 'Structured collection of retail and SME debts, carried out in line with Central Bank consumer protection expectations.' },
        { title: 'Payment orders', text: 'Payment orders for facilities and cards backed by statements and signed documents.' },
        { title: 'Execution', text: 'Execution of cheques, judgments and security, including mortgaged property and vehicles.' },
        { title: 'Restructuring', text: 'Rescheduling and settlement agreements that hold up if the customer defaults again.' },
      ],
      notices: [
        'Payment demand and acceleration notice',
        'Notice to guarantors',
        'Notice of breach of facility covenants',
        'Notice before enforcing mortgages and pledges',
        'Response to a customer complaint or ombudsman case',
      ],
      contracts: [
        'Corporate facility agreement',
        'Personal finance and credit card terms',
        'Murabaha, ijara and other Islamic finance documents',
        'Real estate mortgage documents',
        'Vehicle finance and pledge documents',
        'Personal and corporate guarantees',
        'Restructuring and rescheduling agreements',
        'Settlement agreements',
        'Collection agency and outsourcing agreements',
        'Customer terms and digital banking terms',
      ],
      forums: [
        { name: 'Courts and execution', text: 'Banking claims, payment orders and execution against assets.' },
        { name: 'Sanadak', text: 'The UAE financial and insurance ombudsman for consumer complaints against licensed institutions.' },
        { name: 'Central Bank', text: 'Regulatory matters, inspections and supervisory requests.' },
        { name: 'Bankruptcy proceedings', text: 'Creditor claims in restructuring, bankruptcy and liquidation cases.' },
      ],
      laws: [
        { name: 'Central Bank law', text: 'Federal Decree-Law No. 6 of 2025, in force since 16 September 2025, replacing the 2018 law.' },
        { name: 'Consumer protection', text: 'Central Bank consumer protection regulation and standards, including fair collection practices.' },
        { name: 'Civil Procedure Law', text: 'Federal Decree-Law No. 42 of 2022, including payment orders and execution.' },
        { name: 'Bankruptcy', text: 'UAE bankruptcy law for creditor claims in restructuring and liquidation.' },
      ],
    },
    ar: {
      cycleTitle: 'دورة الائتمان من فتح الحساب حتى التحصيل',
      cycleIntro: 'ندعم البنوك وشركات التمويل حيث يلتقي العمل القانوني بمحفظة الائتمان.',
      cycle: [
        { stage: 'فتح الحساب', items: ['شروط العملاء ومستندات المنتجات', 'اعرف عميلك للشركات والتحقق من الصلاحيات', 'مستندات الكفلاء والضمانات'] },
        { stage: 'الائتمان', items: ['اتفاقيات التسهيلات وتعديلاتها', 'الرهون والتعهدات والحوالات', 'هياكل التمويل الإسلامي (المرابحة والإجارة)'] },
        { stage: 'المتابعة', items: ['الإخلال بالتعهدات والإنذار المبكر', 'إعادة الهيكلة والجدولة', 'اتفاقيات التجميد والإمهال'] },
        { stage: 'التعثر', items: ['إنذارات المطالبة وحلول الأجل', 'تنفيذ الشيكات والكفالات وأوامر الأداء', 'التنفيذ على الأصول المرهونة'] },
        { stage: 'التحصيل', items: ['تحصيل ديون الأفراد والشركات الصغيرة والمتوسطة', 'التسويات ودعم الشطب', 'مطالبات الإفلاس'] },
      ],
      recoveryTitle: 'تحصيل مصمم للجهات الممولة المرخصة',
      recovery: [
        { title: 'محافظ الأفراد والشركات الصغيرة', text: 'تحصيل منظم لديون الأفراد والشركات الصغيرة والمتوسطة، بما يتوافق مع متطلبات حماية المستهلك لدى المصرف المركزي.' },
        { title: 'أوامر الأداء', text: 'أوامر أداء للتسهيلات والبطاقات المدعومة بكشوف ومستندات موقعة.' },
        { title: 'التنفيذ', text: 'تنفيذ الشيكات والأحكام والضمانات، ومنها العقارات والمركبات المرهونة.' },
        { title: 'إعادة الهيكلة', text: 'اتفاقيات جدولة وتسوية تصمد إذا تعثر العميل مرة أخرى.' },
      ],
      notices: [
        'إنذار مطالبة وحلول الأجل',
        'إنذار للكفلاء',
        'إنذار بالإخلال بتعهدات التسهيل',
        'إنذار قبل التنفيذ على الرهون',
        'رد على شكوى عميل أو ملف لدى صندوق الشكاوى (سندك)',
      ],
      contracts: [
        'اتفاقية تسهيلات الشركات',
        'شروط التمويل الشخصي والبطاقات الائتمانية',
        'مستندات المرابحة والإجارة والتمويل الإسلامي',
        'مستندات الرهن العقاري',
        'مستندات تمويل ورهن المركبات',
        'الكفالات الشخصية وكفالات الشركات',
        'اتفاقيات إعادة الهيكلة والجدولة',
        'اتفاقيات التسوية',
        'اتفاقيات وكالات التحصيل والتعهيد',
        'شروط العملاء والخدمات المصرفية الرقمية',
      ],
      forums: [
        { name: 'المحاكم والتنفيذ', text: 'الدعاوى المصرفية وأوامر الأداء والتنفيذ على الأصول.' },
        { name: 'سندك', text: 'وحدة تسوية شكاوى عملاء المنشآت المالية وشركات التأمين في الإمارات.' },
        { name: 'المصرف المركزي', text: 'المسائل الرقابية والتفتيش والطلبات الإشرافية.' },
        { name: 'إجراءات الإفلاس', text: 'مطالبات الدائنين في إعادة الهيكلة والإفلاس والتصفية.' },
      ],
      laws: [
        { name: 'قانون المصرف المركزي', text: 'المرسوم بقانون اتحادي رقم 6 لسنة 2025، الساري منذ 16 سبتمبر 2025، بدلًا من قانون 2018.' },
        { name: 'حماية المستهلك', text: 'نظام ومعايير حماية المستهلك لدى المصرف المركزي، ومنها ممارسات التحصيل العادلة.' },
        { name: 'قانون الإجراءات المدنية', text: 'المرسوم بقانون اتحادي رقم 42 لسنة 2022، ومنه أوامر الأداء والتنفيذ.' },
        { name: 'الإفلاس', text: 'قانون الإفلاس الإماراتي لمطالبات الدائنين في إعادة الهيكلة والتصفية.' },
      ],
    },
  },
};

export const getDeepCopy = (slug: string, locale: Locale): DeepCopy | undefined => {
  const entry = DEEP[slug];
  if (!entry) return undefined;
  return locale === 'ar' ? entry.ar : entry.en;
};

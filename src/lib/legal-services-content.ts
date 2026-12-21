import { Locale } from '@/lib/translations';

export type LegalArea = {
  id: string;
  fragment: string;
  serviceType: string;
  summary: string;
  title: string;
  paragraphs: string[];
  image: string;
};

const images = {
  arbitration: '/assets/bannerSlider/hero-office-collaboration.webp',
  bankruptcy: '/assets/services/legal-team-v6.webp',
  civil: '/assets/services/legal-team-v6.webp',
  competition: '/assets/bannerSlider/hero-office-collaboration.webp',
  criminal: '/assets/services/legal-team-v6.webp',
  realEstate: '/assets/services/legal-team-v6.webp',
  maritime: '/assets/services/legal-team-v6.webp',
  family: '/assets/services/legal-team-v6.webp',
  insurance: '/assets/services/legal-team-v6.webp',
  ip: '/assets/services/legal-team-v6.webp',
  employment: '/assets/bannerSlider/hero-office-collaboration.webp',
  injury: '/assets/services/legal-team-v6.webp',
  wills: '/assets/services/legal-team-v6.webp',
  corporate: '/assets/services/corporate-team.webp',
  licensing: '/assets/services/corporate-team.webp',
};

const legalAreasEn: LegalArea[] = [
  {
    id: 'arbitration',
    fragment: 'practice-arbitration-banking-tax',
    title: 'Arbitration & Commercial Dispute Resolution Service',
    serviceType: 'Arbitration, Banking & Tax Law',
    summary:
      'Guidance on commercial disputes, arbitration agreements, award enforcement, banking regulations, tax-related legal matters and cross-border transactions.',
    image: images.arbitration,
    paragraphs: [
      'Our arbitration, banking, and tax lawyers in Dubai advise businesses, financial institutions, and investors. Our team helps you assess your case, understand your options and find a suitable way forward.',
      'We provide arbitration legal support, assist with settlement talks and review commercial agreements. Our expertise also covers banking regulations, corporate tax planning, VAT compliance and cross-border financial matters.',
    ],
  },
  {
    id: 'bankruptcy',
    fragment: 'practice-bankruptcy-insolvency',
    title: 'Bankruptcy & Insolvency',
    serviceType: 'Bankruptcy & Insolvency',
    summary:
      'Advice for individuals, businesses and creditors on insolvency proceedings, restructuring, debt recovery, creditor negotiations, liquidation and asset recovery.',
    image: images.bankruptcy,
    paragraphs: [
      'We help businesses and creditors manage financial difficulties.',
      'Our expert bankruptcy and insolvency lawyers assist with corporate restructuring, debt recovery, court-supervised liquidation, asset recovery, and dispute resolution across the UAE.',
    ],
  },
  {
    id: 'civil',
    fragment: 'practice-civil-law-debt-collection',
    title: 'Civil Law',
    serviceType: 'Civil Law & Debt Collection',
    summary:
      'Support with contract disputes, property matters, compensation claims, civil liability and legal debt collection options.',
    image: images.civil,
    paragraphs: [
      'Our vetted civil lawyers help clients to assist with contract disputes, property matters, compensation claims, tort liability, debt recovery, and commercial litigation across the UAE.',
      'Our legal debt collection service team handles civil disputes through negotiation, mediation, and litigation with careful case preparation and strong courtroom advocacy.',
    ],
  },
  {
    id: 'competition',
    fragment: 'practice-competition-law',
    title: 'Competition Law Compliance',
    serviceType: 'Competition Law & Compliance',
    summary:
      'Guidance on competition law, merger control, agreement reviews, competition investigations and pricing policies.',
    image: images.competition,
    paragraphs: [
      'Dealing with global markets, compliance with UAE competition law, merger control regulations, and anti-competitive risk is essential.',
      'We assist with agreement reviews, merger clearance support, defense in cartel and dominance investigations, and pricing policy guidance.',
    ],
  },
  {
    id: 'criminal',
    fragment: 'practice-criminal-law',
    title: 'Criminal Law',
    serviceType: 'Criminal Law',
    summary:
      'Advice concerning criminal investigations, financial crime, fraud, cybercrime, breach of trust, defamation, case preparation and defence arrangements.',
    image: images.criminal,
    paragraphs: [
      'Our criminal defense lawyers assist with criminal investigations, financial crimes, fraud, cybercrime, breach of trust, defamation across the UAE.',
      'Receive professional legal guidance with police investigations, prosecution proceedings, bail applications, criminal appeals, and legal defense before UAE courts.',
    ],
  },
  {
    id: 'real-estate',
    fragment: 'practice-real-estate',
    title: 'Real Estate Legal Services',
    serviceType: 'Real Estate Legal Services',
    summary:
      'Legal advice for property owners, developers, investors, landlords and tenants on transactions, leasing, off-plan purchases, due diligence and property disputes.',
    image: images.realEstate,
    paragraphs: [
      'Our real estate lawyers in Dubai advise property owners, developers, investors, landlords, and tenants across the UAE on property transactions, leasing, off-plan investments, due diligence, and real estate disputes.',
    ],
  },
  {
    id: 'maritime',
    fragment: 'practice-shipping-maritime-aviation',
    title: 'Shipping, Maritime & Aviation Law',
    serviceType: 'Shipping, Maritime & Aviation Law',
    summary:
      'Legal support for shipping companies, freight operators and aviation businesses concerning vessel disputes, cargo claims, transport contracts and regulatory matters.',
    image: images.maritime,
    paragraphs: [
      'Our shipping and maritime lawyers in Dubai advise shipping companies, freight operators and aviation businesses across the UAE.',
      'We provide legal support to logistics providers, airlines, and freight operators on UAE maritime and aviation law, vessel disputes, cargo claims, and regulatory matters.',
    ],
  },
  {
    id: 'family',
    fragment: 'practice-family-law-personal-status',
    title: 'Family Law & Personal Status',
    serviceType: 'Family Law & Personal Status',
    summary:
      'Personal status legal consultations on divorce, child custody, maintenance, guardianship, inheritance and family disputes.',
    image: images.family,
    paragraphs: [
      'Our family lawyers in Dubai assist UAE residents and expatriates with divorce, child custody, alimony, guardianship, inheritance, and family disputes before Sharia and civil courts.',
      'Our personal status legal consultations in Dubai handle sensitive matters with care and discretion.',
    ],
  },
  {
    id: 'insurance',
    fragment: 'practice-insurance-law',
    title: 'Insurance Law',
    serviceType: 'Insurance Law',
    summary:
      'Insurance law consultations for policyholders, insurers, brokers and businesses on disputed claims, policy terms and coverage.',
    image: images.insurance,
    paragraphs: [
      'Our insurance lawyers in Dubai assist with policyholders, insurers, brokers, and businesses in insurance disputes, claim disputes, policy terms and coverage issues, and insurance litigation.',
    ],
  },
  {
    id: 'ip',
    fragment: 'practice-intellectual-property',
    title: 'Intellectual Property Services',
    serviceType: 'Intellectual Property Services',
    summary:
      'Guidance on trade marks, patents, copyright, trade secrets and industrial designs, including registration, licensing and enforcement matters.',
    image: images.ip,
    paragraphs: [
      'Our intellectual property lawyers in Dubai help businesses protect trademarks, patents, copyrights, trade secrets, and industrial designs through registration, licensing, and enforcement.',
    ],
  },
  {
    id: 'employment',
    fragment: 'practice-employment-labour',
    title: 'Employment & Labour Legal Services',
    serviceType: 'Employment & Labour Legal Services',
    summary:
      'Advice for employers and employees on contracts, unpaid wages, termination, workplace disputes, MOHRE matters and end-of-service benefits.',
    image: images.employment,
    paragraphs: [
      'Our employment lawyers in Dubai assist employers and employees UAE labour law with contracts, unpaid wages, termination, workplace disputes, MOHRE matters and end-of-service benefits, and labour court cases.',
    ],
  },
  {
    id: 'injury',
    fragment: 'practice-personal-injury-tort',
    title: 'Personal Injury & Tort Law',
    serviceType: 'Personal Injury & Tort Law',
    summary:
      'Guidance on compensation claims relating to traffic accidents, workplace injuries, medical negligence and product liability.',
    image: images.injury,
    paragraphs: [
      'Our personal injury lawyers in Dubai represent individuals seeking claims for traffic accidents, workplace injuries, medical negligence, product liability, and other personal injury compensations.',
    ],
  },
  {
    id: 'wills',
    fragment: 'practice-wills-trusts-probate',
    title: 'Wills, Trusts & Probate Services',
    serviceType: 'Wills, Trusts & Probate Services',
    summary:
      'Guidance on wills, trusts, probate, estate planning and inheritance, including DIFC Courts Wills matters for eligible clients.',
    image: images.wills,
    paragraphs: [
      "Our wills and probate lawyers in Dubai assist UAE residents and expatriates to protect assets and plan family's future.",
      'We assist with will drafting, trusts, probate, estate administration, inheritance planning, and DIFC Wills.',
    ],
  },
  {
    id: 'corporate',
    fragment: 'practice-corporate-commercial',
    title: 'Corporate & Commercial Law',
    serviceType: 'Corporate & Commercial Law',
    summary:
      'Business legal services for entrepreneurs and companies, covering contracts, company formation, shareholder agreements, mergers and acquisitions, restructuring and commercial disputes.',
    image: images.corporate,
    paragraphs: [
      'Our corporate legal lawyers help companies manage contracts, legal risks and commercial disputes for entrepreneurs, SMEs and established companies in Dubai.',
      'We offer commercial legal services on company formation, shareholder agreements, commercial contracts, mergers and acquisitions, corporate restructuring, and business disputes.',
    ],
  },
  {
    id: 'licensing',
    fragment: 'practice-licensing-regulatory',
    title: 'Licensing & Regulatory Law',
    serviceType: 'Licensing & Regulatory Law',
    summary:
      'Guidance on business licences, permits, regulatory approvals, renewals and corporate compliance in mainland and free zone jurisdictions.',
    image: images.licensing,
    paragraphs: [
      'Keep your business aligned with applicable rules and requirements for free zone and mainland requirements across the UAE.',
      'Our licensing lawyers assist companies with business licenses, regulatory approvals, government permits, corporate compliance, renewals.',
    ],
  },
];

const legalAreasAr: LegalArea[] = [
  {
    id: 'arbitration',
    fragment: 'practice-arbitration-banking-tax',
    title: 'خدمة التحكيم وتسوية المنازعات التجارية',
    serviceType: 'التحكيم والقانون المصرفي والضريبي',
    summary:
      'يقدّم محامونا المتخصصون في التحكيم والشؤون المصرفية والضريبية في دبي المشورة للشركات والمؤسسات المالية والمستثمرين. نساعدك على تقييم قضيتك وفهم خياراتك واختيار المسار المناسب. نقدّم الدعم القانوني في التحكيم، ونساعد في مفاوضات التسوية ونراجع الاتفاقيات التجارية. وتشمل خبرتنا الأنظمة المصرفية والتخطيط لضريبة الشركات والامتثال لضريبة القيمة المضافة والمسائل المالية العابرة للحدود.',
    image: images.arbitration,
    paragraphs: [
      'يقدّم محامونا المتخصصون في التحكيم والشؤون المصرفية والضريبية في دبي المشورة للشركات والمؤسسات المالية والمستثمرين. نساعدك على تقييم قضيتك وفهم خياراتك واختيار المسار المناسب.',
      'نقدّم الدعم القانوني في التحكيم، ونساعد في مفاوضات التسوية ونراجع الاتفاقيات التجارية. وتشمل خبرتنا الأنظمة المصرفية والتخطيط لضريبة الشركات والامتثال لضريبة القيمة المضافة والمسائل المالية العابرة للحدود.',
    ],
  },
  {
    id: 'bankruptcy',
    fragment: 'practice-bankruptcy-insolvency',
    title: 'الإفلاس والإعسار',
    serviceType: 'الإفلاس والإعسار',
    summary:
      'نساعد الشركات والدائنين على التعامل مع الصعوبات المالية. يساعد محامونا المتخصصون في الإفلاس والإعسار في إعادة هيكلة الشركات وتحصيل الديون والتصفية بإشراف القضاء واسترداد الأصول وتسوية المنازعات في أنحاء الإمارات.',
    image: images.bankruptcy,
    paragraphs: [
      'نساعد الشركات والدائنين على التعامل مع الصعوبات المالية.',
      'يساعد محامونا المتخصصون في الإفلاس والإعسار في إعادة هيكلة الشركات وتحصيل الديون والتصفية بإشراف القضاء واسترداد الأصول وتسوية المنازعات في أنحاء الإمارات.',
    ],
  },
  {
    id: 'civil',
    fragment: 'practice-civil-law-debt-collection',
    title: 'القانون المدني',
    serviceType: 'القانون المدني وتحصيل الديون',
    summary:
      'يساعد محامونا في المنازعات التعاقدية والعقارية ومطالبات التعويض والمسؤولية التقصيرية وتحصيل الديون والتقاضي التجاري في الإمارات. يتولى فريق تحصيل الديون معالجة المنازعات المدنية بالتفاوض والوساطة والتقاضي، مع الإعداد الدقيق للقضايا والترافع أمام المحاكم.',
    image: images.civil,
    paragraphs: [
      'يساعد محامونا في المنازعات التعاقدية والعقارية ومطالبات التعويض والمسؤولية التقصيرية وتحصيل الديون والتقاضي التجاري في الإمارات.',
      'يتولى فريق تحصيل الديون معالجة المنازعات المدنية بالتفاوض والوساطة والتقاضي، مع الإعداد الدقيق للقضايا والترافع أمام المحاكم.',
    ],
  },
  {
    id: 'competition',
    fragment: 'practice-competition-law',
    title: 'الامتثال لقانون المنافسة',
    serviceType: 'الامتثال لقانون المنافسة',
    summary:
      'يتطلب التعامل مع الأسواق العالمية مراعاة قانون المنافسة الإماراتي وضوابط التركز الاقتصادي ومخاطر الممارسات المخلّة بالمنافسة. نراجع الاتفاقيات ونساعد في الحصول على موافقات الاندماج والدفاع في تحقيقات التواطؤ وإساءة استغلال الوضع المهيمن، ونقدّم المشورة بشأن سياسات التسعير.',
    image: images.competition,
    paragraphs: [
      'يتطلب التعامل مع الأسواق العالمية مراعاة قانون المنافسة الإماراتي وضوابط التركز الاقتصادي ومخاطر الممارسات المخلّة بالمنافسة.',
      'نراجع الاتفاقيات ونساعد في الحصول على موافقات الاندماج والدفاع في تحقيقات التواطؤ وإساءة استغلال الوضع المهيمن، ونقدّم المشورة بشأن سياسات التسعير.',
    ],
  },
  {
    id: 'criminal',
    fragment: 'practice-criminal-law',
    title: 'القانون الجنائي',
    serviceType: 'القانون الجنائي',
    summary:
      'يساعد محامو الدفاع في التحقيقات الجنائية وقضايا الجرائم المالية والاحتيال والجرائم الإلكترونية وخيانة الأمانة والتشهير في الإمارات. نقدّم الإرشاد القانوني في تحقيقات الشرطة وإجراءات النيابة العامة وطلبات الإفراج بكفالة والطعون الجزائية والدفاع أمام المحاكم الإماراتية.',
    image: images.criminal,
    paragraphs: [
      'يساعد محامو الدفاع في التحقيقات الجنائية وقضايا الجرائم المالية والاحتيال والجرائم الإلكترونية وخيانة الأمانة والتشهير في الإمارات.',
      'نقدّم الإرشاد القانوني في تحقيقات الشرطة وإجراءات النيابة العامة وطلبات الإفراج بكفالة والطعون الجزائية والدفاع أمام المحاكم الإماراتية.',
    ],
  },
  {
    id: 'real-estate',
    fragment: 'practice-real-estate',
    title: 'الخدمات القانونية العقارية',
    serviceType: 'الخدمات القانونية العقارية',
    summary:
      'يقدّم محامونا في دبي المشورة للملّاك والمطورين والمستثمرين والمؤجرين والمستأجرين في الإمارات بشأن التصرفات العقارية والإيجارات والاستثمار على المخطط والفحص النافي للجهالة والمنازعات العقارية.',
    image: images.realEstate,
    paragraphs: [
      'يقدّم محامونا في دبي المشورة للملّاك والمطورين والمستثمرين والمؤجرين والمستأجرين في الإمارات بشأن التصرفات العقارية والإيجارات والاستثمار على المخطط والفحص النافي للجهالة والمنازعات العقارية.',
    ],
  },
  {
    id: 'maritime',
    fragment: 'practice-shipping-maritime-aviation',
    title: 'قانون الشحن والنقل البحري والطيران',
    serviceType: 'قانون الشحن والنقل البحري والطيران',
    summary:
      'يقدّم محامونا في دبي المشورة لشركات الشحن ومشغلي النقل وشركات الطيران في أنحاء الإمارات. ندعم مقدّمي الخدمات اللوجستية وشركات الطيران ومشغلي الشحن في مسائل القانون البحري وقانون الطيران الإماراتيين ومنازعات السفن ومطالبات البضائع والشؤون التنظيمية.',
    image: images.maritime,
    paragraphs: [
      'يقدّم محامونا في دبي المشورة لشركات الشحن ومشغلي النقل وشركات الطيران في أنحاء الإمارات.',
      'ندعم مقدّمي الخدمات اللوجستية وشركات الطيران ومشغلي الشحن في مسائل القانون البحري وقانون الطيران الإماراتيين ومنازعات السفن ومطالبات البضائع والشؤون التنظيمية.',
    ],
  },
  {
    id: 'family',
    fragment: 'practice-family-law-personal-status',
    title: 'قانون الأسرة والأحوال الشخصية',
    serviceType: 'قانون الأسرة والأحوال الشخصية',
    summary:
      'يساعد محامونا في دبي المقيمين والوافدين في قضايا الطلاق والحضانة والنفقة والولاية والميراث والنزاعات الأسرية أمام المحاكم الشرعية والمدنية. نتناول مسائل الأحوال الشخصية الحساسة في استشاراتنا بدبي بعناية وسرية.',
    image: images.family,
    paragraphs: [
      'يساعد محامونا في دبي المقيمين والوافدين في قضايا الطلاق والحضانة والنفقة والولاية والميراث والنزاعات الأسرية أمام المحاكم الشرعية والمدنية.',
      'نتناول مسائل الأحوال الشخصية الحساسة في استشاراتنا بدبي بعناية وسرية.',
    ],
  },
  {
    id: 'insurance',
    fragment: 'practice-insurance-law',
    title: 'قانون التأمين',
    serviceType: 'قانون التأمين',
    summary:
      'يساعد محامونا في دبي حملة الوثائق وشركات التأمين والوسطاء والمنشآت في منازعات التأمين والمطالبات وشروط الوثائق ونطاق التغطية والدعاوى القضائية.',
    image: images.insurance,
    paragraphs: [
      'يساعد محامونا في دبي حملة الوثائق وشركات التأمين والوسطاء والمنشآت في منازعات التأمين والمطالبات وشروط الوثائق ونطاق التغطية والدعاوى القضائية.',
    ],
  },
  {
    id: 'ip',
    fragment: 'practice-intellectual-property',
    title: 'خدمات الملكية الفكرية',
    serviceType: 'خدمات الملكية الفكرية',
    summary:
      'يساعد محامونا في دبي الشركات على حماية العلامات التجارية وبراءات الاختراع وحقوق المؤلف والأسرار التجارية والتصاميم الصناعية بالتسجيل والترخيص وإنفاذ الحقوق.',
    image: images.ip,
    paragraphs: [
      'يساعد محامونا في دبي الشركات على حماية العلامات التجارية وبراءات الاختراع وحقوق المؤلف والأسرار التجارية والتصاميم الصناعية بالتسجيل والترخيص وإنفاذ الحقوق.',
    ],
  },
  {
    id: 'employment',
    fragment: 'practice-employment-labour',
    title: 'خدمات قانون العمل والتوظيف',
    serviceType: 'خدمات قانون العمل والتوظيف',
    summary:
      'يساعد محامونا في دبي أصحاب العمل والموظفين في مسائل قانون العمل الإماراتي، ومنها العقود والأجور المتأخرة وإنهاء الخدمة ونزاعات العمل ومعاملات وزارة الموارد البشرية والتوطين ومكافآت نهاية الخدمة والدعاوى العمالية.',
    image: images.employment,
    paragraphs: [
      'يساعد محامونا في دبي أصحاب العمل والموظفين في مسائل قانون العمل الإماراتي، ومنها العقود والأجور المتأخرة وإنهاء الخدمة ونزاعات العمل ومعاملات وزارة الموارد البشرية والتوطين ومكافآت نهاية الخدمة والدعاوى العمالية.',
    ],
  },
  {
    id: 'injury',
    fragment: 'practice-personal-injury-tort',
    title: 'الإصابات الشخصية والمسؤولية التقصيرية',
    serviceType: 'الإصابات الشخصية والمسؤولية التقصيرية',
    summary:
      'يمثّل محامونا في دبي الأفراد المطالبين بالتعويض عن حوادث السير وإصابات العمل والإهمال الطبي والمسؤولية عن المنتجات وغيرها من الإصابات الشخصية.',
    image: images.injury,
    paragraphs: [
      'يمثّل محامونا في دبي الأفراد المطالبين بالتعويض عن حوادث السير وإصابات العمل والإهمال الطبي والمسؤولية عن المنتجات وغيرها من الإصابات الشخصية.',
    ],
  },
  {
    id: 'wills',
    fragment: 'practice-wills-trusts-probate',
    title: 'الوصايا والعهد وإثبات الوصية',
    serviceType: 'الوصايا والعهد وإثبات الوصية',
    summary:
      'يساعد محامونا في دبي المقيمين والوافدين على حماية أصولهم والتخطيط لمستقبل أسرهم. نساعد في صياغة الوصايا وإنشاء العهد وإثبات الوصايا وإدارة التركات والتخطيط للميراث ووصايا مركز دبي المالي العالمي.',
    image: images.wills,
    paragraphs: [
      'يساعد محامونا في دبي المقيمين والوافدين على حماية أصولهم والتخطيط لمستقبل أسرهم.',
      'نساعد في صياغة الوصايا وإنشاء العهد وإثبات الوصايا وإدارة التركات والتخطيط للميراث ووصايا مركز دبي المالي العالمي.',
    ],
  },
  {
    id: 'corporate',
    fragment: 'practice-corporate-commercial',
    title: 'قانون الشركات والقانون التجاري',
    serviceType: 'قانون الشركات والقانون التجاري',
    summary:
      'نساعد رواد الأعمال والمنشآت الصغيرة والمتوسطة والشركات القائمة في دبي على إدارة العقود والمخاطر القانونية والمنازعات التجارية. نقدّم خدمات قانونية تجارية في تأسيس الشركات واتفاقيات المساهمين والعقود التجارية والاندماج والاستحواذ وإعادة الهيكلة ومنازعات الأعمال.',
    image: images.corporate,
    paragraphs: [
      'نساعد رواد الأعمال والمنشآت الصغيرة والمتوسطة والشركات القائمة في دبي على إدارة العقود والمخاطر القانونية والمنازعات التجارية.',
      'نقدّم خدمات قانونية تجارية في تأسيس الشركات واتفاقيات المساهمين والعقود التجارية والاندماج والاستحواذ وإعادة الهيكلة ومنازعات الأعمال.',
    ],
  },
  {
    id: 'licensing',
    fragment: 'practice-licensing-regulatory',
    title: 'التراخيص والتشريعات التنظيمية',
    serviceType: 'التراخيص والتشريعات التنظيمية',
    summary:
      'نساعدك على مواءمة أعمالك مع القواعد والمتطلبات السارية في المناطق الحرة والبر الرئيسي في الإمارات. يساعد محامونا الشركات في الرخص التجارية والموافقات التنظيمية والتصاريح الحكومية والامتثال والتجديدات.',
    image: images.licensing,
    paragraphs: [
      'نساعدك على مواءمة أعمالك مع القواعد والمتطلبات السارية في المناطق الحرة والبر الرئيسي في الإمارات.',
      'يساعد محامونا الشركات في الرخص التجارية والموافقات التنظيمية والتصاريح الحكومية والامتثال والتجديدات.',
    ],
  },
];

export const getLegalAreas = (locale: Locale): LegalArea[] => (locale === 'ar' ? legalAreasAr : legalAreasEn);

export const getLegalServicesCopy = (locale: Locale) =>
  locale === 'ar'
    ? {
        badge: 'الخدمات القانونية',
        brand: 'الماحي',
        title: 'الماحي للخدمات القانونية',
        subtitle: 'خدمات قانونية شاملة في دبي.',
        description:
          'تقدّم الماحي للخدمات القانونية خدمات قانونية شاملة في دبي للأفراد والشركات والمستثمرين في جميع أنحاء الإمارات. يقدّم محامونا ذوو الخبرة الاستشارات القانونية والتقاضي وقانون الشركات والعقارات وقانون الأسرة وتسوية النزاعات بحلول عملية تركز على العميل.',
        bookConsultation: 'احجز استشارة',
        latestNews: 'آخر الأخبار',
        expertiseLabel: 'خبرة متعددة التخصصات',
        practiceAreasTitle: 'مجالات ممارستنا القانونية',
        newsTitle: 'أحدث الأخبار القانونية',
        newsSub: 'آخر المستجدات القانونية والتنظيمية ذات الصلة بالأعمال والتقاضي في الإمارات.',
        autoUpdated: 'تحديث تلقائي',
        readMore: 'اقرأ المزيد',
      }
    : {
        badge: 'Legal Services',
        brand: 'Almahy',
        title: 'Almahy Legal Services',
        subtitle: 'Comprehensive Legal Services in Dubai.',
        description:
          'Almahy Legal Services provides comprehensive legal services in Dubai for individuals, businesses, and investors across the UAE. Our experienced lawyers offer legal consultation, litigation, corporate law, real estate law, family law, and dispute resolution with practical, client-focused solutions.',
        bookConsultation: 'Book Consultation',
        latestNews: 'Latest News',
        expertiseLabel: 'Multi-disciplinary expertise',
        practiceAreasTitle: 'Our Legal Practice Areas',
        newsTitle: 'Latest UAE Legal News & Updates',
        newsSub:
          'Stay informed with the latest UAE legal news, regulatory updates, court decisions, and practical legal insights from our experienced lawyers.',
        autoUpdated: 'Auto-updated',
        readMore: 'Read more',
      };

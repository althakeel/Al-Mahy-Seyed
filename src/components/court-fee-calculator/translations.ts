export const calculatorTranslations = {
  en: {
    home: "Home",
    title: "Dubai Court Fee Calculator",
    description: "Estimate your Dubai Courts fees in seconds.",
    caseType: "Case type",
    stage: "Judicial stage",
    amount: "Claim amount",
    executionAmount: "Execution amount",
    originalClaim: "Original lawsuit value",
    judgmentAmount: "Expected judgment amount (optional)",
    claimant: "Claimant",
    employee: "Employee",
    employer: "Employer",
    calculate: "Calculate Fees",
    reset: "Reset",
    payable: "Estimated fees payable now",
    courtFee: "Court fee",
    deposit: "Deposit",
    deferred: "Separate subsequent debtor fee",
    legalBasis: "Legal basis",
    consultation: "Speak to a Legal Consultant",
    placeholder: "Enter amount",
    select: "Please select",
    initial: "Enter your case details to calculate fees.",
    disclaimer:
      "Estimates exclude additional court charges and professional fees. Final fees are subject to Dubai Courts assessment.",
    confirmation:
      "This is an ordinary monetary proceeding without special exemptions or additional applications.",
    promoDescription:
      "Estimate your court fees before filing your case.",
    promoButton: "Calculate Court Fees",
    preview: "Preliminary estimate - pending legal approval",
    deferredNote:
      "Not included in the amount payable now.",
    commercialNote:
      "A separate fee may become payable by the judgment debtor.",
    cases: {
      civil: "Civil & Real Estate",
      commercial: "Commercial",
      labour: "Labour",
      family: "Personal Status",
      unspecified: "Unspecified Value Claims",
      other: "Other Applications",
    },
    stages: {
      first: "First Instance",
      appeal: "Appeal",
      cassation: "Cassation",
      execution: "Execution",
      review: "Reconsideration",
      settlement: "Amicable Settlement",
    },
    rules: {
      civilFirst:
        "6% of the claim, subject to the applicable minimum and maximum.",
      commercialSpecial:
        "Special registration fee for qualifying commercial claims up to AED 500,000.",
      commercialGeneral:
        "General monetary claim fee for commercial claims above AED 500,000.",
      labourFirst:
        "5% of the applicable claim, capped at AED 20,000.",
      commercialExecution:
        "Special execution registration fee for qualifying commercial judgments.",
      ordinaryExecution:
        "2% of the execution amount, subject to the applicable minimum and maximum.",
    },
    errors: {
      invalidAmount: "Please enter a valid positive amount.",
      invalidOriginalClaim: "Enter the original lawsuit value.",
      specialCircumstances:
        "This proceeding requires an individual fee assessment.",
      specialClassification:
        "This case classification requires an individual fee assessment.",
      pendingVerification:
        "An estimate is not yet available for this judicial stage.",
      labourExemptionReview:
        "Labour fee exemptions and eligibility require individual assessment.",
    },
  },

  ar: {
    home: "الرئيسية",
    title: "حاسبة رسوم محاكم دبي",
    description: "احسب الرسوم القضائية التقديرية خلال ثوانٍ.",
    caseType: "نوع الدعوى",
    stage: "المرحلة القضائية",
    amount: "قيمة المطالبة",
    executionAmount: "مبلغ التنفيذ",
    originalClaim: "قيمة الدعوى الأصلية",
    judgmentAmount: "قيمة الحكم المتوقعة (اختياري)",
    claimant: "صفة المدعي",
    employee: "عامل",
    employer: "صاحب عمل",
    calculate: "احسب الرسوم",
    reset: "إعادة تعيين",
    payable: "الرسوم التقديرية المستحقة حالياً",
    courtFee: "الرسم القضائي",
    deposit: "التأمين",
    deferred: "الرسم اللاحق المستحق على المحكوم عليه",
    legalBasis: "السند القانوني",
    consultation: "تواصل مع مستشار قانوني",
    placeholder: "أدخل المبلغ",
    select: "يرجى الاختيار",
    initial: "أدخل بيانات الدعوى لحساب الرسوم.",
    disclaimer:
      "لا تشمل التقديرات الرسوم الإضافية أو الأتعاب المهنية. تخضع الرسوم النهائية لتقدير محاكم دبي.",
    confirmation:
      "هذه دعوى مالية عادية لا تتضمن إعفاءات خاصة أو طلبات إضافية.",
    promoDescription:
      "احسب الرسوم القضائية التقديرية قبل تسجيل دعواك.",
    promoButton: "احسب الرسوم القضائية",
    preview: "تقدير أولي - بانتظار الاعتماد القانوني",
    deferredNote:
      "لا يشمل المبلغ المستحق حالياً هذا الرسم.",
    commercialNote:
      "قد يستحق رسم مستقل لاحقاً على المحكوم عليه.",
    cases: {
      civil: "مدني وعقاري",
      commercial: "تجاري",
      labour: "عمالي",
      family: "أحوال شخصية",
      unspecified: "دعاوى غير مقدرة القيمة",
      other: "طلبات أخرى",
    },
    stages: {
      first: "ابتدائي",
      appeal: "استئناف",
      cassation: "تمييز",
      execution: "تنفيذ",
      review: "التماس إعادة النظر",
      settlement: "التسوية الودية",
    },
    rules: {
      civilFirst:
        "6% من قيمة المطالبة وفق الحد الأدنى والأقصى المطبق.",
      commercialSpecial:
        "رسم التسجيل الخاص بالدعاوى التجارية المستوفية للشروط حتى 500,000 درهم.",
      commercialGeneral:
        "الرسم العام للدعاوى التجارية التي تتجاوز 500,000 درهم.",
      labourFirst:
        "5% من قيمة المطالبة المطبقة وبحد أقصى 20,000 درهم.",
      commercialExecution:
        "رسم تسجيل التنفيذ الخاص بالأحكام التجارية المستوفية للشروط.",
      ordinaryExecution:
        "2% من مبلغ التنفيذ وفق الحد الأدنى والأقصى المطبق.",
    },
    errors: {
      invalidAmount: "يرجى إدخال مبلغ صحيح أكبر من صفر.",
      invalidOriginalClaim: "يرجى إدخال قيمة الدعوى الأصلية.",
      specialCircumstances:
        "تتطلب هذه الإجراءات تقديراً مستقلاً للرسوم.",
      specialClassification:
        "يتطلب هذا النوع من الدعاوى تقديراً مستقلاً للرسوم.",
      pendingVerification:
        "التقدير غير متاح حالياً لهذه المرحلة القضائية.",
      labourExemptionReview:
        "تتطلب الإعفاءات والرسوم العمالية مراجعة مستقلة.",
    },
  },
} as const;
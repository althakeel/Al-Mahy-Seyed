import { publishedDubaiFee } from "./calculator";
import type { CalculationInput } from "./types";
import { localCourts } from "./local-schedules";
import { applyFee, parseAmount, wholeDirhamFee } from "./rules";
import type { FeeResult, JudicialStage } from "./types";

type Label = { en: string; ar: string };
const label = (en: string, ar: string): Label => ({ en, ar });

export const emirates = {
  dubai: label("Dubai", "دبي"),
  abuDhabi: label("Abu Dhabi", "أبوظبي"),
  sharjah: label("Sharjah", "الشارقة"),
  rak: label("Ras Al Khaimah", "رأس الخيمة"),
  ajman: label("Ajman", "عجمان"),
  fujairah: label("Fujairah", "الفجيرة"),
  uaq: label("Umm Al Quwain", "أم القيوين"),
};
export type Emirate = keyof typeof emirates;

export const dubaiAmendment = "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%282%29%20of%202019%20Amending%20Law%20No.%20%2821%29%20of%202015%20Concerning%20Judicial%20Fees%20of%20the%20Dubai%20Courts.pdf";
export const conciliationUrl = "https://dlp.dubai.gov.ae/Legislation%20Reference/2025/Law%20No.%20%289%29%20of%202025%20Regulating%20Conciliation%20in%20Dubai.pdf";
export const federalUrl = "https://uaelegislation.gov.ae/ar/constitution/modifications/1737/download";
const adgmUrl = "https://assets.adgm.com/download/assets/20251017%2BADGM%2BCourts%2BSchedule%2Bof%2BFees%2B%28with%2BReal%2BProperty%29.pdf/d91ab460a98811f0a535fa95e9b5c3f8";
const difcUrl = "https://www.difccourts.ae/media/vnbpwgf1/schedule_of_fees_2023.pdf";
export const labourUrl = "https://uaelegislation.gov.ae/en/legislations/1541/download";
const percentage = (rate: number, maximum = Infinity, minimum = 0) => ({
  rate, maximum, minimum,
});
export type Formula = "dubai" | "rdcSecurity" | "confirmation" | "rakValued" | "rakPartial" | "adCount" | "rakCount" | "pages" | "adObjection" | "shValued" | "shWorkerAppeal" | "rakWorker" | "rakJudge" | number | ReturnType<typeof percentage> | "federal" | "worker" | "exemption" | "adgm" | "part7";
export interface Rule {
  label?: Label;
  information?: boolean;
  limit?: number;
  workerAppeal?: boolean;
  dubaiInput?: Pick<CalculationInput,"caseType"|"stage"|"application"|"claimant"|"familyKind">;
  securityOnly?: boolean;
  wholeDirham?: boolean;
  deferred?: boolean;
  legislation?: string;
  item: string;
  formula: Formula;
  deposit?: number;
  credit?: boolean;
  balance?: boolean;
  over?: number;
  note?: Label;
  input?: Label;
  url?: string;
}
export type Stages = Partial<Record<JudicialStage, Rule>>;
export interface Request extends Label { stages: Stages }
export interface Court extends Label {
  id: string;
  url: string;
  currency: "AED" | "USD";
  effective: string | null;
  verification: "published schedule" | "service listing" | "statutory exemption" | "legacy";
  requests: Request[];
}
function court(id: string, en: string, ar: string, url: string, requests: Request[]): Court {
  return { id, en, ar, url, requests, currency: url === adgmUrl || url === difcUrl ? "USD" : "AED",
    verification: id === "dubai" ? "legacy" : url === dubaiAmendment ? "published schedule" : url === labourUrl ? "statutory exemption" :
      [adgmUrl,difcUrl,federalUrl].includes(url) ? "published schedule" : "service listing",
    effective: url === adgmUrl ? "2025-10-17" : null };
}
const request = (en: string, ar: string, stages: Stages): Request => ({ en, ar, stages });
const rule = (item: string | number, formula: Formula, options: Partial<Omit<Rule,"item" | "formula">> = {}): Rule =>
  ({ item: String(item), formula, ...options });
const filing = (en: string, ar: string, item: string | number, formula: Formula, input?: Label) =>
  request(en, ar, { first: rule(item, formula, { input }) });
const enforcement = (en: string, ar: string, item: number, formula: Formula) =>
  request(en, ar, { execution: rule(item, formula) });

const worker = label("Private-sector worker or heir under Decree-Law 33/2021", "عامل بالقطاع الخاص أو وارثه الخاضع للمرسوم بقانون ٣٣ لسنة ٢٠٢١");
const exemption = rule("33/2021 §55", "exemption", { url: labourUrl });
const labour = court("labour", "Labour court", "المحكمة العمالية", labourUrl, [
  request(worker.en, worker.ar, { first: exemption }),
]);
const mohre = court("mohre", "MOHRE", "وزارة الموارد البشرية والتوطين", "https://www.mohre.gov.ae/en/services/register-labor-complaints-private-sector-employees-2022", [
  filing("Private-sector labour complaint registration", "تسجيل شكوى عمالية للقطاع الخاص", "MOHRE", 0),
]);

const property = label("Full property value", "قيمة العقار بالكامل");
const federal = (id: string, en: string, ar: string, requests: Request[]) =>
  court(id, en, ar, federalUrl, requests);
const ordinary = request("Specified-value dispute (item 4)", "منازعة معلومة القيمة (البند ٤)", {
  first: rule(4, "federal"), appeal: rule(124, percentage(.05, 15000)),
  cassation: rule("116 + 122", 2000, { deposit: 3000, note: label(
    "Federal Supreme Court deposit. Confirm refund and forfeiture conditions with the registry.",
    "تأمين المحكمة الاتحادية العليا. تُراجع شروط الرد والمصادرة مع قلم المحكمة.") }),
  review: rule(131, 1000),
});
const order = rule(26, percentage(.5), { input: label("Payment order fee", "رسم أمر الأداء") });
const common = [
  ordinary,
  filing("Unspecified value", "دعوى غير مقدرة القيمة", 2, 4500),
  request("Urgent dispute", "منازعة مستعجلة", { first: rule(1, 750), appeal: rule(123, 750) }),
  request("Payment order", "أمر أداء", {
    first: rule(25, percentage(.04, 45000, 500)), appeal: order, grievance: order,
  }),
  filing("Other valued action not listed in the schedule (item 27)", "دعوى مقدرة القيمة غير واردة في الجدول (البند ٢٧)", 27, percentage(.02,45000)),
  filing("Judicial custody", "الحراسة القضائية", 3, percentage(.03, 45000), label("Asset value", "قيمة المال")),
  filing("Delivery of passport", "تسليم جواز السفر", 7, 150),
  filing("Signature verification", "صحة التوقيع", 12, 450),
  filing("Ratify or annul arbitral award", "التصديق على حكم التحكيم أو بطلانه", 14, 4500),
  filing("Delivery of documents", "تسليم محررات", 15, 750),
  filing("Contract validity and enforcement", "صحة ونفاذ العقد", 16, percentage(.05, 45000), label("Contract value", "قيمة العقد")),
  filing("Validate attachment", "صحة الحجز", 18, 450),
  filing("Appoint, challenge or remove arbitrator or expert", "تعيين المحكم أو الخبير أو رده أو عزله", 20, 750),
  filing("Permission to sell pledged assets", "الإذن ببيع الأموال المرهونة", 22, percentage(.02, 45000), label("Sale asset value", "قيمة المال المطلوب بيعه")),
  filing("Cancel mortgage", "إلغاء الرهن", 23, 450),
  request("Urgent travel ban", "منع سفر مستعجل", { first: rule(156, 3000, { note: label("Court-ordered security is separate.", "الكفالة التي تقررها المحكمة منفصلة.") }), grievance: rule(130, 450) }),
  request("Order on petition (excluding bans and attachments)", "أمر على عريضة عدا المنع والحجز", { first: rule(158, 450), grievance: rule(130, 450) }),
  request("Urgent precautionary attachment (ordinary assets)", "حجز تحفظي مستعجل على أموال عادية", { first: rule(159, 750), grievance: rule(129, 450), appeal: rule(129, 450) }),
  filing("Attach real estate, aircraft or vessels", "حجز تحفظي على عقار أو طائرة أو سفينة", 101, 7500),
  filing("Expert appointment as standalone action", "ندب خبير بدعوى مستقلة", 157, 750),
];
const federalCourts = [
  federal("civil", "Federal civil court", "المحكمة المدنية الاتحادية", [
    ...common, filing("Civil insolvency", "إشهار الإعسار المدني", 5, 750),
  ]),
  federal("commercial", "Federal commercial court", "المحكمة التجارية الاتحادية", [
    ...common, filing("Bankruptcy, restructuring or preventive settlement", "إفلاس أو إعادة هيكلة أو تسوية وقائية", 6, 750),
    filing("Dissolution or liquidator appointment", "حل الشركة أو تعيين مصفٍ", 17, percentage(.04, 45000, 150), label("Company capital", "رأس مال الشركة")),
  ]),
  federal("property", "Federal real estate disputes", "المنازعات العقارية الاتحادية", [
    filing("Partition or shared use", "إزالة الشيوع أو المهايأة", 8, percentage(.02, 45000), property),
    filing("Partition or shared use among heirs", "إزالة الشيوع أو المهايأة بين الورثة", 9, percentage(.02, 30000), property),
    filing("Easement", "حق الارتفاق", 13, 750),
  ]),
  federal("labour", "Federal labour court", "المحكمة العمالية الاتحادية", [
    request(worker.en, worker.ar, { first: rule("28", "worker") }),
  ]),
  federal("family", "Federal personal status court", "محكمة الأحوال الشخصية الاتحادية", [
    request("Non-exempt personal status claim", "دعوى أحوال شخصية غير معفاة", { first: rule(33, 75), appeal: rule(128, 150) }),
    request("Order on petition", "أمر على عريضة", { first: rule(31, 75), grievance: rule(125, 75) }),
    request("Travel ban", "منع السفر", { first: rule(32, 150), grievance: rule(126, 150) }),
    request("Related monetary dispute between spouses", "منازعة مالية مرتبطة بين الزوجين", { first: rule(35, percentage(.01,45000)), appeal: rule(35, percentage(.01,45000)) }),
    filing("Temporary estate registration", "قيد تركة مؤقت", 30, 0),
    filing("Divide estate or open estate file", "قسمة التركة أو فتح ملف تركة", 34, 750),
    request("Special estate circuit reconsideration", "الرجوع في دائرة التركات الخاصة", {
      review: rule(39, 0, { deposit: 2000, note: label("Deposit forfeited upon judgment rejecting the request. Confirm release arrangements separately.", "يصادر التأمين عند الحكم برفض الطلب. تُراجع إجراءات الرد بشكل مستقل.") }),
    }),
  ]),
  federal("familyRequests", "Federal family applications", "طلبات الأسرة الاتحادية", [
    filing("Appoint or replace guardian or estate liquidator", "تعيين أو استبدال وصي أو مصفي تركة", 21,300),
    filing("Appoint or replace executor outside partition", "تعيين أو استبدال منفذ وصية خارج دعوى القسمة",36,300),
    filing("Seal and inventory estate", "وضع الأختام وجرد التركة",37,750),
    filing("Permission for minor to trade","الإذن للقاصر بممارسة التجارة",43,50),
    filing("Family or estate power of attorney","وكالة أحوال شخصية أو تركات",44,50),
    filing("Marriage contract request","طلب عقد زواج",45,50),
  ]),
  federal("guidance", "Family guidance and mediation", "التوجيه الأسري والوساطة", [
    request("Refer a family dispute", "عرض نزاع أسري", { settlement: rule(29, 0) }),
  ]),
  federal("execution", "Federal execution court", "محكمة التنفيذ الاتحادية", [
    enforcement("Monetary instrument outside family cases", "سند مالي لغير الأحوال الشخصية", 57, percentage(.02,3000,500)),
    enforcement("Instrument of unspecified value", "سند غير مقدر القيمة", 58, 450),
    enforcement("Substantive dispute over enforcement", "منازعة تنفيذ موضوعية", 55, percentage(.02,3000,500)),
    enforcement("Family execution objection", "إشكال تنفيذ أحوال شخصية", 46, 75),
    enforcement("Foreign family judgment", "حكم أجنبي في الأحوال الشخصية", 47, 500),
    enforcement("Other foreign judgment", "حكم أجنبي لغير الأحوال الشخصية", 59, 4500),
    enforcement("First debtor objection", "الإشكال الأول من المحكوم عليه", 63, 750),
    enforcement("Subsequent debtor objection", "إشكال لاحق من المحكوم عليه", 64, 1500),
    enforcement("Third-party objection", "اعتراض من غير أطراف التقاضي", 65, 75),
    request("Execution judge decision outside family cases", "قرار قاضي التنفيذ لغير الأحوال الشخصية", { grievance: rule(117,750), appeal: rule(118,750) }),
    request("Family execution judge decision", "قرار قاضي التنفيذ في الأحوال الشخصية", { grievance: rule(127,50) }),
    enforcement("Travel ban", "منع السفر", 79, 25),
    enforcement("Cancel travel ban", "إلغاء منع السفر", 78, 25),
    enforcement("Stay enforcement", "وقف التنفيذ", 81, 25),
    enforcement("Non-urgent precautionary attachment", "حجز تحفظي غير مستعجل", 87, 25),
    enforcement("Instalments or payment extension", "تقسيط أو مهلة سداد", 94, 25),
    enforcement("First executory formula outside family matters","الصيغة التنفيذية الأولى لغير الأحوال الشخصية",54,100),
    enforcement("Repeat executory formula outside family matters","تكرار الصيغة التنفيذية لغير الأحوال الشخصية",54,300),
    enforcement("Transfer attachment to other assets","نقل الحجز إلى أموال أخرى",56,300),
    enforcement("Stay expedited enforcement","وقف النفاذ المعجل",60,450),
    enforcement("Executory formula for unvalued arbitral award","الصيغة التنفيذية لحكم تحكيم مجهول القيمة",62,750),
    enforcement("Stay pending cassation outside family matters","وقف التنفيذ عند النقض عدا الأحوال الشخصية",66,1500),
    enforcement("Release deposited amount","صرف المبلغ المودع",71,25),
    enforcement("Follow up enforcement","متابعة التنفيذ",72,25),
    enforcement("Join enforcement file","الإشراك في ملف التنفيذ",73,25),
    enforcement("Garnishment","حجز ما للمدين لدى الغير",74,25),
    enforcement("Liquidate guarantee","تسييل كفالة",75,25),
    enforcement("Debtor detention","حبس المنفذ ضده",76,25),
    enforcement("Refer to accounts","تحويل الملف للحسابات",77,25),
    enforcement("Cancel enforcement measures","إلغاء إجراءات التنفيذ",80,25),
    enforcement("Debtor guarantee","كفالة منفذ ضده",82,25),
    enforcement("Auction attached assets","بيع المحجوزات بالمزاد",83,25),
    enforcement("Vehicle renewal permission","الإذن بتجديد ملكية مركبة",84,25),
    enforcement("Trade licence renewal permission","الإذن بتجديد رخصة تجارية",85,25),
    enforcement("Salary deduction","استقطاع من الراتب",86,25),
    enforcement("Cancel precautionary attachment","إلغاء الحجز التحفظي",88,25),
    enforcement("Execution attachment","الحجز التنفيذي",89,25),
    enforcement("Lift execution attachment","إلغاء الحجز التنفيذي",90,25),
    enforcement("Withdraw enforcement case","التنازل عن قضية التنفيذ",92,25),
    enforcement("Schedule hearing","تحديد جلسة",93,25),
    enforcement("Defer instalments","تأجيل الأقساط",96,25),
    enforcement("Enquiry","تحرٍ أو استعلام",97,25),
    enforcement("Financial report", "تقرير مالي", 98, 100),
  ]),
  federal("criminal", "Federal criminal court", "المحكمة الجزائية الاتحادية", [
    ...([["Infraction","مخالفة",35],["Misdemeanour","جنحة",75],["Felony","جناية",150]] as const).map(([en,ar,fee],i) =>
      request(en, ar, { first: rule(133+i, fee), appeal: rule(133+i, fee), cassation: rule(136,300), review: rule(136,300) })),
    filing("Rehabilitation", "رد الاعتبار", 137, 300),
    filing("Return of bail or entrusted funds", "استرداد كفالات أو أمانات", 139, 30),
    filing("Request documents back","سحب مستندات",143,30),
    filing("Passport return or bail substitution","استلام جواز سفر أو استبدال كفالة",144,30),
    filing("Vehicle release","استلام سيارة",145,30),
    filing("Case summary","ملخص القضية",147,30),
    filing("Case progress certificate","شهادة سير الدعوى",150,15),
    filing("Judgment copy for a party","صورة الحكم للخصوم",151,15),
    filing("Judgment copy for non-party","صورة الحكم لغير الخصوم",152,75),
    filing("Clemency", "استرحام", 140, 30),
    filing("Bail request", "تكفيل متهم", 141, 30),
    enforcement("Criminal execution objection", "إشكال في التنفيذ الجزائي", 142, 30),
  ]),
  federal("admin", "Federal administrative court", "المحكمة الإدارية الاتحادية", [
    request("Administrative action", "دعوى إدارية", { first: rule(121,3000), appeal: rule(119,1500), cassation: rule(119,1500) }),
  ]),
  mohre,
];

const difc = court("difc", "DIFC Courts • Small Claims Tribunal", "محاكم مركز دبي المالي العالمي • الدعاوى الصغيرة", difcUrl, [
  ...([["Employment", "عمالية", .02, .01], ["Other", "أخرى", .05, .025]] as const).flatMap(([en,ar,rate,appeal], i) => [
    request(en + " claim", "دعوى " + ar, {
      first: rule(i ? "I.B" : "I.A", percentage(rate,Infinity,100)),
      appeal: rule(i ? "I.E.2" : "I.E.1", percentage(appeal,Infinity,100)),
    }),
    filing(en + " counterclaim", "دعوى متقابلة " + ar, "I.C", percentage(rate,Infinity,100)),
  ]),
  filing("Application", "طلب", "I.D", 50),
]);
const difcCFI = court("difcCFI","DIFC • Court of First Instance","مركز دبي المالي العالمي • المحكمة الابتدائية",difcUrl,[
  filing("Part 7 monetary claim","دعوى مالية وفق الجزء ٧","II.A","part7"),
  filing("Part 7 counterclaim","دعوى متقابلة وفق الجزء ٧","II.B","part7"),
  filing("Part 8 non-monetary claim","دعوى غير مالية وفق الجزء ٨","II.C",5000),
  filing("Part 8 monetary claim","دعوى مالية وفق الجزء ٨","II.D",percentage(.025,130000,5000)),
  request("Transfer from SCT under RDC 53.41", "إحالة من محكمة الدعاوى الصغيرة وفق القاعدة ٥٣٫٤١", {
    first: rule("I.F","part7",{ credit: true, note: label("Only the difference after crediting the SCT filing fee is due.", "يستحق الفرق فقط بعد خصم رسم قيد الدعوى الصغيرة.") }),
  }),
  filing("Arbitral award recognition, enforcement or annulment","الاعتراف بحكم التحكيم أو تنفيذه أو إبطاله","II.F.1","part7"),
  filing("Other Part 8 arbitration claim","دعوى تحكيم أخرى وفق الجزء ٨","II.F.2",5000),
  filing("Technology and construction (Part 56)","التكنولوجيا والبناء (الجزء ٥٦)","II.G","part7"),
  filing("Digital economy (Part 58)","الاقتصاد الرقمي (الجزء ٥٨)","II.H","part7"),
  filing("Proceedings against a newly named party","إجراءات ضد طرف لم يرد اسمه في الدعوى الأصلية","II.J",500),
  filing("Ordinary application without hearing","طلب عادي بلا جلسة","II.K.1.i",300),
  filing("Ordinary application up to two hours","طلب عادي بجلسة لا تتجاوز ساعتين","II.K.1.ii",1000),
  filing("Heavy application or hearing over two hours","طلب معقد أو جلسة تتجاوز ساعتين","II.K.2",2000),
  filing("Urgent Part 25 application with existing DIFC case","طلب مستعجل وفق الجزء ٢٥ بدعوى قائمة لدى المركز","II.K.4.i",2000),
  filing("Urgent Part 25 application with existing case elsewhere","طلب مستعجل وفق الجزء ٢٥ بدعوى قائمة خارج المركز","II.K.4.ii",5000),
]);
const difcAppeal = court("difcAppeal","DIFC • Court of Appeal","مركز دبي المالي العالمي • الاستئناف",difcUrl,[
  request("Appellant or respondent notice","إخطار المستأنف أو المستأنف ضده",{appeal:rule("III",5000)}),
  request("Ordinary application without hearing","طلب عادي بلا جلسة",{appeal:rule("III.A.1",300)}),
  request("Ordinary application up to two hours","طلب عادي حتى ساعتين",{appeal:rule("III.A.2",1000)}),
  request("Hearing exceeding two hours","جلسة تتجاوز ساعتين",{appeal:rule("III.B",2000)}),
]);
const difcExecution = court("difcExecution","DIFC • Enforcement","مركز دبي المالي العالمي • التنفيذ",difcUrl,[
  request("Open Part 45 enforcement only","فتح ملف تنفيذ فقط وفق الجزء ٤٥",{execution:rule("IV.A/B",100)}),
  request("After opening • SCT Part 48","بعد فتح الملف • الدعاوى الصغيرة الجزء ٤٨",{execution:rule("IV.A.1",100)}),
  request("After opening • SCT external letter","بعد فتح الملف • خطاب خارجي للدعاوى الصغيرة",{execution:rule("IV.A.2",0)}),
  request("After opening • SCT Part 50","بعد فتح الملف • الدعاوى الصغيرة الجزء ٥٠",{execution:rule("IV.A.3",300)}),
  request("After opening • SCT procedural application","بعد فتح الملف • طلب إجرائي للدعاوى الصغيرة",{execution:rule("IV.A.5",50)}),
  request("After opening • general Part 48","بعد فتح الملف • التنفيذ العام الجزء ٤٨",{execution:rule("IV.B.1",300)}),
  request("After opening • external judgment in DIFC","بعد فتح الملف • تنفيذ حكم خارجي داخل المركز",{
    execution:rule("IV.B.2",percentage(.01,20000,100),{input:label("Judgment or order amount","قيمة الحكم أو الأمر")}),
  }),
  request("After opening • external letter, general","بعد فتح الملف • خطاب خارجي للتنفيذ العام",{execution:rule("IV.B.3",100)}),
  request("After opening • general Part 50","بعد فتح الملف • التنفيذ العام الجزء ٥٠",{execution:rule("IV.B.4",1300)}),
]);
const moneyClaim = label("Monetary claim", "دعوى مالية");
const nonMoney = label("Non-monetary claim", "دعوى غير مالية");
const adgm = (id: string, en: string, ar: string, requests: Request[]) =>
  court(id, "ADGM • " + en, "سوق أبوظبي العالمي • " + ar, adgmUrl, requests);
function division(id: string, en: string, ar: string, page: number, formula: Formula, fixed: number, appeal?: Formula) {
  const minor = fixed === 500;
  const item = "p." + page;
  const monetary = rule(item, formula, {over: id === "adCivil" ? 100000 : undefined});
  return adgm(id,en,ar,[
    request(moneyClaim.en,moneyClaim.ar,{ first: monetary, ...(appeal ? { appeal: rule(id === "adLease" ? "p.5" : item,appeal) } : {}) }),
    request("Monetary counterclaim","دعوى متقابلة مالية",{ first: monetary }),
    filing(nonMoney.en, nonMoney.ar, item, fixed),
    filing("Non-monetary counterclaim", "دعوى متقابلة غير مالية", item, fixed),
    ...(id === "adCivil" ? [filing("Arbitral award recognition, enforcement or setting aside", "الاعتراف بحكم تحكيم أو تنفيذه أو إبطاله", item, "adgm")] : []),
    ...(minor ? [filing("Default judgment application", "طلب حكم غيابي", "p.6", 100)] : []),
    filing("Ordinary application without hearing", "طلب عادي بلا جلسة", "p.6", minor ? 250 : 500),
    filing("Ordinary application, hearing up to two hours", "طلب عادي بجلسة حتى ساعتين", "p.6", minor ? 250 : 1000),
    filing("Ordinary application, over two hours up to one day", "طلب عادي بجلسة تتجاوز ساعتين حتى يوم", "p.6", minor ? 500 : 3000),
    filing("Freezing injunction", "أمر تجميد", "p.6", minor ? 500 : 5000),
    ...(!minor ? [filing("Evidence for a foreign court", "أدلة لمحكمة خارج الاختصاص", "p.6", 5000)] : []),
    ...(!appeal ? [
      request("Permission to appeal", "إذن بالطعن", { appeal: rule("p.7",minor ? 1000 : 2000) }),
      request("Court of Appeal filing (includes one hearing day)", "قيد استئناف يشمل يوم جلسة", { appeal: rule("p.7",minor ? 2000 : 4000) }),
    ] : []),
    filing("Certified judgment copy", "صورة حكم مصدقة", "p.9", minor ? 0 : 100),
  ]);
}
const adgmCourts = [
  division("adCivil","Civil and commercial (> USD 100,000 for ordinary money claims)","المدنية والتجارية (المطالبات المالية العادية فوق ١٠٠ ألف دولار)",1,"adgm",5000),
  division("adEmployment","Employment","العمل",2,percentage(.02,Infinity,100),500),
  division("adSmall","Small claims","الدعاوى الصغيرة",3,percentage(.03,3000,100),500,percentage(.025,2500,250)),
  division("adReal","Real property excluding short residential leases","العقارات عدا الإيجارات السكنية القصيرة",4,"adgm",5000),
  division("adLease","Short-term residential lease","إيجارات سكنية قصيرة الأجل",4,percentage(.03,Infinity,100),500,percentage(.025,Infinity,250)),
  adgm("adExecution","Recognition and enforcement","الاعتراف والتنفيذ",[
    request("Abu Dhabi court deputation", "إنابة محكمة أبوظبي", { execution: rule("CFI 49",100) }),
    request("Other UAE monetary judgment", "حكم مالي من إمارة أخرى", { execution: rule("CFI 29",percentage(.01,20000,100),{input:label("Judgment value","قيمة الحكم")}) }),
    request("Other UAE non-monetary judgment", "حكم غير مالي من إمارة أخرى", { execution: rule("CFI 29",500) }),
    request("Writ of control", "أمر ضبط الأموال", { execution: rule("Writ of Control",100) }),
  ]),
];
const rdcSettlement = {
  url:"https://rdc.gov.ae/en/eservices/dispute-lawsuit-for-amicable-settlement/",
  note:label("Half the basic claim fee is refunded when conciliation results in settlement.","يرد نصف رسم الطلبات الأساسية عند الصلح بعد طلب التسوية."),
};
const rdc = court("rdc","Rental Disputes Center","مركز فض المنازعات الإيجارية","https://rdc.gov.ae/en/eservices/register-first-instance-lawsuit-rental/",[
  request("Monetary claim excluding rent", "مطالبة مالية عدا الأجرة", {
    first:rule("RDC",percentage(.035,15000,500)),settlement:rule("RDC",percentage(.035,15000,500),rdcSettlement),
  }),
  filing("Eviction, renewal, rent claim or termination", "إخلاء أو تجديد أو مطالبة بالأجرة أو فسخ", "RDC", percentage(.035,20000,500),
    label("Annual rent or full lease value if term differs from one year","الإيجار السنوي أو قيمة العقد إذا كانت مدته تختلف عن سنة")),
  request("Eviction or renewal conciliation","تسوية الإخلاء أو التجديد",{settlement:rule("RDC",percentage(.035,20000,500),{
    ...rdcSettlement,input:label("Annual rent or full lease value for other terms","الإيجار السنوي أو كامل قيمة العقد للمدد الأخرى")})}),
  request("Monetary award • appeal security only","حكم مالي • تأمين الاستئناف فقط",{appeal:rule("RDC","rdcSecurity",{
    securityOnly:true,url:"https://rdc.gov.ae/en/eservices/register-an-appeal-rental/",input:label("Financial award at first instance","المبلغ المحكوم به ابتدائياً"),
    note:label("Refundable security. Process service, knowledge and innovation charges are separate.","تأمين قابل للرد. رسوم الإعلان والمعرفة والابتكار منفصلة.")})}),
  request("Eviction enforcement","تنفيذ الإخلاء",{execution:rule("RDC",percentage(.01,5000),{url:"https://rdc.gov.ae/en/eservices/register-an-execution-proceeding-rental/",input:label("Annual rent","الإيجار السنوي")})}),
  request("One electronic request during enforcement","طلب إلكتروني واحد أثناء التنفيذ",{execution:rule("RDC",20,{url:"https://rdc.gov.ae/en/eservices/register-an-execution-proceeding-rental/"})}),
]);
const sharjah = [
  court("execution","Execution court","محكمة التنفيذ","https://sjd.ae/en/services/MTRmNTU5NGEtMDk1OC00Y2MxLWI2MTUtNjQ1YTUxMTRiNDA2X19lOWE1ZTFiYy1iYTdjLTQyODEtODYzOS0zNGNmYThmODNjYTNfXzI5MWZhODU3LTdjNmUtNDZkYi1iNmUxLTRhYmQxYjM5OGJmOA",[
    request("Cheque, instrument or mortgage • SJD registration service only", "شيك أو سند تنفيذي أو رهن • خدمة التسجيل فقط", { execution: rule("SJD",500,{note:label("SJD service quote only. For judicial execution use Table 8. Confirm overlap before payment.","رسم الخدمة المنشور فقط. للتنفيذ القضائي راجع الجدول ٨ وتحقق من عدم تداخل الرسمين.")}) }),
  ]),
  court("family","Personal status","الأحوال الشخصية","https://sjd.ae/en/services/NGUzMWJmNzctNjU5NC00ZGQxLWI2NGYtODk0ZWNjOTA5NDNkX19lOWE1ZTFiYy1iYTdjLTQyODEtODYzOS0zNGNmYThmODNjYTNfXzQ4M2Y4ZmViLWE3M2EtNDJlMy04YTVjLWEzNTk2NjRhMTBlNA",[
    filing("Urgent family action • urgent service only","دعوى أسرية مستعجلة فقط","SJD",450),
  ]),
  court("notice","Legal notices","الإنذارات القانونية","https://sjd.ae/en/services/NmZmN2I0YzktZDY1My00MTk0LWJkYzUtMTE4NDk3ZjA4M2MyX19lOWE1ZTFiYy1iYTdjLTQyODEtODYzOS0zNGNmYThmODNjYTNfX2M3Y2VmZjBjLWI1OGUtNGU0Yy04YTczLTE1MjMxMDk5Yjg3NA",[
    filing("Request legal notice","طلب إنذار قانوني","SJD",200),
  ]),
  court("criminal","Criminal applications","الطلبات الجزائية","https://sjd.ae/en/services/OTRjMGU2MDktN2VmOS00ZDIyLWE4ZDYtM2I4MjRhMTBiNTRiX19lOWE1ZTFiYy1iYTdjLTQyODEtODYzOS0zNGNmYThmODNjYTNfX2ViOGMzOGFiLTk5ZjktNGIxYi04N2JjLTZkZjc1ZGZkNmQ5MA",[
    filing("Financial or personal bail application","طلب كفالة مالية أو شخصية","SJD",30),
    request("Rehabilitation","رد الاعتبار",{first:rule("SJD",300,{url:"https://sjd.ae/en/services/YWE5NTMxNGItOTZiYi00ZjE3LThhNjItNmU2NjlhMzI1YWIwX19lOWE1ZTFiYy1iYTdjLTQyODEtODYzOS0zNGNmYThmODNjYTNfX2EwOTI5MjZmLTE5Y2MtNDdiZS05ODVmLTk5YTY2NzhmYmRmNw"})}),
  ]),
  labour, mohre,
];
const nonMonetary = court("nonMonetary", "Dubai Courts • Non-monetary execution", "محاكم دبي • التنفيذ غير المالي",dubaiAmendment,[
  request("Ordinary civil judgment awarding non-monetary relief","حكم مدني عادي بطلب غير مالي",{
    execution: rule("2/2019 §35(b,c)",percentage(.2,5000,200),{input:label("Fee collected at first instance","الرسم المحصّل أمام المحكمة الابتدائية")}),
  }),
]);
export const courts: Record<Emirate,Court[]> = {
  dubai: [court("dubai","Dubai Courts","محاكم دبي","https://dlp.dubai.gov.ae/",[]),rdc,difc,difcCFI,difcAppeal,difcExecution,nonMonetary,mohre,...localCourts.dubai],
  abuDhabi: [...adgmCourts,...localCourts.abuDhabi,mohre],
  sharjah: [
    ...localCourts.sharjah.map(court => {
      const service = sharjah.find(item => item.id === court.id && item.id !== "labour");
      if (!service) return court;
      const services = service.requests.map(r => ({
        ...r, stages: Object.fromEntries(Object.entries(r.stages).map(([stage,entry]) =>
          [stage,{...entry,url:entry.url ?? service.url}]))
      }));
      return {...court,requests:[...court.requests,...services]};
    }),
    ...sharjah.filter(c=>c.id === "notice"),mohre,
  ],
  rak: [...localCourts.rak,mohre],
  ajman: [...federalCourts,...localCourts.ajman], fujairah: federalCourts, uaq: federalCourts,
};

export const adgmBands = [
  [10000000,70000,.0015], [5000000,50000,.004], [1000000,30000,.005],
  [500000,20000,.02], [0,0,.04],
];
export function isCountFormula(f?:Formula) {
  return f === "adCount" || f === "rakCount" || f === "pages";
}

export function calculateScheduledFee(court: Court, index: number, stage: JudicialStage, raw: string, previous = "", judgmentAmount = ""): FeeResult {
  const entry = court.requests[index]?.stages[stage];
  const empty: FeeResult = {status:"unsupported", reason:"confirmation", courtFee:null, deposit:null,
    payableNow:null, deferredFee:null, reference:"", rule:""};
  if (!entry) return empty;
  const f = entry.formula;
  if (entry.dubaiInput) {
    if (entry.limit && (parseAmount(previous) ?? 0) > entry.limit) return empty;
    return publishedDubaiFee({...entry.dubaiInput,amount:raw,originalClaim:previous,judgmentAmount,ordinaryProceeding:true});
  }
  if (f === "dubai") return empty;
  if (f === "confirmation") return {...empty,reference:entry.item,deposit:entry.deposit ?? null};
  const value = typeof f === "number" ? 0 : parseAmount(raw);
  if (value === null) return {...empty,status:"invalid",reason:"invalidAmount"};
  if (isCountFormula(f) && (!Number.isInteger(value) || value > 1000))
    return {...empty,status:"invalid",reason:"invalidCount"};
  if ((f === "exemption" && value > 100000) ||
      (entry.over !== undefined && value <= entry.over) ||
      (court.id === "adSmall" && value > 100000)) return empty;
  let fee: number;
  const federal = (entry.url ?? court.url) === federalUrl;
  if (entry.workerAppeal) {
    const original = parseAmount(previous);
    if (original === null) return {...empty,status:"invalid",reason:"invalidOriginalClaim"};
    if (value > original) return empty;
    if (original <= 100000) return {...empty,status:"calculated",reason:undefined,rule:"schedule",
      reference:"33/2021 §55",courtFee:0,deposit:0,payableNow:0};
  }
  if (typeof f === "number") fee = f;
  else if (typeof f === "object") fee = federal || entry.wholeDirham ? wholeDirhamFee(value,f) : applyFee(value, f);
  else if (f === "rdcSecurity") fee = 0;
  else if (f === "pages") fee = 4+value;
  else if (f === "adCount") fee = Math.min(500,50*value);
  else if (f === "rakCount") fee = 200*value;
  else if (f === "rakJudge") {
    if (value === 5000) return empty;
    fee = value > 5000 ? 100 : 30;
  }
  else if (f === "adObjection") {
    if (value > 200000) return empty;
    fee = 300;
  }
  else if (f === "rakValued" || f === "rakPartial") {
    const cap = value <= 500000 ? 20000 : value <= 1000000 ? 30000 : 40000;
    fee = wholeDirhamFee(value,percentage(.06,cap,100));
    if (f === "rakPartial") fee = Math.ceil(fee/2);
  }
  else if (f === "shValued") fee = value <= 500000 ? wholeDirhamFee(value,percentage(.04,20000,500)) :
    20000 + wholeDirhamFee(value-500000,percentage(.06,25000));
  else if (f === "rakWorker" || f === "shWorkerAppeal" || ((federal || entry.wholeDirham) && f === "worker")) {
    const limits = f === "rakWorker" ? percentage(.06,20000) : percentage(.02,f === "worker" ? 45000 : 15000);
    fee = value <= 100000 ? 0 : wholeDirhamFee(value,limits);
  }
  else if (f === "federal") {
    fee = value <= 500000 ? wholeDirhamFee(value,percentage(.04)) :
      20000 + wholeDirhamFee(value-500000,percentage(.06,25000));
  } else if (f === "part7" && value <= 1000000) {
    fee = value <= 500000 ? applyFee(value,percentage(.05,25000,5000)) :
      25000 + applyFee(value-500000,percentage(.01));
  } else if (f === "adgm" || f === "part7") {
    const [floor,base,rate] = adgmBands.find(([floor]) => value > floor)!;
    fee = base + applyFee(value-floor,percentage(rate,(f === "adgm" ? 120000 : 130000)-base));
  } else fee = value <= 100000 ? 0 : applyFee(value,percentage(.02,45000));
  const grossFee = fee;
  if (entry.credit || entry.balance) {
    const paid = parseAmount(previous);
    if (paid === null) return {...empty,status:"invalid",reason:"invalidAmount"};
    if (entry.balance && ![300,1500,4000].includes(paid)) return empty;
    if (paid > fee && !entry.balance) return empty;
    fee = Math.max(0, Math.round((fee-paid)*100)/100);
  }
  const labourExempt = fee === 0 && ["exemption","worker","rakWorker","shWorkerAppeal"].includes(String(f));
  const deposit = f === "rdcSecurity" ? applyFee(value,percentage(.5)) : entry.deposit ?? (labourExempt ? 0 : null);
  return {status:"calculated",rule:"schedule",reference:[entry.legislation, entry.item].filter(Boolean).join(" • "),courtFee:grossFee,
    deposit,payableNow:(entry.deferred ? 0 : fee)+(deposit ?? 0),deferredFee:entry.deferred ? fee : null};
}

export const dubaiLaw = "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Law%20No.%20%2821%29%20of%202015%20Concerning%20Judicial%20Fees%20of%20the%20Dubai%20Courts.html";

export function scheduleExplanation(court: Court, entry: Rule, ar: boolean) {
  const f = entry.formula;
  const currency = court.currency;
  if (entry.workerAppeal) return ar ? "إعفاء حتى ١٠٠ ألف للمطالبة الأصلية، وإلا ٥٪ من المستأنف بحد ١٥ ألفاً." : "Exempt through AED 100,000 on the original claim. Otherwise 5% of the appealed amount up to AED 15,000.";
  if (f === "confirmation") return ar ? "الرسم يتطلب التأكيد" : "Fee requires confirmation";
  if (f === "rdcSecurity") return ar ? "نصف المبلغ المحكوم به ابتدائياً." : "50% of the first-instance financial award.";
  if (f === "adCount") return ar ? "٥٠ درهماً للطلب بحد أقصى ٥٠٠." : "AED 50 per request, capped at AED 500.";
  if (f === "rakCount") return ar ? "٢٠٠ درهم للطلب." : "AED 200 per request.";
  if (f === "pages") return ar ? "٥ دراهم للأولى ودرهم لكل صفحة تالية." : "AED 5 for the first page and AED 1 per additional page.";
  if (f === "adObjection") return ar ? "٣٠٠ درهم حتى ٢٠٠ ألف وما زاد يتطلب التأكيد." : "AED 300 through 200,000. Confirm the assessment base above that threshold.";
  if (f === "rakJudge") return ar ? "٣٠ درهماً دون ٥٠٠٠ و١٠٠ فوقها." : "AED 30 below 5,000 and AED 100 above it.";
  if (f === "rakValued" || f === "rakPartial") return (ar ? "٦٪ بحد أدنى ١٠٠ وسقوف ٢٠ و٣٠ و٤٠ ألفاً عند تجاوز ٥٠٠ ألف ومليون." :
    "6%, minimum AED 100. Caps of 20k, 30k and 40k across AED 500k and 1m boundaries.") +
    (f === "rakPartial" ? (ar ? " نصف الرسم على الجزء المطعون فيه." : " Half the fee on the appealed portion.") : "");
  if (f === "shValued") return ar ? "٤٪ لأول ٥٠٠ ألف ثم ٦٪ للزيادة، بين ٥٠٠ و٤٥ ألف درهم." : "4% on first AED 500,000 then 6% on excess. Minimum 500, maximum 45,000.";
  if (f === "rakWorker" || f === "shWorkerAppeal") return ar ? (f === "rakWorker" ? "إعفاء حتى ١٠٠ ألف ثم ٦٪ من كامل القيمة بسقف ٢٠ ألف درهم." : "إعفاء حتى ١٠٠ ألف ثم ٢٪ من كامل القيمة بسقف ١٥ ألف درهم.") : "Exempt through AED 100,000. Above that, on the full amount " + (f === "rakWorker" ? "6% (max AED 20,000)" : "2% (max AED 15,000)");
  if (entry.deposit && f === 0) return ar ? "التأمين فقط وفق هذا البند." : "This item specifies security only.";
  if (typeof f === "number") return f === 0
    ? (ar ? "لا يوجد رسم قضائي لهذا البند." : "No judicial fee for this item.")
    : (ar ? "رسم ثابت" : "Fixed fee") + " " + currency + " " + f;
  if (typeof f === "object") return Number((f.rate * 100).toFixed(4)) + "% " + currency +
    (f.minimum ? (ar ? " • الحد الأدنى " : " • minimum ") + f.minimum : "") +
    (Number.isFinite(f.maximum) ? (ar ? " • الحد الأقصى " : " • maximum ") + f.maximum : "");
  if (f === "federal") return ar ? "٤٪ لأول ٥٠٠ ألف درهم و٦٪ للزيادة بحد أقصى ٤٥ ألف درهم." :
    "4% on the first AED 500,000 plus 6% on the excess, capped at AED 45,000.";
  if (f === "part7") return ar ? "شرائح بالدولار حتى ٥٠٠ ألف ثم مليون ثم ٥ و١٠ ملايين وما زاد بنسب ٥٪ و١٪ و٠٫٥٪ و٠٫٤٪ و٠٫١٥٪، من ٥ آلاف إلى ١٣٠ ألف دولار." :
    "Marginal rates of 5%, 1%, 0.5%, 0.4% and 0.15% at USD 500k, 1m, 5m and 10m. Minimum USD 5,000, maximum USD 130,000.";
  if (f === "adgm") return ar ? "شرائح بالدولار حتى ٥٠٠ ألف ثم مليون ثم ٥ و١٠ ملايين وما زاد، بنسب ٤٪ و٢٪ و٠٫٥٪ و٠٫٤٪ و٠٫١٥٪، بسقف ١٢٠ ألف دولار." :
    "Marginal rates of 4%, 2%, 0.5%, 0.4% and 0.15% at USD 500k, 1m, 5m and 10m breakpoints. USD 120,000 cap.";
  const threshold = ar ? "إعفاء حتى ١٠٠ ألف درهم وفق المادة ٥٥ من المرسوم بقانون ٣٣ لسنة ٢٠٢١." :
    "Exempt through AED 100,000 under Decree-Law 33/2021, Article 55.";
  return f === "exemption" ? threshold : threshold + (ar ? " فوق ذلك ٢٪ من كامل المطالبة بحد أقصى ٤٥ ألف درهم." :
    " Above that, 2% on the whole claim up to AED 45,000 in fees.");
}

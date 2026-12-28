import type { Court, Rule, Request, Stages, Formula } from "./schedules";
import type { JudicialStage } from "./types";

export const localSources = {
  abuDhabi: "https://www.abudhabi.gov.ae/-/media/sites/adgov/gazettes/2017/ar/2017-e7-1-ar.ashx",
  sharjah: "https://legaldpt.shj.ae/core/StaticFiles/Resources/Legislation/e65a237f-6808-4ccd-b637-7410a9a54077.pdf",
  sharjahLaw: "https://legaldpt.shj.ae/core/StaticFiles/Resources/Legislation/273d33c4-854a-4e75-8f69-2185f66e9d46.pdf",
  rak: "https://www.rakmediaoffice.ae/wp-content/uploads/2023/11/%D8%A7%D9%84%D9%82%D8%A7%D9%86%D9%88%D9%86-%D8%B1%D9%82%D9%85-16-%D9%84%D8%B3%D9%86%D8%A9-2023-%D8%A8%D8%B4%D8%A7%D9%94%D9%86-%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%85-%D8%A7%D9%84%D9%82%D8%B6%D8%A7%D9%8A%D9%94%D9%8A%D8%A9-%D9%81%D9%8A-%D8%A7%D9%95%D9%85%D8%A7%D8%B1%D8%A9-%D8%B1%D8%A7%D9%94%D8%B3-%D8%A7%D9%84%D8%AE%D9%8A%D9%85%D8%A9-1.pdf",
  rakAmendment: "https://www.rak.ae/wps/portal/rak/legislative-committee/legislation-search/%21ut/p/z1/04_Sj9CPykssy0xPLMnMz0vMAfIjo8ziLTzczYzcDYx8_d2MjQ0CDcMsHf3NLN2Dzcz0w8EKTAwNjYwsTQx9LQwsLA0cvYINw8KcnQw9vI31o3BLu7gaE9BvYQLWT9B-AxzA0YCw_ih8TgT7AK8CkBPBCvC5Aa8rPM30gxOL9AtyQ0MjDDI9dR0VFQEv0_SK/p0/IZ7_8HG62G02MOF330Q1V9AO69GSM4%3DCZ6_8HG62G02MOF330Q1V9AO69GS66%3DMElegislationNo%212024-2-3%3Daction%21defaultpage%3D%3D/",
  ajman: "https://ajmanlegal.gov.ae/assets/download/460974ef/%D8%A7%D9%84%D8%AC%D8%B1%D9%8A%D8%AF%D8%A9%20%D8%A7%D9%84%D8%B1%D8%B3%D9%85%D9%8A%D8%A9%20%D9%84%D8%B4%D9%87%D8%B1%20%D9%81%D8%A8%D8%B1%D8%A7%D9%8A%D8%B1%20%D9%84%D8%B9%D8%A7%D9%85%202026.pdf.aspx",
  dubai: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Law%20No.%20%2821%29%20of%202015%20Concerning%20Judicial%20Fees%20of%20the%20Dubai%20Courts.html",
  dubai2020: "https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20%287%29%20of%202020%20Amending%20Law%20No.%20%2821%29%20of%202015%20Concerning%20Judicial%20Fees%20of%20the%20Dubai%20Courts.pdf",
};
type Region = "abuDhabi" | "sharjah" | "rak" | "ajman" | "dubai";
const law = { abuDhabi:"13/2017", sharjah:"62/2025", rak:"16/2023", ajman:"2/2026", dubai:"21/2015" };
const dates: Partial<Record<Region,string>> = { sharjah:"2025-12-30", rak:"2023-11-16", ajman:"2026-03-01" };
function authority(region: Region,id:string,en:string,ar:string,requests:Request[]): Court {
  for (const request of requests) for (const entry of Object.values(request.stages)) {
    entry.url ??= localSources[region];
    entry.legislation ??= entry.url === localSources.dubai2020 ? "7/2020" : law[region];
    entry.wholeDirham ??= region !== "ajman";
  }
  return {id,en,ar,requests,currency:"AED",url:localSources[region],effective:dates[region] ?? null,verification:"published schedule"};
}

const label = (en:string, ar:string) => ({en,ar});
const pct = (rate:number, minimum=0, maximum=Infinity) => ({rate,minimum,maximum});
const paid = label("Fee collected at first instance","الرسم المحصّل ابتدائياً");
const orderFee = label("Payment order fee","رسم أمر الأداء");
const appealed = label("Appealed amount","القيمة المستأنفة");
const asset = label("Value of the relevant asset","قيمة المال المعني");
const bid = label("Auction price","ثمن رسو المزاد");
const count = label("Number of chargeable requests","عدد الطلبات الخاضعة للرسم");
const grant = label("Full fee refunded if this request is granted.","يرد الرسم كاملاً عند إجابة هذا الطلب.");
const pending = (item:string) => fee(item,"confirmation");
function fee(item:number|string,formula:Formula,extra:Partial<Rule>={}):Rule {
  return {item:String(item),formula,...extra};
}
function req(en:string,ar:string,stages:Stages):Request { return {en,ar,stages}; }
function first(en:string,ar:string,item:string|number,formula:Formula,extra:Partial<Rule>={}) {
  return req(en,ar,{first:fee(item,formula,extra)});
}
type Fixed = [string|number,number,string,string];
function fixed(rows:Fixed[],stage:JudicialStage="first"):Request[] {
  return rows.map(([item,value,en,ar])=>req(en,ar,{[stage]:fee(item,value)}));
}
const exempt = (item:string) => fee(item,0,{deposit:0,note:label("Statutory exemption for this eligible applicant.","إعفاء قانوني لمقدم الطلب المستحق.")});
function exemptPath(item:string) {
  const zero = exempt(item);
  return {first:zero,appeal:zero,cassation:zero,execution:zero};
}
const specialAppeal = label("One deposit per joint petition. Forfeited if the appeal is legally impermissible. Returned on a ruling in the appellant’s favour.",
  "تأمين واحد للصحيفة المشتركة. يصادر عند الحكم بعدم جواز الاستئناف ويرد عند الحكم لصالح المستأنف.");
const adSecurity = label("One deposit per joint petition. Refunded on a favourable ruling. Forfeited on rejection, inadmissibility or legal impermissibility.",
  "تأمين واحد للصحيفة المشتركة، يرد عند الحكم لصالح الطاعن ويصادر عند الرفض أو عدم القبول أو عدم الجواز.");
const adBalance = label("After final judgment, collect only any remaining Article 28 balance, crediting the filing fee.",
  "يستوفى بعد الحكم النهائي باقي رسم المادة ٢٨ فقط بعد خصم الرسم المدفوع.");
const adValued = pct(.05,100,40000);
const adAppeal = pct(.05,100,10000);
const adLater = {
  cassation:fee("36,38",2000,{deposit:3000,note:adSecurity}),
  review:fee("42,44",1000,{deposit:500,note:adSecurity}),
};
function adClaims() {
  return [
    req("Valued claim • ordinary appeal","دعوى معلومة القيمة • استئناف عادي",{
      first:fee(28,adValued),appeal:fee(31,adAppeal,{input:appealed}),...adLater}),
    req("Valued claim • special appeal subject to Article 32","استئناف معلوم القيمة خاضع للمادة ٣٢",{
      appeal:fee("31,32",adAppeal,{input:appealed,deposit:2000,note:specialAppeal})}),
    req("Incidental issue • half ordinary appeal fee","مسألة فرعية • نصف رسم الاستئناف العادي",{
      appeal:fee("31(3)",pct(.5),{input:label("Full applicable appeal fee","رسم الاستئناف الكامل")})}),
    ...([["Minor","جزئية",1500],["Major","كلية",4000],["Urgent","مستعجلة",300]] as const).map(([en,ar,n])=>
      req(en+" claim of unknown value","دعوى "+ar+" غير معلومة القيمة",{
        first:fee("29(1)",n,{note:adBalance}),appeal:fee("31(3)",n===300?500:2000)})),
    first("Unvalued filing • balance after final judgment","دعوى غير مقدرة • الباقي بعد الحكم النهائي","29(1)(d),28",adValued,{
      balance:true,input:label("Final assessed claim value","القيمة النهائية المقدرة للدعوى"),note:adBalance}),
    req("Payment order","أمر أداء",{first:fee(28,adValued),grievance:fee("60/30",pct(.5),{input:orderFee})}),
    req("Civil travel ban","منع السفر المدني",{first:fee("60/27",400),grievance:fee("60/28",200)}),
    req("Order on petition","أمر على عريضة",{first:fee("60/26",300),grievance:fee("60/29",300)}),
    req("Precautionary attachment of movables","حجز تحفظي على منقول",{first:fee("60/10",750),grievance:fee("60/14",300)}),
    req("Attach real estate, ships or aircraft","حجز عقار أو سفينة أو طائرة",{first:fee("60/9",7500),grievance:fee("60/14",300)}),
    first("Permission to sell pledged assets","الإذن ببيع مال مرهون","60/6",pct(.02,0,10000),{input:asset}),
    first("Interpret judgment","تفسير الحكم","60/24,25",300,{note:grant}),
    first("Challenge judge","رد القاضي","60/1,25",7500,{note:grant}),
    ...fixed([
      [14,500,"Party-requested joinder","إدخال بطلب الخصم"],[14,0,"Court-ordered joinder","إدخال بأمر المحكمة"],
      ["29(2)",300,"Delivery of documents only","تسليم المستندات فقط"],
      ["60/2",750,"Appoint or remove arbitrators","تعيين المحكمين أو عزلهم"],
      ["60/3",1500,"Challenge arbitrator or expert","رد محكم أو خبير"],
      ["60/4",750,"Appoint expert","ندب خبير"],["60/5",200,"Offer or deposit","عرض أو إيداع"],
      ["60/8",300,"Standalone confirmation of attachment","صحة الحجز استقلالاً"],
      ["60/25",150,"Deliver passport","تسليم جواز السفر"],["60/31",450,"Reinstate struck case","تجديد دعوى مشطوبة"],
      ["60/41",500,"Signature validation","صحة التوقيع"],
    ]),
    req("Stay pending cassation or review","وقف التنفيذ أثناء النقض أو الالتماس",{cassation:fee(37,1000),review:fee(43,200)}),
    req("Arbitral award ratification or annulment","التصديق على حكم التحكيم أو إبطاله",{first:fee("60/55",5000)}),
  ];
}
const adFamily = {
  appeal:fee(34,100),cassation:fee("39,41",500,{deposit:1000,note:label("One deposit per joint petition. Refund on favourable ruling. Article 41 does not specify forfeiture.","تأمين واحد للصحيفة المشتركة يرد عند الحكم لصالح الطاعن. لم تحدد المادة ٤١ المصادرة.")}),
  review:fee("45,47",300,{deposit:500,note:adSecurity}),execution:fee(58,200),
};
const abuDhabi = [
  authority("abuDhabi","civil","Abu Dhabi civil court","المحكمة المدنية بأبوظبي",[
    ...adClaims(),
    req("Statutorily exempt public entity","جهة عامة معفاة بنص القانون",exemptPath("24(1)(a),24(4)")),
    req("Enforcing disability rights under Law 29/2006","إنفاذ حقوق أصحاب الهمم وفق القانون ٢٩ لسنة ٢٠٠٦",exemptPath("24(1)(c),24(4)")),
    first("Civil insolvency","إثبات الإعسار المدني","29(2)",300),
    req("Cancellation of administrative decision","إلغاء قرار إداري",exemptPath("24(1)")),
  ]),
  authority("abuDhabi","commercial","Abu Dhabi commercial court","المحكمة التجارية بأبوظبي",[
    ...adClaims(),first("Bankruptcy, restructuring or preventive composition","إفلاس أو إعادة هيكلة أو صلح واقٍ","29(3)",1000),
  ]),
  authority("abuDhabi","property","Real estate disputes","المنازعات العقارية",[
    req("Ownership of valued property","ملكية عقار معلوم القيمة",{first:fee("16(1),28",adValued,{input:asset}),appeal:fee(31,adAppeal,{input:appealed}),...adLater}),
    first("Contract validity or rescission","صحة العقد أو فسخه","16(3),28",adValued,{input:label("Contract or specified disputed value","قيمة العقد أو الجزء المتنازع عليه")}),
  ]),
  authority("abuDhabi","rental","Rental disputes committees","لجان فض المنازعات الإيجارية",[
    first("Rent arrears alone","سداد الأجرة فقط","16(4),28",adValued),
    first("Renewal, previous single annual term","تجديد لمدة سابقة سنوية واحدة","16(4),28",adValued,{input:label("Previous annual rent","الإيجار السنوي السابق")}),
    req("Eviction, termination or possession","إخلاء أو فسخ أو تمكين",{first:pending("16(4)"),appeal:pending("rental appeal")}),
  ]),
  authority("abuDhabi","labour","Labour court","المحكمة العمالية",[
    req("Worker, domestic worker or beneficiary claiming employment entitlements","عامل أو خادم منزل أو مستحق يطالب بحقوق العمل",exemptPath("24(1)(b),24(4)")),
    req("Employer claim","دعوى صاحب العمل",{first:pending("employer"),appeal:pending("employer")}),
  ]),
  authority("abuDhabi","family","Personal status","الأحوال الشخصية",[
    req("Ordinary non-exempt requests","طلبات عادية غير معفاة",{first:fee(30,"adCount",{input:count}),...adFamily}),
    req("Maintenance applicant and related relief","طالب النفقة والطلبات المرتبطة",exemptPath("24(1)(d),24(4)")),
    req("Petition","أمر على عريضة",{first:fee("60/26",100),grievance:fee("60/29",50)}),
    req("Travel ban","منع السفر",{first:fee("60/27",100),grievance:fee("60/28",50)}),
    req("Stay pending appeal to cassation or review","وقف التنفيذ عند النقض أو الالتماس",{cassation:fee(40,100),review:fee(46,100)}),
    ...fixed([[35,50,"Appealable preliminary decision","قرار تمهيدي قابل للاستئناف"]],"appeal"),
    ...fixed([["60/43",500,"Establish paternity","إثبات النسب"],["60/44",1000,"Deny paternity","إنكار النسب"],
      ["60/19",150,"Open estate file","فتح ملف تركة"],["60/18",500,"Seal and inventory estate","ختم التركة وجردها"],
      ["60/47",1000,"Confirm will","ثبوت وصية"],["60/48",1000,"Revoke will","رجوع عن وصية"],["60/49",2000,"Invalidate will","بطلان وصية"],
      ["60/50",200,"Establish absence","إثبات الغيبة"],["60/25",50,"Deliver passport","تسليم جواز سفر"]]),
    req("Verify death or heirship","تحقيق الوفاة أو الوراثة",{first:exempt("24(1)(f)")}),
  ]),
  authority("abuDhabi","execution","Execution court","محكمة التنفيذ",[
    req("Valued civil instrument","سند مدني معلوم القيمة",{execution:fee(55,pct(.02,100,3000),{input:label("Instrument value including fees and costs","قيمة السند شاملة الرسوم والمصاريف")})}),
    req("Execution objection, valued property","إشكال تنفيذ معلوم القيمة",{execution:fee("56(4)","adObjection",{input:asset,note:label("For values over AED 200,000, confirm the percentage base before payment.","للقيم فوق ٢٠٠ ألف درهم يرجى تأكيد أساس النسبة قبل الدفع.")})}),
    req("Property auction or resale","مزاد عقاري أو إعادة بيع",{execution:fee(57,pct(.03,0,10000),{input:bid})}),
    req("Execution judge decision","قرار قاضي التنفيذ",{appeal:fee(33,500)}),
    ...fixed([[55,300,"Unvalued civil instrument","سند مدني غير معلوم القيمة"],["56(1)",200,"Joinder objection","اعتراض على الإشراك"],
      ["56(2)",500,"Distribution objection","الاعتراض على التوزيع"],["56(3)",300,"Unvalued objection","إشكال غير معلوم القيمة"],
      [58,200,"Non-exempt family judgment","حكم أسري غير معفى"],[59,300,"Family objection","إشكال أسري"],["60/52",300,"Travel ban","منع سفر"],["60/56",1000,"Foreign civil judgment","حكم مدني أجنبي"],["60/56",100,"Foreign family judgment","حكم أسري أجنبي"],["60/51",300,"Debtor detention","حبس المدين"]],"execution"),
  ]),
  authority("abuDhabi","guidance","Family guidance","التوجيه الأسري",[req("Refer family dispute","عرض نزاع أسري",{settlement:pending("guidance")})]),
];

const shAppeal = label("Ordinary appeal fee only. Confirm security under Law 8/2025 Article 24 and Decision 62/2025 Table 7. Article 9 special appeals are separate.",
  "رسم الاستئناف العادي فقط. يراجع التأمين وفق المادة ٢٤ من القانون ٨ لسنة ٢٠٢٥ والجدول ٧ من القرار ٦٢ لسنة ٢٠٢٥. للمادة ٩ حالات خاصة.");
const shSecurity = label("Table 7 forfeits this deposit on a judgment rejecting the request. Confirm release separately.",
  "يصادر التأمين عند الحكم برفض الطلب وفق الجدول ٧. تراجع إجراءات الرد بشكل مستقل.");
const shCassation = fee("6/1,7/5",2000,{deposit:3000,note:label(
  "One joint deposit. Refunded if admission ends litigation. Forfeited on inadmissibility, impermissibility or rejection in whole or part under Article 24.",
  "تأمين واحد للصحيفة المشتركة يرد بقبول الطعن وإنهاء الخصومة ويصادر لعدم القبول أو عدم الجواز أو الرفض كلياً أو جزئياً وفق المادة ٢٤.")});
const shReview = fee("6/19,7/2",1000,{deposit:500,note:shSecurity});
function shClaims() {
  const challenge = fee("6/13",pct(.5),{input:orderFee});
  return [
    req("Valued claim • ordinary appeal","دعوى معلومة القيمة • استئناف عادي",{
      first:fee("2/2","shValued"),appeal:fee("6/5",pct(.05,0,15000),{input:appealed,note:shAppeal}),
      cassation:shCassation,review:shReview}),
    req("Special valued appeal under Article 160","استئناف معلوم القيمة وفق المادة ١٦٠",{
      appeal:fee("6/5,7/1",pct(.05,0,15000),{input:appealed,deposit:2000,note:specialAppeal})}),
    req("Unvalued claim","دعوى غير مقدرة القيمة",{first:fee("2/3",4500),appeal:pending("6/5"),cassation:shCassation,review:shReview}),
    req("Payment order","أمر أداء",{first:fee("2/6",pct(.04,500,45000)),grievance:challenge,appeal:challenge}),
    req("Urgent action","دعوى مستعجلة",{first:fee("1/1",750),appeal:fee("6/4",750)}),
    req("Travel ban for one person","منع السفر لشخص واحد",{first:fee("1/2",3000,{note:label("Any court-ordered guarantee is separate.","لا يشمل الكفالة التي تقررها المحكمة.")}),grievance:fee("6/18",450),appeal:fee("6/18",450)}),
    req("Ordinary order on petition","أمر عادي على عريضة",{first:fee("1/4",450),grievance:fee("6/18",450),appeal:fee("6/18",450)}),
    req("Urgent attachment of ordinary assets","حجز تحفظي مستعجل على أموال عادية",{first:fee("1/6",750),grievance:fee("6/17",450),appeal:fee("6/17",450)}),
    req("Passport or identity surrender","تسليم جواز أو هوية",{first:fee("1/5",150),appeal:fee("1/5",150)}),
    first("Judicial custody of valued assets","حراسة قضائية معلومة القيمة","2/5",pct(.03,0,45000),{input:asset}),
    first("Contract validity or enforcement","صحة العقد أو نفاذه","2/8",pct(.05,0,45000),{input:label("Contract value","قيمة العقد")}),
    first("Permission to sell pledged asset per contract","بيع مال مرهون لكل عقد","2/10",pct(.02,0,45000),{input:asset}),
    first("Interpretation or omitted relief","تفسير أو إغفال طلبات","2/24",450,{note:grant}),
    first("Recusal of a judge","رد القاضي","2/14,7/8",5000,{deposit:5000,note:shSecurity}),
    first("Unlisted valued request","طلب مقدر القيمة غير وارد بالجدول","2/26",pct(.04,500,45000)),
    req("Signature validation","صحة التوقيع",{first:fee("2/17",450),appeal:fee("2/17",450)}),
    req("Reversal of final cassation ruling","الرجوع عن حكم النقض البات",{review:fee("6/21,7/3",1000,{deposit:2000,note:shSecurity})}),
    ...fixed([["1/3",750,"Standalone expert appointment","ندب خبير استقلالاً"],["1/7",7500,"Attach realty, aircraft or vessels","حجز عقار أو طائرة أو سفينة"],
      ["2/5",10000,"Unvalued judicial custody","حراسة غير معلومة القيمة"],["2/13",7500,"Action against judge or prosecutor","مخاصمة قاض أو عضو نيابة"],
      ["2/16",4500,"Confirm or annul arbitration award","تصديق أو إبطال حكم تحكيم"],["2/18",450,"Confirm attachment","صحة الحجز"],
      ["2/19",750,"Deliver non-commercial documents","تسليم محررات غير تجارية"],["2/20",300,"Temporary manager","مدير مؤقت"],
      ["2/21",750,"Appoint arbitrator or expert","تعيين محكم أو خبير"],["2/22",750,"Challenge or remove arbitrator or expert","رد أو عزل محكم أو خبير"],
      ["2/23",450,"Cancel mortgage","إلغاء الرهن"],["2/25",500,"Set-off","مقاصة"]]),
  ];
}
const shRentNote = label("Base fee only. Research AED 10 and collection AED 10.50 are separate.",
  "الرسم الأساسي فقط. يضاف ١٠ دراهم للبحث العلمي و١٠٫٥٠ درهم للتحصيل.");
const shRentStages = {
  first:fee("Registration",pct(.02,500,10000),{legislation:"Sharjah Municipality",wholeDirham:false,url:"https://shjmun.gov.ae/servicedirectory/details/683d3a96ff3e1753c064e6ac",note:shRentNote,input:label("Contract value","قيمة العقد")}),
  appeal:fee("Appeal",pct(.03,1000,15000),{legislation:"Sharjah Municipality",wholeDirham:false,url:"https://www.shjmun.gov.ae/servicedirectory/details/683d3a96ff3e1753c064e6ab",note:shRentNote,input:label("Rent stated in the ruling","القيمة الإيجارية في الحكم")}),
};
const sharjah = [
  authority("sharjah","civil","Sharjah civil court","المحكمة المدنية بالشارقة",[
    ...shClaims(),
    req("Government entity excluding government-owned companies","جهة حكومية عدا الشركات المملوكة للحكومة",exemptPath("§3, Law 8/2025 §37")),
    req("Civil insolvency","الإعسار المدني",{first:fee("2/11",750),appeal:fee("2/11",750)})]),
  authority("sharjah","commercial","Sharjah commercial court","المحكمة التجارية بالشارقة",[
    ...shClaims(),req("Bankruptcy, restructuring or preventive settlement","إفلاس أو إعادة هيكلة أو تسوية وقائية",{first:fee("2/12",750),appeal:fee("2/12",750)}),
    first("Dissolve company or appoint liquidator","حل شركة أو تعيين مصفٍ","2/9",pct(.04,500,45000),{input:label("Company capital","رأس مال الشركة")}),
    req("Add or remove partner","إدخال أو إخراج شريك",{first:fee("2/15",5000),appeal:fee("6/6",2500)})]),
  authority("sharjah","property","Real estate disputes","المنازعات العقارية",[
    first("Partition or shared use","إزالة الشيوع أو المهايأة","2/7",pct(.02,0,45000),{input:label("Full property value","كامل قيمة العقار")})]),
  authority("sharjah","conciliation","Mediation and conciliation centre","مركز الوساطة والتوفيق",[
    req("Refer dispute","عرض نزاع",{settlement:fee("2/1",500)})]),
  authority("sharjah","guidance","Family guidance","التوجيه الأسري",[req("Refer dispute","عرض نزاع",{settlement:fee("4/1",0)})]),
  authority("sharjah","labour","Labour court","المحكمة العمالية",[
    req("Private-sector worker or heir • entire claim","عامل بالقطاع الخاص أو وارثه • كامل المطالبة",{
      first:fee("3/1","worker"),appeal:fee("3/2","shWorkerAppeal"),execution:fee("Law 8/2025 §33","exemption",{input:label("Original claim value","قيمة الدعوى الأصلية")})}),
    first("Residence cancellation","إلغاء إقامة","3/3",200),
    req("Employer claim","دعوى صاحب العمل",{first:pending("employer"),appeal:pending("employer")})]),
  authority("sharjah","family","Personal status","الأحوال الشخصية",[
    req("Non-exempt personal status claim","دعوى غير معفاة",{first:fee("4/2",75),appeal:fee("6/8",150),review:fee("6/20,7/2",100,{deposit:500,note:shSecurity}),cassation:pending("6/1")}),
    req("Maintenance claimant or eligible custodian","طالب النفقة أو الحاضنة المستحقة",exemptPath("Law 8/2025 §33,37")),
    req("Family petition under Table 4","أمر على عريضة وفق الجدول ٤",{first:fee("4/3",75),grievance:fee("6/14",75)}),
    req("Travel ban","منع السفر",{first:fee("4/4",150),grievance:fee("6/15",150)}),
    first("Interpretation or omitted relief","تفسير أو إغفال طلبات","4/5",100,{note:grant}),
    req("Related financial dispute between spouses","منازعة مالية مرتبطة بين الزوجين",{first:fee("4/6",pct(.01,500,45000)),appeal:fee("4/6",pct(.01,500,45000))}),
    req("Reversal in special estate circuit","رجوع في دائرة التركات الخاصة",{review:fee("4/14,7/4",0,{deposit:2000,note:shSecurity})}),
    ...fixed([["4/7",1000,"Establish or deny paternity","إثبات أو إنكار النسب"],["4/8",500,"Interdiction or lifting it","الحجر أو رفعه"],
      ["4/9",1000,"Confirm, revoke or invalidate will","ثبوت أو رجوع أو بطلان وصية"],["4/10",500,"Establish absence","إثبات الغيبة"],
      ["4/11",750,"Open or divide estate","فتح أو قسمة تركة"],["4/12",0,"Temporary estate registration","قيد تركة مؤقت"],
      ["4/13",300,"Executor or guardian outside partition","منفذ وصية أو وصي خارج القسمة"],["4/16",100,"Unlisted unvalued family request","طلب أسري غير مقدر غير وارد بالجدول"]])]),
  authority("sharjah","execution","Execution court","محكمة التنفيذ",[
    req("Monetary instrument outside family cases","سند مالي غير أسري",{execution:fee("8/20",pct(.02,500,3000))}),
    req("Cheque enforcement","تنفيذ شيك",{execution:fee("8/2",pct(.02,500,45000))}),
    req("Substantive enforcement dispute","منازعة تنفيذ موضوعية",{execution:fee("8/1",pct(.02,500,3000)),appeal:fee("6/10",pct(.02,500,3000),{input:appealed})}),
    req("Foreign judgment or award outside family matters","حكم أجنبي أو تحكيم أجنبي غير أسري",{execution:fee("8/3",4500),appeal:fee("6/9",pct(.02,0,15000),{input:appealed})}),
    req("First debtor objection","الإشكال الأول للمدين",{execution:fee("8/4,7/6",750,{deposit:5000,note:shSecurity})}),
    req("Subsequent debtor objection","إشكال لاحق للمدين",{execution:fee("8/5,7/6",1500,{deposit:5000,note:shSecurity})}),
    req("Execution judge decision","قرار قاضي التنفيذ",{appeal:fee("6/11",750),grievance:fee("6/12",750)}),
    req("Family execution judge decision","قرار تنفيذ أسري",{appeal:fee("6/16",50),grievance:fee("6/16",50)}),
    req("Movable auction purchase","شراء منقول بالمزاد",{execution:fee("8/16",pct(.03,0,15000),{input:bid})}),
    req("Real property auction excluding estates","مزاد عقار من غير التركات",{execution:fee("8/18",pct(.03,0,15000),{input:bid})}),
    req("Movable resale","إعادة بيع منقول",{execution:fee("8/17",pct(.01,0,1500),{input:bid})}),
    req("Real property resale","إعادة بيع عقار",{execution:fee("8/19",pct(.01,0,15000),{input:bid})}),
    ...fixed([["8/8",100,"First executory formula outside family matters","صيغة تنفيذية أولى لغير الأسرة"],
      ["8/8",300,"Repeat executory formula outside family matters","تكرار الصيغة لغير الأسرة"],["8/10",1500,"Challenge business sale","اعتراض على بيع محل"],
      ["8/11",1500,"Deposit trade marks or patent specifications","إيداع علامات أو مواصفات اختراعات"],
      ["8/12",200,"Deposit rent or keys","إيداع أجرة أو مفاتيح"],["8/13",300,"Limit or transfer attachment","قصر أو نقل الحجز"],
      ["8/14",300,"Challenge sale conditions","اعتراض على شروط البيع"],["8/15",450,"Joinder or distribution objection","اعتراض على الإشراك أو التوزيع"],
      ["8/25",750,"Civil stay pending review","وقف الحكم الملتمس فيه لغير الأسرة"],["8/26",300,"Offer funds or movables","عرض نقود أو منقولات"],
      ["8/27",450,"Deposit funds or securities","إيداع نقود أو سندات"],["8/31",25,"Compel appearance","ضبط وإحضار"],
      ["8/32",25,"Arrest warrant","أمر قبض"],["8/35",200,"Lock service","خدمة الأقفال"],["8/36",300,"Execution officer visit","انتقال مأمور التنفيذ"],
      ["8/37",200,"Qualifying repeat visit","إعادة انتقال بسبب التنفيذ أو المنفذ له"],["8/38",50,"Judicial deputation","إنابة قضائية"],
      ["8/39",25,"Unlisted execution request","طلب تنفيذ آخر غير مدرج"],["8/6",75,"Third-party objection","اعتراض الغير"],["8/7",75,"Family objection","إشكال أسري"],["8/9",500,"Foreign family judgment","حكم أسري أجنبي"],
      ["8/21",450,"Unvalued instrument","سند غير مقدر"],["8/22",500,"Civil stay","وقف تنفيذ مدني"],["8/23",100,"Family stay","وقف تنفيذ أسري"],
      ["8/24",450,"Stay expedited enforcement","وقف النفاذ المعجل"],["8/28",750,"Executory formula for unvalued award","صيغة تنفيذية لحكم تحكيم غير مقدر"],
      ["8/29",25,"Travel ban","منع سفر"],["8/30",25,"Debtor imprisonment","حبس المدين"],["8/33",25,"Non-urgent attachment","حجز تحفظي غير مستعجل"],
      ["8/34",150,"Financial report","تقرير مالي"]],"execution")]),
  authority("sharjah","admin","Administrative court","المحكمة الإدارية",[
    req("Administrative action","دعوى إدارية",{first:fee("2/4",3000),appeal:pending("2/4,6/2"),cassation:fee("6/2",1500)})]),
  authority("sharjah","rental","Rental disputes centre","مركز المنازعات الإيجارية",[
    req("Rent claim","مطالبة إيجارية",{...shRentStages,execution:pending("rental")}),
    req("Eviction or renewal","إخلاء أو تجديد",shRentStages)]),
];

const rakReview = fee(81,5000,{note:grant});
const rakCassation = fee("76,99",2000,{deposit:3000,note:label("Confirm release and forfeiture with the registry.","تراجع شروط الرد والمصادرة مع المحكمة.")});
function rakClaims() {
  const order = fee(79,pct(.5),{input:orderFee});
  return [
    req("Valued action • full ordinary appeal","دعوى مقدرة • استئناف كامل عادي",{
      first:fee(4,"rakValued"),appeal:fee(80,pct(.5),{input:paid}),cassation:rakCassation,review:rakReview}),
    req("Partial appeal • ordinary valued action","استئناف جزئي لدعوى مقدرة",{appeal:fee("4,80","rakPartial",{input:appealed})}),
    req("Article 160 special appeal • entire judgment","استئناف خاص وفق المادة ١٦٠ لكامل الحكم",{
      appeal:fee("80, §8",pct(.5),{input:paid,deposit:2000,note:specialAppeal})}),
    req("Incidental judgment staying proceedings","حكم فرعي يوقف السير بالدعوى",{appeal:fee(80,pct(.25),{input:paid})}),
    req("Unvalued action","دعوى غير مقدرة القيمة",{first:fee(2,3000),appeal:fee(80,1500),cassation:rakCassation,review:rakReview}),
    req("Urgent action","دعوى مستعجلة",{first:fee(1,500),appeal:fee(1,500)}),
    req("Payment order","أمر أداء",{first:fee(78,pct(.03,100,20000)),appeal:order,grievance:order}),
    req("Ordinary order on petition","أمر عادي على عريضة",{first:fee(68,300),grievance:fee(72,300),appeal:fee(72,300)}),
    req("Ordinary attachment without an enforcement instrument","حجز تحفظي عادي بلا سند تنفيذي",{first:fee(70,3000),grievance:fee(71,500),appeal:fee(71,500)}),
    first("Aircraft or vessel attachment outside Laws 7 and 13 of 2023 exclusions","حجز طائرة أو سفينة خارج استثناءات القانونين ٧ و١٣ لسنة ٢٠٢٣",53,40000),
    first("Judicial custody • valued","حراسة قضائية مقدرة",3,pct(.03,0,30000),{input:asset}),
    first("Sell pledged assets","بيع مال مرهون",35,pct(.02,0,30000),{input:asset}),
    first("Reinstate struck case","تجديد من الشطب",39,pct(.2),{input:label("Applicable lawsuit or appeal fee","رسم الدعوى أو الاستئناف المستحق")}),
    first("Interpret judgment or address omissions","تفسير أو إغفال طلبات",83,500,{note:grant}),
    first("Unlisted valued request","طلب مقدر غير وارد بالجدول",104,pct(.02,0,20000)),
    req("Reversal of final cassation ruling","الرجوع عن حكم التمييز البات",{review:fee("77,100",5000,{deposit:20000,note:label("Forfeited if rejected and returned if accepted.","يصادر عند الرفض ويرد عند القبول.")})}),
    ...fixed([[3,10000,"Unvalued judicial custody","حراسة غير مقدرة"],[30,5000,"Challenge judge or prosecutor","رد قاض أو عضو نيابة"],
      [31,1000,"Challenge expert or arbitrator","رد خبير أو محكم"],[32,300,"Signature validity","صحة التوقيع"],
      [34,500,"Appoint or remove arbitrator","تعيين محكم أو عزله"],[36,500,"Cancel mortgage","إلغاء الرهن"],
      [37,300,"Resume after agreed stay","تعجيل بعد وقف اتفاقي"],[40,3000,"Confirm or annul award","تصديق أو بطلان قرار محكمين"],
      [45,200,"Offer money or movables","عرض نقود أو منقولات"],[46,300,"Deposit money or securities","إيداع نقود أو سندات"],
      [48,100,"Deposit keys","إيداع مفاتيح"],[58,500,"Party-requested joinder","إدخال بطلب الخصوم"],[58,0,"Court-ordered joinder","إدخال بأمر المحكمة"],
      [59,3000,"Deliver documents","تسليم محررات"],[74,1000,"Standalone confirmation of attachment","صحة الحجز استقلالاً"],
      [75,3000,"Standalone expert appointment","ندب خبير استقلالاً"]]),
  ];
}
const rak = [
  authority("rak","civil","RAK civil court","المحكمة المدنية برأس الخيمة",[...rakClaims(),
    req("Eligible government or public benefit entity","جهة حكومية أو مؤسسة نفع عام مستحقة",exemptPath("§29,32")),
    req("Enforcing statutory disability rights","إنفاذ حقوق أصحاب الهمم",exemptPath("§29,32")),
    first("Civil insolvency","إعسار مدني",25,500)]),
  authority("rak","commercial","RAK commercial court","المحكمة التجارية برأس الخيمة",[...rakClaims(),first("Bankruptcy, restructuring or preventive composition","إفلاس أو إعادة هيكلة أو صلح واقٍ",26,500)]),
  authority("rak","petition","Orders on petition","الأوامر على عرائض",[
    req("Travel ban outside personal status and execution","منع سفر خارج الأحوال الشخصية والتنفيذ",{
      first:fee(73,2000,{note:label("Court-ordered security is additional.","الكفالة القضائية تضاف عند تقريرها.")}),grievance:fee(72,300),appeal:fee(72,300)}),
    req("Personal status travel ban","منع سفر في الأحوال الشخصية",{first:fee(10,100),grievance:fee(10,100)})]),
  authority("rak","admin","Administrative court","المحكمة الإدارية",[req("Administrative action","دعوى إدارية",{first:fee(6,2000),appeal:fee(7,1000),cassation:fee(7,1000)})]),
  authority("rak","property","Real estate disputes","المنازعات العقارية",[
    first("Property partition","فرز وتجنيب",29,pct(.02,0,30000),{input:label("Property or requested share value","قيمة العقار أو الحصة المطلوبة")}),
    first("Easement","حق ارتفاق",33,500)]),
  authority("rak","labour","Labour court","المحكمة العمالية",[
    req("Eligible private-sector worker or heir","عامل مستحق بالقطاع الخاص أو وارثه",{
      first:fee("5, §29","rakWorker"),appeal:fee("§29","exemption",{input:label("Original claim value","قيمة الدعوى الأصلية")}),cassation:fee("§29","exemption"),execution:fee("§29","exemption",{input:label("Original claim value","قيمة الدعوى الأصلية")})}),
    req("Employer claim","دعوى صاحب العمل",{first:pending("employer"),appeal:pending("employer")})]),
  authority("rak","family","Personal status","الأحوال الشخصية",[
    req("Ordinary non-exempt requests • final judgment","طلبات عادية غير معفاة • حكم قطعي",{first:fee(11,"rakCount",{input:count}),appeal:fee(14,200),cassation:fee("15,99",200,{deposit:3000})}),
    req("Eligible maintenance claimant or custodian","طالب نفقة أو حاضنة مستحقة",exemptPath("§29,32")),
    req("Order on petition","أمر على عريضة",{first:fee(9,50),grievance:fee(9,50)}),
    req("Monetary dispute between spouses","منازعة مالية بين الزوجين",{first:fee(24,pct(.01,0,30000)),appeal:fee(24,pct(.01,0,30000))}),
    req("Preliminary judgment","حكم تمهيدي",{appeal:fee(13,100)}),
    ...fixed([[12,500,"Non-exempt divorce","تطليق غير معفى"],[16,2000,"Article 32 estate action","دعوى تركة وفق المادة ٣٢"],
      [17,200,"Executor appointment or removal","تعيين منفذ وصية أو عزله"],[20,500,"Seal and inventory estate","جرد التركة وختمها"],
      [21,200,"Permission for minor to trade","إذن للقاصر بالتجارة"],[22,100,"Deliver passport","تسليم جواز السفر"]])]),
  authority("rak","execution","Execution court","محكمة التنفيذ",[
    req("Valued instrument outside family cases","سند مالي غير أسري",{execution:fee(85,pct(.02,200,5000))}),
    req("Foreign monetary judgment","حكم أجنبي مالي",{execution:fee(69,pct(.02))}),
    req("Auction purchase or resale","شراء بالمزاد أو إعادة البيع",{execution:fee("57,60",pct(.05,0,10000),{input:bid})}),
    req("Execution judge decision","قرار قاضي التنفيذ",{grievance:fee(97,300),appeal:fee(96,1000)}),
    req("Request to civil execution judge","طلب لقاضي التنفيذ المدني",{execution:fee("94,95","rakJudge")}),
    ...fixed([[23,50,"One family objection","إشكال أسري واحد"],[69,5000,"Unvalued foreign judgment","حكم أجنبي غير مقدر"],
      [86,1000,"Unvalued instrument","سند غير مقدر"],[87,300,"Stay expedited execution","وقف النفاذ المعجل"],
      [89,1000,"Executory formula for unvalued award","صيغة تنفيذية لحكم تحكيم غير مقدر"],[91,500,"First debtor objection","الإشكال الأول للمدين"],
      [92,1000,"Later debtor objection","إشكال لاحق للمدين"],[93,100,"Third-party objection","اعتراض الغير"],
      [98,1000,"Civil stay pending cassation","وقف التنفيذ المدني عند النقض"]],"execution")]),
  authority("rak","guidance","Family guidance","التوجيه الأسري",[req("Refer dispute","عرض نزاع",{settlement:pending("guidance")})]),
  authority("rak","rental","Rental disputes committee","لجنة المنازعات الإيجارية",[
    req("Rent claim","مطالبة بالأجرة",{first:pending("rental"),appeal:pending("rental")}),req("Eviction","إخلاء",{first:pending("rental")})]),
];

const rent = label("Annual rent","الإيجار السنوي");
const ajAppeal = fee(39,pct(.5,250,5000),{input:paid,deposit:0});
const ajReview = fee("50, §3","confirmation",{input:label("Fee paid to the issuing committee","الرسم المدفوع للجنة مصدرة الحكم"),deposit:2000,
  note:label("Returned on acceptance. Forfeited on inadmissibility, rejection or legal impermissibility.","يرد بقبول الالتماس ويصادر عند عدم القبول أو الرفض أو عدم الجواز.")});
const ajRent = pct(.02,500,10000);
const rentStages = {appeal:ajAppeal,review:ajReview};
const ajExecution: Fixed[] = [
  [63,2000,"Invalidate execution","بطلان إجراءات التنفيذ"],[64,300,"Stay enforcement","وقف التنفيذ أو النفاذ المعجل"],
  [65,150,"Open leased property","تنفيذ فتح العقار"],[66,300,"Joinder","الإشراك في التنفيذ"],[67,200,"Joinder objection","اعتراض على الإشراك"],
  [68,500,"Distribution objection","اعتراض على التوزيع"],[69,300,"Sale conditions objection","معارضة شروط البيع"],
  [70,500,"First objection","الإشكال الأول"],[71,1000,"Further objection","إشكال لاحق"],
  [75,25,"Compel debtor appearance","ضبط وإحضار المدين"],[76,25,"Cancel compelled appearance","إلغاء الضبط والإحضار"],
  [77,25,"Arrest warrant","أمر قبض"],[78,25,"Cancel warrant and search","إلغاء قبض وكف البحث"],[79,25,"Debtor detention","حبس المدين"],
  [80,25,"Execution travel ban","منع سفر تنفيذي"],[81,25,"Cancel travel ban","إلغاء منع السفر"],
  [82,25,"Attach debtor assets","حجز أموال المدين"],[83,25,"Lift attachment","رفع الحجز"],[84,25,"Garnishment","حجز ما للمدين لدى الغير"],
  [85,300,"Limit attachment","قصر الحجز"],[86,200,"Transfer attachment","نقل الحجز"],
  [87,100,"Repeat visit after applicant-caused failure","إعادة انتقال بسبب طالب التنفيذ"],
  [89,300,"Valuation","تقييم المحجوزات"],[90,100,"Auction attached assets","بيع المحجوزات بالمزاد"],
  [91,100,"Preserve attached assets","حفظ المحجوزات"],[92,100,"Deliver or receive attached assets","تسليم أو استلام المحجوزات"],
  [93,50,"Clemency","استرحام"],[94,100,"Instalments or extension","تقسيط أو مهلة"],[95,50,"Oppose instalments","رفض التقسيط"],
  [96,100,"Guarantee service or passport release","معاملة كفالة أو استلام جواز"],
  [97,100,"Deposit key with clearance","إيداع مفتاح وبراءة ذمة"],[98,100,"Disburse or receive funds","تسليم أو استلام مبالغ"],
  [99,150,"Refer to accounts","إحالة للحسابات"],[100,25,"Guarantee for debtor","كفالة المنفذ ضده"],
  [101,25,"Residence or passport renewal","تجديد إقامة أو جواز"],[102,25,"Vehicle renewal","تجديد ترخيص مركبة"],
  [103,25,"Business licence renewal","تجديد رخصة تجارية"],[104,25,"Salary deduction","استقطاع راتب"],
  [105,100,"Suspend proceedings","وقف الإجراءات"],[106,100,"Resume proceedings","متابعة الإجراءات"],
  [107,100,"Cancel and close file","إلغاء وحفظ الملف"],[108,25,"Debtor enquiry","استعلام عن المدين"],[109,50,"Financial report","تقرير مالي"],
];
const ajman = [
  authority("ajman","rent","Rental disputes centre • initial committee","مركز فض المنازعات الإيجارية • الابتدائية",[
    req("Eviction, termination or invalidity • ordinary appeal","إخلاء أو فسخ أو بطلان • استئناف عادي",{first:fee(1,ajRent,{input:rent}),...rentStages}),
    req("Unvalued rental claim","دعوى إيجارية غير مقدرة",{first:fee(2,500,{note:label("2% of the deemed AED 20,001 is below the AED 500 minimum.","٢٪ من القيمة المفترضة ٢٠٠٠١ درهم دون الحد الأدنى ٥٠٠ درهم.")}),...rentStages}),
    req("Validity, enforcement or possession","صحة ونفاذ عقد أو تمكين",{first:fee(3,ajRent,{input:rent}),...rentStages}),
    req("Rent recovery","مطالبة بالأجرة",{first:fee(4,pct(.03,500,10000)),...rentStages}),
    first("Annul committee judgment","بطلان حكم اللجنة",5,pct(.02),{input:label("Amount awarded","المبلغ المحكوم به")}),
    req("Payment order","أمر أداء",{first:fee(8,ajRent),grievance:fee(9,pct(.5,250,5000),{input:orderFee}),appeal:fee(47,pct(.5),{input:orderFee})}),
    first("Independent intervention • component only","تدخل هجومي • رسم التدخل فقط",15,ajRent,{note:label("Substantive relief fees are additional.","تضاف رسوم الطلبات الموضوعية.")}),
    req("Precautionary attachment within claim","حجز تحفظي ضمن الدعوى",{first:fee(18,pct(.5,250,5000),{input:label("Rental lawsuit fee due","الرسم المستحق للدعوى الإيجارية")}),grievance:fee(27,300),appeal:fee(45,300)}),
    first("Reinstate struck case","تجديد من الشطب",20,pct(.2),{input:label("Collected claim or appeal fee","رسم الدعوى أو الطعن المحصل")}),
    req("Travel ban","منع سفر",{first:fee(26,200),grievance:fee(28,300),appeal:fee(46,300)}),
    req("Ordinary petition","أمر عادي على عريضة",{first:fee(31,300),grievance:fee(32,100)}),
    ...fixed([[6,450,"Standalone confirmation of attachment","صحة الحجز استقلالاً"],[7,300,"Open premises","فتح العقار"],
      [10,500,"Seal and inventory establishment","ختم وجرد المنشأة"],[11,1000,"Civil forgery","تزوير محرر مدني"],
      [12,1000,"Dispute garnishee report","منازعة تقرير المحجوز لديه"],[13,2000,"Annul auction sale to prohibited buyer","بطلان بيع لمزايد محظور"],
      [14,300,"Join party","إدخال خصم"],[16,300,"Compel production","إلزام بتقديم محرر"],[17,500,"Signature validity","صحة توقيع"],
      [19,500,"Establish precautionary attachment","صحة وثبوت الحجز التحفظي"],[21,300,"Resume after stay","السير بعد الوقف"],
      [22,500,"Inspection or condition report","معاينة أو إثبات حالة"],[23,500,"Demolition approval","موافقة على هدم"],
      [24,50,"Reschedule hearing","تغيير موعد الجلسة"],[25,500,"Standalone expert appointment","ندب خبير استقلالاً"],
      [29,100,"Replace custodian","استبدال الحارس"],[30,500,"Limit attachment","قصر الحجز"],[33,50,"Offer and deposit","عرض وإيداع"],
      [34,50,"Receive deposit","استلام المودع"],[35,50,"Deposit keys","إيداع مفاتيح"],[36,50,"Executory formula • first or second","صيغة تنفيذية أولى أو ثانية"],
      [36,100,"Executory formula • third or later","صيغة تنفيذية ثالثة أو لاحقة"],[37,300,"Lapse of litigation","سقوط الخصومة"],[38,300,"Reopen pleadings","إعادة للمرافعة"]]),
  ]),
  authority("ajman","rentAppeal","Rental disputes centre • appeals and review","مركز فض المنازعات الإيجارية • الطعون",[
    req("Ordinary judgment appeal","استئناف حكم عادي",{appeal:ajAppeal}),
    req("Final-limit judgment • Article 2 jurisdiction or nullity grounds","حكم ضمن النصاب الانتهائي لأسباب الاختصاص أو البطلان بالمادة ٢",{
      appeal:fee("39, §2",pct(.5,250,5000),{input:paid,deposit:1000,note:label("Forfeited if the appeal is ruled legally impermissible. Confirm return separately.","يصادر عند الحكم بعدم جواز الاستئناف. تراجع شروط الرد منفصلة.")})}),
    req("Subsidiary judgment","حكم فرعي",{appeal:fee(40,pct(.25,125,2500),{input:paid})}),
    req("Incidental decision staying proceedings","قرار فرعي يوقف السير بالدعوى",{appeal:fee(41,pct(.25),{input:paid})}),
    req("Provisional enforceability","وصف النفاذ المعجل",{grievance:fee(44,300),appeal:fee(44,300)}),
    req("Committee judgment review","التماس إعادة النظر",{review:ajReview}),
    ...fixed([[42,300,"Stay decision","قرار وقف الدعوى"],[43,500,"Rejected jurisdiction objection","رفض الدفع بعدم الاختصاص"],[49,300,"Stay appealed judgment","وقف الحكم المطعون فيه"]],"appeal"),
  ]),
  authority("ajman","rentGeneral","Rental disputes centre • general requests","مركز فض المنازعات الإيجارية • الطلبات العامة",[
    first("Recuse judge","رد قاض",52,500,{deposit:5000}),first("Recuse expert","رد خبير",53,500,{deposit:5000}),
    first("Clerical correction","تصحيح خطأ مادي",55,25,{note:grant}),first("Omitted claim","إغفال طلبات",56,100,{note:grant}),
    first("Copies","صور أوراق الدعوى",110,"pages",{input:label("Number of pages","عدد الصفحات")}),
    ...fixed([[51,7500,"Action against judge","مخاصمة قاض"],[54,100,"Interpret judgment","تفسير حكم"],
      [57,10,"Service per notice excluding delivery","إعلان واحد دون التوصيل"],[58,50,"Press service excluding publication cost","إعلان دون تكلفة النشر"],
      [59,50,"Certified judgment or decision","صورة حكم أو قرار مصدقة"],[60,50,"Certificate","شهادة لمن يهمه الأمر"],[61,50,"Present power of attorney","إبراز وكالة"]]),
  ]),
  authority("ajman","rentExecution","Rental disputes centre • execution","مركز فض المنازعات الإيجارية • التنفيذ",[
    req("Monetary judgment or instrument","حكم أو سند مالي",{execution:fee(62,pct(.02,250,5000))}),
    req("Non-monetary relief","حكم غير نقدي",{execution:fee(62,pct(.2),{input:paid})}),
    req("Execution judge decision","قرار قاضي التنفيذ",{appeal:fee(48,300),grievance:fee(72,500)}),
    req("Auction purchase","رسو المزاد",{execution:fee(73,pct(.03,0,15000),{input:bid})}),
    req("Resale","إعادة البيع",{execution:fee(74,pct(.01,0,15000),{input:bid})}),
    req("Execution attachment","حجز تحفظي تنفيذي",{grievance:fee(88,300)}),
    ...fixed(ajExecution,"execution"),
  ]),
];

const crimes = [["Infraction","مخالفة"],["Misdemeanour","جنحة"],["Felony","جناية"]] as const;
const criminalSecurity = label("Private appellant. Returned on a favourable judgment. Forfeited on inadmissibility, legal impermissibility or rejection.",
  "لغير النيابة العامة. يرد عند الحكم لصالح المستأنف ويصادر عند عدم القبول أو عدم الجواز أو الرفض.");
const adCriminal = authority("abuDhabi","criminal","Criminal court • adults","المحكمة الجزائية • بالغون",[
  ...crimes.map(([en,ar],i)=>req(en,ar,{
    first:fee("48–50",[25,50,100][i],{deferred:true,note:label("Due on conviction using the final classification, once for multiple charges.","يستحق عند الإدانة حسب الوصف النهائي مرة واحدة عند تعدد الاتهامات.")}),
    appeal:fee("48–51",[25,50,100][i],{deferred:true,note:label("Due on conviction. Withdrawal does not cancel an appeal charge.","يستحق عند الإدانة ولا يسقط رسم الاستئناف بالتنازل.")}),
    cassation:fee("48–51",200,{deferred:true}),review:fee("48–49",200,{deferred:true})})),
  ...fixed([[48,200,"Rehabilitation • prepaid","رد الاعتبار مقدماً"],["52/1",10,"Case certificate","شهادة سير الدعوى"],
    ["52/2",10,"Party judgment copy","صورة حكم للخصوم"],["52/3",50,"Non-party judgment copy","صورة حكم لغير الخصوم"]]),
]);
const shCriminal = authority("sharjah","criminal","Criminal court • adults","المحكمة الجزائية • بالغون",[
  ...crimes.map(([en,ar],i)=>req(en+" • private appellant",ar+" • لغير النيابة العامة",{
    first:fee("10/1",[35,75,150][i],{deferred:true,note:label("Due on conviction or termination through waiver, settlement or payment under Law 8/2025 Article 16.","يستحق عند الإدانة أو الانقضاء بالتنازل أو الصلح أو السداد وفق المادة ١٦.")}),
    appeal:fee("10/3",[35,75,150][i],i<2?{deposit:[200,500][i],note:criminalSecurity}:{}),
    cassation:fee("10/4",300),review:fee("10/4",300)})),
  ...fixed([["10/7",30,"Return security","استرداد كفالة"],["10/8",30,"Clemency","استرحام"],["10/11",30,"Withdraw documents","سحب مستندات"]]),
]);
const rakCriminal = authority("rak","criminal","Criminal court","المحكمة الجزائية",
  [...crimes,["Rehabilitation","رد اعتبار"]].map(([en,ar],i)=>{
    const amended = fee("§1","confirmation",{legislation:"3/2024",url:localSources.rakAmendment});
    return req(en,ar,i===3?{first:amended}:{first:amended,appeal:amended,cassation:amended,review:amended});
  }));
const dubai = [
  authority("dubai","criminal","Dubai criminal court","محكمة دبي الجزائية",crimes.map(([en,ar],i)=>
    req(en+" • private appellant",ar+" • لغير النيابة العامة",{
      first:pending("criminal fee"),
      appeal:i===2 ? pending("felony appeal") : fee("§38",0,{legislation:"7/2020",securityOnly:true,url:localSources.dubai2020,deposit:i===0?200:500,
        note:label("Non-refundable cash security only. Confirm other charges. Public Prosecution excluded.","تأمين نقدي غير قابل للرد فقط. تراجع الرسوم الأخرى. لا يشمل النيابة العامة.")})}))),
  authority("dubai","appeals","Dubai Courts • partial appeals","محاكم دبي • الاستئناف الجزئي",[
    req("Partial commercial appeal","استئناف تجاري جزئي",{appeal:pending("29")}),
    req("Employer partial appeal","استئناف جزئي لصاحب العمل",{appeal:pending("29")})]),
  authority("dubai","civilRequests","Dubai Courts • civil applications","محاكم دبي • الطلبات المدنية",[
    req("Full civil or commercial appeal • fee actually collected","استئناف مدني أو تجاري كامل • الرسم المحصل فعلاً",{
      appeal:fee("29,37",pct(.5),{input:paid,deposit:1000,note:label("One qualifying appeal. Confirm release of ordinary appeal security.","استئناف واحد مستوفٍ للشروط. تراجع شروط رد التأمين.")})}),
    req("Incidental decision staying proceedings","حكم فرعي يوقف السير",{appeal:fee("29(d),37",pct(.25),{input:paid,deposit:1000})}),
    req("Stay pending cassation","وقف التنفيذ عند التمييز",{cassation:fee(32,1000)}),
    req("Government entity • exempt court fees only","جهة حكومية • إعفاء الرسم فقط",{
      first:fee("§8",0,{url:localSources.dubai2020}),appeal:fee("§8",0,{url:localSources.dubai2020})}),
    first("Omitted claims","إغفال طلبات","1/65, §12",300,{note:grant}),
    ...fixed([["1/63",50,"First executory formula","أول صيغة تنفيذية"],["1/63",100,"Repeat executory formula","تكرار الصيغة التنفيذية"],
      ["1/64",300,"Terminate litigation","إنهاء الخصومة"],["1/66",300,"Reopen pleadings","إعادة للمرافعة"],
      ["1/67",1000,"Compel production","إلزام بتقديم محرر"],["1/71",500,"Civil insolvency","إعسار مدني"],
      ["1/73",2000,"Third-party bankruptcy challenge","اعتراض الغير على الإفلاس"],["1/75",300,"Revoke bankruptcy declaration","إلغاء إشهار الإفلاس"],
      ["1/76",5000,"Revoke or annul composition","إلغاء أو بطلان الصلح الواقي"],["1/77",300,"Bankrupt rehabilitation","رد اعتبار المفلس"],
      ["1/80",1000,"Remove liquidator or trustee","عزل المصفي أو الأمين"]]),
    first("Recuse judge","رد قاض","1/2, §12",500,{note:grant}),
    first("Recuse expert","رد خبير","1/3, §12",2000,{note:grant}),
    first("Recuse arbitrator","رد محكم","1/4, §12",1000,{note:grant}),
    first("Interpret judgment","تفسير حكم","1/58, §12",200,{note:grant}),
    first("Correct clerical mistake","تصحيح خطأ مادي","1/59, §12",200,{note:grant}),
    first("Reinstate struck lawsuit","تجديد دعوى مشطوبة","1/55",pct(.2),{input:label("Collected claim or appeal fee","رسم الدعوى أو الطعن المحصل")}),
    ...fixed([["1/4",1000,"Appoint or remove arbitrator","تعيين محكم أو عزله"],["1/5",500,"Surrender passport or ID","تسليم جواز السفر أو الهوية"],
      ["1/7",500,"Signature validity","صحة توقيع"],["1/8",500,"Standalone attachment confirmation","صحة الحجز استقلالاً"],
      ["1/9",2000,"Dissolve or liquidate company","حل أو تصفية شركة"],["1/13",1000,"Civil forgery","تزوير مدني"],
      ["1/46",40000,"Attach ship or aircraft","حجز سفينة أو طائرة"],["1/56",300,"Resume after stay","السير بعد الوقف"],
      ["1/57",300,"Stay enforcement","وقف التنفيذ"],["1/60",200,"Offer and deposit","عرض وإيداع"],["1/62",200,"Deliver keys","تسليم المفاتيح"]]),
    ...fixed([["3/1",300,"Stay decision","قرار وقف الدعوى"],["3/2",500,"Jurisdiction plea dismissed","رفض الدفع بعدم الاختصاص"],
      ["3/4",300,"Execution judge decision","قرار قاضي التنفيذ"],["3/6",300,"Stay appealed judgment","وقف الحكم المستأنف"]],"appeal"),
  ]),
  authority("dubai","familyRequests","Dubai Courts • family applications","محاكم دبي • طلبات الأسرة",[
    req("Travel ban","منع سفر",{first:fee("2/20",100),grievance:fee("2/21",50)}),
    req("Order on petition","أمر على عريضة",{first:fee("2/22",100),grievance:fee("2/23",50)}),
    ...fixed([["2/5",500,"Interdiction","حجر"],["2/14",1000,"Appoint or replace guardian","تعيين وصي أو استبداله"],
      ["2/15",500,"Inventory and seal estate","جرد وختم التركة"],["2/16",200,"Open estate file","فتح ملف تركة"],["2/17",500,"Appoint or replace estate liquidator","تعيين أو استبدال مصفي التركة"],
      ["2/18",100,"Estate file application","طلب بملف تركة"],["2/19",500,"Distribute estate and settle debts","توزيع التركة وتسوية الديون"],
      ["2/27",200,"Reinstate struck claim","تجديد دعوى مشطوبة"],["2/29",50,"Stay enforcement","وقف التنفيذ"]]),
  ]),
  authority("dubai","executionRequests","Dubai Courts • execution applications","محاكم دبي • طلبات التنفيذ",[
    req("Execution judge decision","قرار قاضي التنفيذ",{grievance:fee("4/5",500),appeal:fee("3/4",300)}),
    ...fixed([["4/1",300,"Join execution","إشراك في التنفيذ"],["4/2",200,"Joinder objection","اعتراض على الإشراك"],
      ["4/3",500,"Distribution objection","اعتراض على التوزيع"],["4/6",200,"Debtor imprisonment","حبس المدين"],["4/7",300,"Execution travel ban","منع سفر تنفيذي"],
      ["4/8",300,"Limit attachment","قصر الحجز"],["4/11",300,"Family execution objection","إشكال تنفيذ أسري"]],"execution"),
  ]),
];
export const localCourts = {abuDhabi:[...abuDhabi,adCriminal],sharjah:[...sharjah,shCriminal],rak:[...rak,rakCriminal],ajman,dubai};

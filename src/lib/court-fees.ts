/**
 * UAE court fee schedules (judicial fees + deposits).
 * Ported from the "حاسبة رسوم المحاكم" tool. Figures last reviewed 8 December 2026.
 * Each stage's fee(v, a) receives the claim value v and the appealed value a.
 */

export type Lang = 'ar' | 'en';
type Bi = { ar: string; en: string };
type FeeFn = (v: number, a: number) => number;

export type StageKey =
  | 'first' | 'casd' | 'appeal' | 'cass' | 'review' | 'griev' | 'exec' | 'obj1' | 'obj2' | 'order';

export interface Stage {
  k: StageKey;
  ar: string;
  en: string;
  fee: FeeFn;
  dep?: number;
  later?: (v: number) => number;
  app?: 1;
  alt?: 1;
  basis: Bi;
}

export type ValueKind = 'claim' | 'rent' | 'cap' | 'cnt' | 'amt' | 'award';

export interface CourtRequest extends Bi {
  val?: ValueKind;
  max?: number;
  st: Stage[];
}

export interface Court extends Bi {
  reqs: CourtRequest[];
}

export interface CourtSystem extends Bi {
  src: [string, string, string][];
  courts: Court[];
}

const ceil = (x: number) => Math.ceil(x - 1e-9);
const P = (r: number, mn = 0, mx = Infinity) => (v: number) => Math.min(mx, Math.max(mn, ceil(v * r)));
const F = (n: number) => () => n;
const dxCap = (v: number) => (v <= 500000 ? 20000 : v <= 1000000 ? 30000 : 40000);
const dxClaim = (v: number) => Math.min(dxCap(v), Math.max(500, ceil(v * 0.06)));
const fedClaim = (mn: number) => (v: number) =>
  Math.min(45000, Math.max(mn, ceil(v <= 500000 ? v * 0.04 : 20000 + (v - 500000) * 0.06)));
const rakClaim = (v: number) => Math.min(dxCap(v), Math.max(100, ceil(v * 0.06)));
const N = (ar: string, en: string): Bi => ({ ar, en });

const STAGE_NAMES: Record<StageKey, [string, string]> = {
  first: ['أول درجة', 'First instance'],
  casd: ['مركز التسوية الودية للمنازعات', 'Amicable Settlement Centre (CASD)'],
  appeal: ['استئناف', 'Appeal'],
  cass: ['نقض / تمييز', 'Cassation'],
  review: ['التماس إعادة النظر', 'Petition for review'],
  griev: ['تظلم', 'Grievance'],
  exec: ['تنفيذ', 'Execution'],
  obj1: ['استشكال / اعتراض أول في التنفيذ', 'First execution objection'],
  obj2: ['اعتراض لاحق في التنفيذ', 'Later execution objection'],
  order: ['طلب الأمر', 'The order application'],
};

type StageOpts = Omit<Stage, 'k' | 'ar' | 'en' | 'fee'>;
const st = (k: StageKey, fee: FeeFn, o: StageOpts): Stage => ({
  k,
  ar: STAGE_NAMES[k][0],
  en: STAGE_NAMES[k][1],
  fee,
  ...o,
});

export const VALUE_LABELS: Record<ValueKind, [string, string]> = {
  claim: ['قيمة المطالبة', 'Claim value'],
  rent: ['قيمة الأجرة السنوية', 'Annual rent'],
  cap: ['رأس مال الشركة', 'Company capital'],
  cnt: ['عدد الطلبات في الدعوى', 'Number of requests in the claim'],
  amt: ['المبلغ المطلوب تنفيذه', 'Amount to enforce'],
  award: ['القيمة المتوقعة للحكم (لحساب الباقي)', 'Expected award (to estimate the balance)'],
};

/* ---------- Dubai: Law 21/2015 as amended by Law 2/2019 and Law 7/2020 ---------- */
const dxFirst = (v: number) => dxClaim(v);
const dxCommercialUpfront = (v: number) =>
  v <= 500000 ? Math.min(5000, Math.max(500, ceil(v * 0.06))) : dxFirst(v);

const dubai: CourtSystem = {
  ar: 'دبي — محاكم دبي',
  en: 'Dubai — Dubai Courts',
  src: [
    ['قانون رقم (21) لسنة 2015 بشأن الرسوم القضائية في محاكم دبي', 'Dubai Law No. 21 of 2015 on Dubai Courts judicial fees', 'https://dlp.dubai.gov.ae/Legislation%20Ar%20Reference/2015/%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B1%D9%82%D9%85%20(21)%20%D9%84%D8%B3%D9%86%D8%A9%202015.html'],
    ['قانون رقم (2) لسنة 2019 بتعديل القانون (المادتان 14 و35)', 'Law No. 2 of 2019 amending Arts. 14 and 35', 'https://dlp.dubai.gov.ae/Legislation%20Ar%20Reference/2019/%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B1%D9%82%D9%85%20(2)%20%D9%84%D8%B3%D9%86%D8%A9%202019.html'],
    ['قانون رقم (7) لسنة 2020 (مركز التسوية الودية، الإعفاءات، تأمين الاستئناف الجزائي)', 'Law No. 7 of 2020 (CASD, exemptions, criminal appeal deposit)', 'https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20(7)%20of%202020%20Amending%20Law%20No.%20(21)%20of%202015%20Concerning%20Judicial%20Fees%20of%20the%20Dubai%20Courts.html'],
  ],
  courts: [
    {
      ar: 'المحكمة المدنية والتجارية والعقارية', en: 'Civil, Commercial & Real Estate Court',
      reqs: [
        {
          ar: 'دعوى مدنية أو عقارية معلومة القيمة', en: 'Civil / real-estate claim of known value', val: 'claim',
          st: [
            st('first', dxFirst, { basis: N('6% بحد أدنى 500، وحد أقصى 20,000 حتى 500 ألف، 30,000 حتى مليون، 40,000 فوق المليون (م 14)', '6%, min 500; max 20,000 up to 500k, 30,000 up to 1m, 40,000 above (Art. 14)') }),
            st('casd', (v) => ceil(dxFirst(v) / 2), { alt: 1, basis: N('50% من رسم الدعوى، يُرد كاملاً عند الصلح (م 7)', '50% of claim fee, refunded in full on settlement (Art. 7)') }),
            st('appeal', (v, a) => ceil(dxFirst(a) / 2), { dep: 1000, app: 1, basis: N('50% من رسم أول درجة على الشق المستأنف (م 29) + تأمين 1,000 (م 37)', '50% of first-instance fee on the appealed part (Art. 29) + 1,000 deposit (Art. 37)') }),
            st('cass', F(2000), { dep: 3000, basis: N('رسم ثابت 2,000 (م 32) + تأمين 3,000 يُصادر عند الرفض (م 37)', 'Fixed 2,000 (Art. 32) + 3,000 deposit forfeited if dismissed (Art. 37)') }),
            st('review', (v) => ceil(dxFirst(v) / 4), { basis: N('25% من الرسم المدفوع أمام المحكمة مصدرة الحكم (م 34)', '25% of the fee paid before the issuing court (Art. 34)') }),
            st('exec', P(0.02, 200, 5000), { basis: N('2% من المبلغ المطلوب تنفيذه، حد أدنى 200 وأقصى 5,000 (م 35)', '2% of amount enforced, min 200, max 5,000 (Art. 35)') }),
            st('obj1', F(500), { basis: N('الجدول 4 بند 4', 'Schedule 4 item 4') }),
          ],
        },
        {
          ar: 'دعوى تجارية', en: 'Commercial claim', val: 'claim',
          st: [
            st('first', dxCommercialUpfront, {
              later: (v) => (v <= 500000 ? Math.max(0, Math.min(20000, Math.max(500, ceil(v * 0.06))) - Math.min(5000, Math.max(500, ceil(v * 0.06)))) : 0),
              basis: N('حتى 500,000: يُدفع عند القيد 6% بحد أقصى 5,000، ويُحصّل باقي الـ6% (حتى 15,000) من المحكوم عليه بعد الحكم النهائي (م 14/ب). فوق 500,000: 6% مقدماً، حد أقصى 30,000 حتى مليون و40,000 فوق المليون (م 14/أ)', 'Up to 500k: 6% at filing capped at 5,000; the rest of the 6% (up to 15,000) is collected from the losing party after final judgment (Art. 14 B). Above 500k: 6% upfront, max 30,000 up to 1m, 40,000 above (Art. 14 A)'),
            }),
            st('casd', (v) => ceil(dxCommercialUpfront(v) / 2), { alt: 1, basis: N('50% من رسم الدعوى المستحق عند القيد، يُرد عند الصلح أو يُخصم من رسم المحكمة (م 7)', '50% of claim fee, refunded on settlement or deducted from the court fee (Art. 7)') }),
            st('appeal', (v, a) => ceil(dxFirst(a) / 2), { dep: 1000, app: 1, basis: N('50% من رسم أول درجة الكامل + تأمين 1,000', '50% of the full first-instance fee + 1,000 deposit') }),
            st('cass', F(2000), { dep: 3000, basis: N('2,000 + تأمين 3,000', '2,000 + 3,000 deposit') }),
            st('review', (v) => ceil(dxFirst(v) / 4), { alt: 1, basis: N('25% من الرسم المدفوع (م 34)', '25% of fee paid (Art. 34)') }),
            st('exec', (v) => (v <= 500000 ? 1000 : Math.min(5000, Math.max(200, ceil(v * 0.02)))), {
              later: (v) => (v <= 500000 ? 1000 : 0),
              basis: N('حتى 500,000: رسم ثابت 2,000، يدفع طالب التنفيذ 1,000 عند فتح الملف ويُحصّل 1,000 من المنفذ ضده عند الانتهاء (م 35/د). فوق ذلك: 2% بحد أدنى 200 وأقصى 5,000', 'Up to 500k: fixed 2,000; applicant pays 1,000 at opening, 1,000 collected from the debtor on completion (Art. 35 D). Above: 2%, min 200, max 5,000'),
            }),
            st('obj1', F(500), { alt: 1, basis: N('الجدول 4 بند 4', 'Schedule 4 item 4') }),
          ],
        },
        {
          ar: 'دعوى غير مقدرة القيمة', en: 'Claim of unspecified value',
          st: [
            st('first', () => dxClaim(200001), { basis: N('تُعامل كأن قيمتها 200,001 درهم (م 15)', 'Treated as worth AED 200,001 (Art. 15)') }),
            st('appeal', () => ceil(dxClaim(200001) / 2), { dep: 1000, basis: N('50% من رسم أول درجة + تأمين 1,000', '50% of first-instance fee + 1,000 deposit') }),
            st('cass', F(2000), { dep: 3000, basis: N('2,000 + تأمين 3,000', '2,000 + 3,000 deposit') }),
            st('exec', () => Math.min(5000, Math.max(200, ceil(dxClaim(200001) * 0.2))), { basis: N('20% من رسم أول درجة للأحكام غير المالية، حد أدنى 200 وأقصى 5,000 (م 35/ب)', '20% of first-instance fee for non-monetary judgments, min 200, max 5,000 (Art. 35 B)') }),
          ],
        },
        {
          ar: 'أمر أداء', en: 'Payment order', val: 'claim',
          st: [
            st('order', dxFirst, { basis: N('رسم الدعوى العادي (م 14)', 'Ordinary claim fee (Art. 14)') }),
            st('griev', (v) => Math.min(10000, ceil(dxFirst(v) / 2)), { basis: N('تظلم/استئناف: 50% من رسم الطلب بحد أقصى 10,000 (الجدول 1 بند 1)', 'Objection: 50% of the order fee, max 10,000 (Sch. 1 item 1)') }),
            st('exec', P(0.02, 200, 5000), { basis: N('2%، حد أدنى 200 وأقصى 5,000', '2%, min 200, max 5,000') }),
          ],
        },
        { ar: 'أمر على عريضة', en: 'Order on petition', st: [st('order', F(300), { basis: N('الجدول 1 بند 53', 'Sch. 1 item 53') }), st('griev', F(200), { basis: N('الجدول 1 بند 54', 'Sch. 1 item 54') })] },
        { ar: 'طلب منع من السفر', en: 'Travel ban request', st: [st('order', F(1000), { basis: N('الجدول 1 بند 51', 'Sch. 1 item 51') }), st('griev', F(300), { basis: N('الجدول 1 بند 52', 'Sch. 1 item 52') })] },
        { ar: 'حجز تحفظي', en: 'Precautionary attachment', val: 'claim', st: [st('order', (v) => ceil(dxFirst(v) / 2), { basis: N('50% من رسم الدعوى (الجدول 1 بند 45)؛ الحجز على سفينة أو طائرة 40,000', '50% of the claim fee (Sch. 1 item 45); ship or aircraft 40,000') }), st('griev', F(300), { basis: N('الجدول 1 بند 50', 'Sch. 1 item 50') })] },
        { ar: 'طلب إفلاس أو صلح واقٍ', en: 'Bankruptcy or preventive composition', st: [st('first', F(500), { basis: N('الجدول 1 بندا 72 و74 بعد تخفيضهما بالقانون 2 لسنة 2019', 'Sch. 1 items 72, 74 as reduced by Law 2/2019') })] },
      ],
    },
    {
      ar: 'محكمة العمل', en: 'Labour Court',
      reqs: [
        {
          ar: 'دعوى عمالية من العامل', en: 'Labour claim by the worker', val: 'claim',
          st: [
            st('first', (v) => (v <= 100000 ? 0 : Math.min(20000, ceil(v * 0.05))), { basis: N('معفاة حتى 100,000؛ ما زاد: 5% بحد أقصى 20,000 (م 14/ج)', 'Exempt up to 100,000; above: 5%, max 20,000 (Art. 14 C)') }),
            st('appeal', (v, a) => (a <= 100000 ? 0 : ceil(Math.min(20000, ceil(a * 0.05)) / 2)), { app: 1, basis: N('50% من رسم أول درجة', '50% of first-instance fee') }),
            st('cass', (v) => (v <= 100000 ? 0 : 2000), { basis: N('2,000 (معفاة إن كانت الدعوى حتى 100,000)', '2,000 (exempt for claims up to 100,000)') }),
            st('exec', (v) => (v <= 100000 ? 0 : Math.min(5000, ceil(v * 0.02))), { basis: N('2% بحد أقصى 5,000 دون حد أدنى', '2%, max 5,000, no minimum') }),
          ],
        },
        {
          ar: 'دعوى عمالية من صاحب العمل', en: 'Labour claim by the employer', val: 'claim',
          st: [
            st('first', dxFirst, { basis: N('القاعدة العامة: 6% بحد أدنى 500 وسقوف حسب القيمة', 'General rule: 6%, min 500, value-based caps') }),
            st('appeal', (v, a) => ceil(dxFirst(a) / 2), { dep: 1000, app: 1, basis: N('50% + تأمين 1,000', '50% + 1,000 deposit') }),
            st('cass', F(2000), { dep: 3000, basis: N('2,000 + تأمين 3,000', '2,000 + 3,000 deposit') }),
          ],
        },
      ],
    },
    {
      ar: 'محكمة الأحوال الشخصية', en: 'Personal Status Court',
      reqs: [
        {
          ar: 'دعوى أحوال شخصية (طلاق، حضانة، رؤية...)', en: 'Personal status claim (divorce, custody, visitation...)', val: 'cnt',
          st: [
            st('first', (v) => Math.min(2000, 100 * Math.max(1, Math.round(v))), { basis: N('100 درهم لكل طلب بحد أقصى 2,000 (الجدول 2 بند 1)؛ دعاوى النفقة معفاة', '100 per request, max 2,000 (Sch. 2 item 1); maintenance claims exempt') }),
            st('appeal', F(100), { basis: N('الجدول 3 بند 5؛ استئناف أحكام النفقة معفى', 'Sch. 3 item 5; maintenance appeals exempt') }),
            st('cass', F(2000), { basis: N('رسم الطعن بالنقض العام (م 32)', 'General cassation fee (Art. 32)') }),
            st('review', F(300), { basis: N('الجدول 3 بند 7', 'Sch. 3 item 7') }),
          ],
        },
        { ar: 'دعوى إثبات أو نفي نسب، أو لعان', en: "Paternity proof/denial or li'an", st: [st('first', F(1000), { basis: N('الجدول 2', 'Schedule 2') }), st('appeal', F(100), { basis: N('الجدول 3 بند 5', 'Sch. 3 item 5') })] },
      ],
    },
    {
      ar: 'مركز فض المنازعات الإيجارية', en: 'Rental Disputes Centre',
      reqs: [
        {
          ar: 'دعوى إيجارية (إخلاء، تجديد، مطالبة بالأجرة)', en: 'Rental claim (eviction, renewal, rent)', val: 'rent',
          st: [
            st('first', P(0.035, 500, 20000), { basis: N('3.5% من الأجرة السنوية، حد أدنى 500 وأقصى 20,000 (جدول المركز)', '3.5% of annual rent, min 500, max 20,000 (RDC schedule)') }),
            st('exec', (v) => Math.min(5000, ceil(v * 0.01)), { basis: N('الإخلاء في التنفيذ: 1% من الأجرة السنوية بحد أقصى 5,000', 'Eviction at execution: 1% of annual rent, max 5,000') }),
          ],
        },
      ],
    },
    {
      ar: 'المحاكم الجزائية', en: 'Criminal Courts',
      reqs: [
        { ar: 'جنحة', en: 'Misdemeanour', st: [st('appeal', F(0), { dep: 500, basis: N('تأمين 500 غير مسترد للمستأنف من غير النيابة (م 38)', 'Non-refundable 500 deposit for non-prosecution appellant (Art. 38)') })] },
        { ar: 'مخالفة', en: 'Contravention', st: [st('appeal', F(0), { dep: 200, basis: N('تأمين 200 غير مسترد (م 38)', 'Non-refundable 200 deposit (Art. 38)') })] },
      ],
    },
  ],
};

/* ---------- Abu Dhabi: Law 13/2017 ---------- */
const ad5 = P(0.05, 100, 40000);
const abudhabi: CourtSystem = {
  ar: 'أبوظبي — دائرة القضاء',
  en: 'Abu Dhabi — Judicial Department',
  src: [['قانون رقم (13) لسنة 2017 بشأن الرسوم القضائية في إمارة أبوظبي (نُشر 15/8/2017)', 'Abu Dhabi Law No. 13 of 2017 on judicial fees', 'https://ahmedazimelgamel.blogspot.com/2023/10/13-2017.html']],
  courts: [
    {
      ar: 'المحكمة المدنية والتجارية', en: 'Civil & Commercial Court',
      reqs: [
        {
          ar: 'دعوى معلومة القيمة', en: 'Claim of known value', val: 'claim',
          st: [
            st('first', ad5, { basis: N('5% بحد أدنى 100 وأقصى 40,000 (م 28)', '5%, min 100, max 40,000 (Art. 28)') }),
            st('appeal', (v, a) => Math.min(10000, ceil(a * 0.05)), { app: 1, basis: N('5% من القيمة المستأنفة بحد أقصى 10,000 (م 31)؛ تأمين 2,000 في حالات م 158 مكرر', '5% of appealed value, max 10,000 (Art. 31); 2,000 deposit in Art. 158 bis appeals') }),
            st('cass', F(2000), { dep: 3000, basis: N('2,000 + تأمين 3,000 (م 36–38)؛ وقف التنفيذ 1,000', '2,000 + 3,000 deposit (Arts. 36–38); stay 1,000') }),
            st('review', F(1000), { dep: 500, basis: N('1,000 + تأمين 500 (م 42–47)', '1,000 + 500 deposit (Arts. 42–47)') }),
            st('exec', P(0.02, 100, 3000), { basis: N('2% من قيمة السند شاملاً المصاريف، حد أدنى 100 وأقصى 3,000 (م 55)', '2% of the instrument incl. costs, min 100, max 3,000 (Art. 55)') }),
            st('obj1', (v) => Math.min(3000, 300 + Math.max(0, ceil((v - 200000) * 0.01))), { basis: N('منازعة تنفيذ: 300 حتى 200,000 ثم 1% مما زاد بحد أقصى 3,000', 'Execution dispute: 300 up to 200,000, then 1% of the excess, max 3,000') }),
          ],
        },
        {
          ar: 'دعوى غير مقدرة القيمة (كاملة)', en: 'Unspecified-value claim (full)', val: 'award',
          st: [
            st('first', F(4000), { later: (v) => Math.max(0, ad5(v) - 4000), basis: N('4,000 مقدماً، ويُحصّل الباقي بعد الحكم وفق نسبة 5% (م 29)', '4,000 upfront; balance at 5% after judgment (Art. 29)') }),
            st('appeal', F(2000), { basis: N('م 31', 'Art. 31') }),
            st('cass', F(2000), { dep: 3000, basis: N('2,000 + تأمين 3,000', '2,000 + 3,000 deposit') }),
            st('exec', F(300), { basis: N('تنفيذ غير مقدر القيمة', 'Unvalued execution') }),
          ],
        },
        { ar: 'دعوى جزئية غير مقدرة القيمة', en: 'Partial unspecified-value claim', st: [st('first', F(1500), { basis: N('م 29', 'Art. 29') }), st('appeal', F(2000), { basis: N('م 31', 'Art. 31') })] },
        { ar: 'دعوى مستعجلة', en: 'Urgent (summary) claim', st: [st('first', F(300), { basis: N('م 29', 'Art. 29') }), st('appeal', F(500), { basis: N('م 31', 'Art. 31') })] },
        { ar: 'أمر أداء', en: 'Payment order', val: 'claim', st: [st('order', ad5, { basis: N('5% بحد أدنى 100 وأقصى 40,000', '5%, min 100, max 40,000') }), st('griev', (v) => ceil(ad5(v) / 2), { basis: N('نصف رسم أمر الأداء (م 60)', 'Half the payment-order fee (Art. 60)') }), st('exec', P(0.02, 100, 3000), { basis: N('2%، 100–3,000', '2%, 100–3,000') })] },
        { ar: 'أمر على عريضة', en: 'Order on petition', st: [st('order', F(300), { basis: N('م 60', 'Art. 60') }), st('griev', F(300), { basis: N('م 60', 'Art. 60') })] },
        { ar: 'طلب منع من السفر', en: 'Travel ban request', st: [st('order', F(400), { basis: N('م 60', 'Art. 60') }), st('griev', F(200), { basis: N('م 60', 'Art. 60') })] },
        { ar: 'حجز تحفظي', en: 'Precautionary attachment', st: [st('order', F(300), { basis: N('دعوى صحة الحجز 300 (م 60)', 'Validity action 300 (Art. 60)') }), st('griev', F(300), { basis: N('م 60', 'Art. 60') })] },
        { ar: 'إفلاس أو إعادة هيكلة أو صلح واقٍ', en: 'Bankruptcy, restructuring or preventive settlement', st: [st('first', F(1000), { basis: N('م 29', 'Art. 29') })] },
        { ar: 'تنفيذ حكم أجنبي', en: 'Enforcing a foreign judgment', st: [st('order', F(1000), { basis: N('م 60', 'Art. 60') })] },
      ],
    },
    {
      ar: 'محكمة العمل', en: 'Labour Court',
      reqs: [
        { ar: 'دعوى عمالية من العامل', en: 'Labour claim by the worker', val: 'claim', st: [st('first', F(0), { basis: N('معفاة في جميع المراحل (م 24)', 'Exempt at all stages (Art. 24)') }), st('appeal', F(0), { basis: N('معفاة', 'Exempt') }), st('cass', F(0), { basis: N('معفاة', 'Exempt') })] },
        { ar: 'دعوى عمالية من صاحب العمل', en: 'Labour claim by the employer', val: 'claim', st: [st('first', ad5, { basis: N('5%، 100–40,000', '5%, 100–40,000') }), st('appeal', (v, a) => Math.min(10000, ceil(a * 0.05)), { app: 1, basis: N('5% بحد أقصى 10,000', '5%, max 10,000') }), st('cass', F(2000), { dep: 3000, basis: N('2,000 + تأمين 3,000', '2,000 + 3,000 deposit') })] },
      ],
    },
    {
      ar: 'محكمة الأحوال الشخصية', en: 'Personal Status Court',
      reqs: [
        {
          ar: 'دعوى أحوال شخصية', en: 'Personal status claim', val: 'cnt',
          st: [
            st('first', (v) => Math.min(500, 50 * Math.max(1, Math.round(v))), { basis: N('50 لكل طلب بحد أقصى 500 (م 30)؛ النفقة معفاة', '50 per request, max 500 (Art. 30); maintenance exempt') }),
            st('appeal', F(100), { basis: N('م 34؛ الأحكام الفرعية 50', 'Art. 34; interlocutory 50') }),
            st('cass', F(500), { dep: 1000, basis: N('500 + تأمين 1,000 (م 39–41)', '500 + 1,000 deposit (Arts. 39–41)') }),
            st('review', F(300), { dep: 500, basis: N('300 + تأمين 500', '300 + 500 deposit') }),
            st('exec', F(200), { basis: N('م 59', 'Art. 59') }),
          ],
        },
        { ar: 'أمر على عريضة (أحوال شخصية)', en: 'Order on petition (personal status)', st: [st('order', F(100), { basis: N('م 60', 'Art. 60') }), st('griev', F(50), { basis: N('م 60', 'Art. 60') })] },
        { ar: 'منع سفر (أحوال شخصية)', en: 'Travel ban (personal status)', st: [st('order', F(100), { basis: N('م 60', 'Art. 60') }), st('griev', F(50), { basis: N('م 60', 'Art. 60') })] },
      ],
    },
    {
      ar: 'لجنة / محكمة الإيجارات', en: 'Rental disputes',
      reqs: [
        { ar: 'مطالبة بالأجرة أو إخلاء', en: 'Rent claim or eviction', val: 'rent', st: [st('first', ad5, { basis: N('5% من الأجرة (السنوية أو المتبقية حسب نوع الطلب)، 100–40,000 (م 16/4)', '5% of rent (annual or remaining term by request type), 100–40,000 (Art. 16(4))') }), st('appeal', (v, a) => Math.min(10000, ceil(a * 0.05)), { app: 1, basis: N('5% بحد أقصى 10,000', '5%, max 10,000') })] },
      ],
    },
    {
      ar: 'المحاكم الجزائية', en: 'Criminal Courts',
      reqs: [
        { ar: 'مخالفة', en: 'Contravention', st: [st('first', F(25), { basis: N('تُستحق عند الإدانة (م 48)', 'Due on conviction (Art. 48)') }), st('appeal', F(25), { basis: N('م 48', 'Art. 48') })] },
        { ar: 'جنحة', en: 'Misdemeanour', st: [st('first', F(50), { basis: N('تُستحق عند الإدانة', 'Due on conviction') }), st('appeal', F(50), { basis: N('م 49', 'Art. 49') }), st('cass', F(200), { basis: N('م 51', 'Art. 51') })] },
        { ar: 'جناية', en: 'Felony', st: [st('first', F(100), { basis: N('تُستحق عند الإدانة', 'Due on conviction') }), st('appeal', F(100), { basis: N('م 50', 'Art. 50') }), st('cass', F(200), { basis: N('م 51', 'Art. 51') })] },
      ],
    },
  ],
};

/* ---------- Ras Al Khaimah: Law 16/2023 ---------- */
const rak: CourtSystem = {
  ar: 'رأس الخيمة — محاكم رأس الخيمة',
  en: 'Ras Al Khaimah — RAK Courts',
  src: [['قانون رقم (16) لسنة 2023 بشأن الرسوم القضائية في إمارة رأس الخيمة', 'RAK Law No. 16 of 2023 on judicial fees', 'https://ar.khairallahlegal.com/wp-content/uploads/2024/05/%D9%82%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%85-%D8%A7%D9%84%D9%82%D8%B6%D8%A7%D8%A6%D9%8A%D8%A9-%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF-%D8%B1%D8%A3%D8%B3-%D8%A7%D9%84%D8%AE%D9%8A%D9%85%D8%A9-1-1.pdf']],
  courts: [
    {
      ar: 'المحكمة المدنية والتجارية', en: 'Civil & Commercial Court',
      reqs: [
        {
          ar: 'دعوى معلومة القيمة', en: 'Claim of known value', val: 'claim',
          st: [
            st('first', rakClaim, { basis: N('6% بحد أدنى 100، وحد أقصى 20,000 حتى 500 ألف، 30,000 حتى مليون، 40,000 فوق المليون', '6%, min 100; max 20,000 up to 500k, 30,000 up to 1m, 40,000 above') }),
            st('appeal', (v, a) => ceil(rakClaim(a) / 2), { dep: 2000, app: 1, basis: N('50% من رسم أول درجة + تأمين 2,000 (م 8)', '50% of first-instance fee + 2,000 deposit (Art. 8)') }),
            st('cass', F(2000), { dep: 3000, basis: N('2,000 + تأمين 3,000؛ وقف التنفيذ 1,000', '2,000 + 3,000 deposit; stay 1,000') }),
            st('review', F(5000), { dep: 20000, basis: N('5,000 تُرد عند القبول + ضمان 20,000 يُصادر عند الرفض', '5,000 refunded if granted + 20,000 guarantee forfeited if rejected') }),
            st('exec', P(0.02, 200, 5000), { basis: N('2%، حد أدنى 200 وأقصى 5,000', '2%, min 200, max 5,000') }),
            st('obj1', F(500), { basis: N('اعتراض المنفذ ضده الأول', "Debtor's first objection") }),
            st('obj2', F(1000), { basis: N('كل اعتراض لاحق', 'Each later objection') }),
          ],
        },
        { ar: 'دعوى غير مقدرة القيمة', en: 'Unspecified-value claim', st: [st('first', F(3000), { basis: N('رسم ثابت', 'Fixed') }), st('cass', F(2000), { dep: 3000, basis: N('2,000 + تأمين 3,000', '2,000 + 3,000 deposit') }), st('exec', F(1000), { basis: N('سند غير مقدر القيمة', 'Unvalued instrument') })] },
        { ar: 'دعوى مستعجلة', en: 'Urgent (summary) claim', st: [st('first', F(500), { basis: N('الجدول', 'Schedule') }), st('appeal', F(500), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'أمر أداء', en: 'Payment order', val: 'claim', st: [st('order', P(0.03, 100, 20000), { basis: N('3%، حد أدنى 100 وأقصى 20,000', '3%, min 100, max 20,000') }), st('griev', (v) => ceil(P(0.03, 100, 20000)(v) / 2), { basis: N('تظلم أو استئناف: نصف رسم الأمر', 'Grievance or appeal: half the order fee') }), st('exec', P(0.02, 200, 5000), { basis: N('2%، 200–5,000', '2%, 200–5,000') })] },
        { ar: 'أمر على عريضة', en: 'Order on petition', st: [st('order', F(300), { basis: N('الجدول', 'Schedule') }), st('griev', F(300), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'طلب منع من السفر', en: 'Travel ban request', st: [st('order', F(2000), { basis: N('عدا ملفات التنفيذ', 'Outside execution files') }), st('griev', F(300), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'حجز تحفظي', en: 'Precautionary attachment', st: [st('order', F(3000), { basis: N('حجز بلا سند؛ على سفينة أو طائرة 40,000', 'Without a writ; ship or aircraft 40,000') }), st('griev', F(500), { basis: N('الجدول', 'Schedule') }), st('first', F(1000), { basis: N('دعوى صحة الحجز', 'Attachment validity action') })] },
        { ar: 'إفلاس أو إعادة هيكلة', en: 'Bankruptcy or restructuring', st: [st('first', F(500), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'تصديق أو بطلان حكم تحكيم', en: 'Ratify or annul an arbitral award', st: [st('first', F(3000), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'تنفيذ حكم أجنبي', en: 'Enforcing a foreign judgment', val: 'amt', st: [st('order', P(0.02), { basis: N('2% من القيمة، أو 5,000 إن كان غير مقدر', '2% of value, or 5,000 if unvalued') })] },
      ],
    },
    {
      ar: 'محكمة العمل', en: 'Labour Court',
      reqs: [
        { ar: 'دعوى عمالية من العامل', en: 'Labour claim by the worker', val: 'claim', st: [st('first', (v) => (v <= 100000 ? 0 : Math.min(20000, ceil(v * 0.06))), { basis: N('معفاة حتى 100,000؛ ما زاد: 6% بحد أقصى 20,000', 'Exempt up to 100,000; above: 6%, max 20,000') }), st('appeal', (v, a) => (a <= 100000 ? 0 : ceil(Math.min(20000, ceil(a * 0.06)) / 2)), { app: 1, basis: N('50% من رسم أول درجة', '50% of first-instance fee') })] },
        { ar: 'دعوى عمالية من صاحب العمل', en: 'Labour claim by the employer', val: 'claim', st: [st('first', rakClaim, { basis: N('القاعدة العامة 6%', 'General rule 6%') }), st('appeal', (v, a) => ceil(rakClaim(a) / 2), { dep: 2000, app: 1, basis: N('50% + تأمين 2,000', '50% + 2,000 deposit') })] },
      ],
    },
    {
      ar: 'محكمة الأحوال الشخصية', en: 'Personal Status Court',
      reqs: [
        { ar: 'دعوى طلاق', en: 'Divorce claim', st: [st('first', F(500), { basis: N('الجدول', 'Schedule') }), st('appeal', F(200), { basis: N('الجدول', 'Schedule') }), st('cass', F(200), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'دعوى أحوال شخصية أخرى', en: 'Other personal status claim', val: 'cnt', st: [st('first', (v) => 200 * Math.max(1, Math.round(v)), { basis: N('200 لكل طلب؛ النفقة معفاة', '200 per request; maintenance exempt') }), st('appeal', F(200), { basis: N('الأحكام الفرعية 100', 'Interlocutory 100') }), st('cass', F(200), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'المنازعات المالية بين الزوجين', en: 'Spousal financial disputes', val: 'claim', st: [st('first', P(0.01, 0, 30000), { basis: N('1% بحد أقصى 30,000', '1%, max 30,000') })] },
        { ar: 'دعوى تركات', en: 'Inheritance claim', st: [st('first', F(2000), { basis: N('الجدول', 'Schedule') })] },
      ],
    },
    {
      ar: 'المحاكم الجزائية', en: 'Criminal Courts',
      reqs: [
        { ar: 'مخالفة', en: 'Contravention', st: [st('first', F(25), { basis: N('عند الإدانة، تُرد عند البراءة', 'On conviction, refunded on acquittal') }), st('appeal', F(500), { basis: N('استئناف المحكوم عليه', 'Appeal by the convicted') })] },
        { ar: 'جنحة', en: 'Misdemeanour', st: [st('first', F(50), { basis: N('عند الإدانة', 'On conviction') }), st('appeal', F(500), { basis: N('استئناف المحكوم عليه', 'Appeal by the convicted') }), st('cass', F(500), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'جناية', en: 'Felony', st: [st('first', F(100), { basis: N('عند الإدانة', 'On conviction') }), st('appeal', F(500), { basis: N('استئناف المحكوم عليه', 'Appeal by the convicted') }), st('cass', F(500), { basis: N('الجدول', 'Schedule') })] },
      ],
    },
  ],
};

/* ---------- Federal & Sharjah (same schedule shape) ---------- */
function fedLike(min: number, labAppeal: number, depA: number): Court[] {
  const c = fedClaim(min);
  const po = P(0.04, 500, 45000);
  const depTxt = depA.toLocaleString('en');
  return [
    {
      ar: 'المحكمة المدنية والتجارية', en: 'Civil & Commercial Court',
      reqs: [
        {
          ar: 'دعوى معلومة القيمة', en: 'Claim of known value', val: 'claim',
          st: [
            st('first', c, { basis: N('4% على أول 500,000 و6% على ما زاد، بحد أقصى 45,000' + (min ? ' وحد أدنى ' + min : ''), '4% on the first 500,000 and 6% above, max 45,000' + (min ? ', min ' + min : '')) }),
            st('appeal', (v, a) => Math.min(15000, ceil(a * 0.05)), { dep: depA, app: 1, basis: N('5% من القيمة المستأنفة بحد أقصى 15,000 + تأمين ' + depTxt, '5% of appealed value, max 15,000 + ' + depTxt + ' deposit') }),
            st('cass', F(2000), { dep: 3000, basis: N('2,000 + تأمين 3,000', '2,000 + 3,000 deposit') }),
            st('review', F(1000), { basis: N('التماس في غير المواد الجزائية', 'Non-criminal review') }),
            st('exec', P(0.02, 500, 3000), { basis: N('2% من المبلغ، حد أدنى 500 وأقصى 3,000', '2% of amount, min 500, max 3,000') }),
            st('obj1', F(750), { basis: N('اعتراض المنفذ ضده الأول', "Debtor's first objection") }),
            st('obj2', F(1500), { basis: N('كل اعتراض لاحق', 'Each later objection') }),
          ],
        },
        { ar: 'دعوى غير مقدرة القيمة', en: 'Unspecified-value claim', st: [st('first', F(4500), { basis: N('رسم ثابت', 'Fixed') }), st('cass', F(2000), { dep: 3000, basis: N('2,000 + تأمين 3,000', '2,000 + 3,000 deposit') }), st('exec', F(450), { basis: N('سند غير محدد القيمة', 'Unvalued instrument') })] },
        { ar: 'دعوى مستعجلة', en: 'Urgent (summary) claim', st: [st('first', F(750), { basis: N('الجدول', 'Schedule') }), st('appeal', F(750), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'أمر أداء', en: 'Payment order', val: 'claim', st: [st('order', po, { basis: N('4% بحد أدنى 500 وأقصى 45,000', '4%, min 500, max 45,000') }), st('griev', (v) => ceil(po(v) / 2), { basis: N('تظلم أو استئناف: نصف رسم الأمر', 'Objection or appeal: half the order fee') }), st('exec', P(0.02, 500, 3000), { basis: N('2%، 500–3,000', '2%, 500–3,000') })] },
        { ar: 'أمر على عريضة', en: 'Order on petition', st: [st('order', F(450), { basis: N('الجدول', 'Schedule') }), st('griev', F(450), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'طلب منع من السفر', en: 'Travel ban request', st: [st('order', F(3000), { basis: N('لكل شخص', 'Per person') }), st('griev', F(450), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'حجز تحفظي', en: 'Precautionary attachment', st: [st('order', F(750), { basis: N('على عقار أو سفينة أو طائرة 7,500', 'Real estate, ship or aircraft 7,500') }), st('griev', F(450), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'صحة أو نفاذ عقد', en: 'Validity or enforceability of a contract', val: 'claim', st: [st('first', P(0.05, 0, 45000), { basis: N('5% من قيمة العقد بحد أقصى 45,000', '5% of contract value, max 45,000') })] },
        { ar: 'حل شركة أو تعيين مصفٍّ', en: 'Company dissolution or liquidator', val: 'cap', st: [st('first', P(0.04, 150, 45000), { basis: N('4% من رأس المال، 150–45,000', '4% of capital, 150–45,000') })] },
        { ar: 'مطالبة بالأجرة', en: 'Rent payment claim', val: 'claim', st: [st('first', P(0.03), { basis: N('3% من قيمة الدعوى', '3% of claim value') })] },
        { ar: 'إفلاس أو إعادة هيكلة أو صلح واقٍ', en: 'Bankruptcy, restructuring or preventive settlement', st: [st('first', F(750), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'تصديق أو بطلان حكم تحكيم', en: 'Ratify or annul an arbitral award', st: [st('first', F(4500), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'تنفيذ حكم أجنبي', en: 'Enforcing a foreign judgment', st: [st('order', F(4500), { basis: N('الجدول', 'Schedule') })] },
      ],
    },
    {
      ar: 'محكمة العمل', en: 'Labour Court',
      reqs: [
        { ar: 'دعوى عمالية من العامل', en: 'Labour claim by the worker', val: 'claim', st: [st('first', (v) => (v <= 100000 ? 0 : Math.min(45000, ceil(v * 0.02))), { basis: N('معفاة حتى 100,000؛ ما زاد: 2% بحد أقصى 45,000', 'Exempt up to 100,000; above: 2%, max 45,000') }), st('appeal', (v, a) => (a <= 100000 ? 0 : Math.min(15000, ceil(a * labAppeal))), { app: 1, basis: N(labAppeal === 0.02 ? '2% بحد أقصى 15,000' : '5% بحد أقصى 15,000 (رسم الاستئناف العام)', labAppeal === 0.02 ? '2%, max 15,000' : '5%, max 15,000 (general appeal fee)') })] },
        { ar: 'دعوى عمالية من صاحب العمل', en: 'Labour claim by the employer', val: 'claim', st: [st('first', c, { basis: N('القاعدة العامة', 'General rule') }), st('appeal', (v, a) => Math.min(15000, ceil(a * 0.05)), { dep: depA, app: 1, basis: N('5% بحد أقصى 15,000', '5%, max 15,000') })] },
      ],
    },
    {
      ar: 'محكمة الأحوال الشخصية', en: 'Personal Status Court',
      reqs: [
        { ar: 'دعوى أحوال شخصية', en: 'Personal status claim', st: [st('first', F(75), { basis: N('النفقة والحضانة معفاة', 'Maintenance and custody exempt') }), st('appeal', F(150), { basis: N('القرارات التمهيدية والأحكام النهائية', 'Interim and final decisions') })] },
        { ar: 'المنازعات المالية بين الزوجين', en: 'Spousal financial disputes', val: 'claim', st: [st('first', P(0.01, min, 45000), { basis: N('1% بحد أقصى 45,000', '1%, max 45,000') })] },
        { ar: 'قسمة تركة أو فتح ملف تركة', en: 'Estate division or estate file', st: [st('first', F(750), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'أمر على عريضة (أحوال شخصية)', en: 'Order on petition (personal status)', st: [st('order', F(75), { basis: N('الجدول', 'Schedule') }), st('griev', F(75), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'منع سفر (أحوال شخصية)', en: 'Travel ban (personal status)', st: [st('order', F(150), { basis: N('الجدول', 'Schedule') }), st('griev', F(150), { basis: N('الجدول', 'Schedule') })] },
      ],
    },
    {
      ar: 'المحاكم الجزائية', en: 'Criminal Courts',
      reqs: [
        { ar: 'مخالفة', en: 'Contravention', st: [st('first', F(35), { basis: N('عند الإدانة', 'On conviction') }), st('appeal', F(35), { basis: N('الجدول', 'Schedule') })] },
        { ar: 'جنحة', en: 'Misdemeanour', st: [st('first', F(75), { basis: N('عند الإدانة', 'On conviction') }), st('appeal', F(75), { basis: N('الجدول', 'Schedule') }), st('cass', F(300), { basis: N('النقض وإعادة النظر', 'Cassation and review') })] },
        { ar: 'جناية', en: 'Felony', st: [st('first', F(150), { basis: N('عند الإدانة', 'On conviction') }), st('appeal', F(150), { basis: N('الجدول', 'Schedule') }), st('cass', F(300), { basis: N('النقض وإعادة النظر', 'Cassation and review') })] },
      ],
    },
  ];
}

const sharjah: CourtSystem = {
  ar: 'الشارقة — محاكم الشارقة (نظام محلي منذ 1/1/2026)',
  en: 'Sharjah — Sharjah Courts (local since 1 Jan 2026)',
  src: [
    ['قانون رقم (8) لسنة 2025 بتنظيم الرسوم القضائية في إمارة الشارقة (نافذ من 1/1/2026)', 'Sharjah Law No. 8 of 2025 on judicial fees (in force 1 Jan 2026)', 'https://og.shj.ae/TashView.aspx?I=1753858'],
    ['قرار المجلس التنفيذي رقم (62) لسنة 2025 بشأن الرسوم القضائية أمام المحاكم والنيابة العامة', 'Executive Council Decision No. 62 of 2025 (fee schedule)', 'https://m-award.shj.ae/Assets/Laws/Unsigned/62-%20%D8%A8%D8%B4%D8%A3%D9%86%20%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%85%20%D8%A7%D9%84%D9%82%D8%B6%D8%A7%D8%A6%D9%8A%D8%A9%20%D8%A3%D9%85%D8%A7%D9%85%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%83%D9%85%20%D9%88%D8%A7%D9%84%D9%86%D9%8A%D8%A7%D8%A8%D8%A7%D8%AA%20%D9%81%D9%8A%20%D8%A5%D9%85%D8%A7%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D8%A7%D8%B1%D9%82%D8%A9.pdf'],
  ],
  courts: fedLike(500, 0.02, 1000),
};

const federal: CourtSystem = {
  ar: 'المحاكم الاتحادية — عجمان، الفجيرة، أم القيوين',
  en: 'Federal Courts — Ajman, Fujairah, Umm Al Quwain',
  src: [
    ['قانون اتحادي رقم (13) لسنة 2016 بشأن الرسوم القضائية أمام المحاكم الاتحادية', 'Federal Law No. 13 of 2016 on judicial fees', 'https://uaelegislation.gov.ae/ar/legislations/1188'],
    ['قرار مجلس الوزراء رقم (59) لسنة 2024 باستبدال جدول الرسوم القضائية', 'Cabinet Resolution No. 59 of 2024 replacing the fee schedule', 'https://uaelegislation.gov.ae/ar/constitution/modifications/1737/download'],
  ],
  courts: fedLike(0, 0.05, 1000),
};

export const COURT_SYSTEMS: CourtSystem[] = [dubai, abudhabi, sharjah, rak, federal];

/** Stages counted in the "main path" total; the rest are optional (greyed). */
export const MAIN_STAGES: StageKey[] = ['first', 'order', 'appeal', 'cass', 'exec'];

export const COURT_FEES_LAST_REVIEWED = '2026-12-08';

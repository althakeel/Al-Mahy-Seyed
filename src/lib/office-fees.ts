/**
 * INTERNAL office fee schedule (حاسبة أتعاب المكتب).
 * Staff-only: used by /[locale]/dashboard/fee-calculator. Do not link from public pages.
 * Ported from the original standalone calculator; edit the numbers here to update the schedule.
 */

export type Lang = 'ar' | 'en';
export type Money = number | [number, number];

export type CaseType = 'civil' | 'lab' | 'exec' | 'bank' | 'crim' | 'fam' | 'coll' | 'inq' | 'draft' | 'corp';
type Opt = [string, string, string]; // [id, ar, en]

export interface CaseDef {
  n: [string, string];
  roles?: Opt[];
  subs?: Opt[];
  subsFor?: string;
}

export const CASES: Record<CaseType, CaseDef> = {
  civil: { n: ['مدني', 'Civil'], roles: [['p', 'مدعي', 'Claimant'], ['d', 'مدعى عليه', 'Defendant']] },
  lab: { n: ['عمالي', 'Labour'], roles: [['p', 'العامل', 'Employee'], ['d', 'صاحب العمل (الشركة)', 'Employer (company)']] },
  exec: { n: ['تنفيذ', 'Execution'], roles: [['p', 'طالب تنفيذ', 'Execution applicant'], ['d', 'منفذ ضده', 'Judgment debtor']] },
  bank: { n: ['إفلاس وتصفية', 'Bankruptcy & liquidation'], roles: [['p', 'رافع الإفلاس', 'Filing party'], ['d', 'مرفوع ضده الإفلاس', 'Party filed against']] },
  crim: {
    n: ['جنائي (جزائي)', 'Criminal'],
    roles: [['p', 'شاكي', 'Complainant'], ['d', 'متهم', 'Accused']],
    subs: [['stages', 'مراحل القضية', 'Case stages'], ['clp', 'استرحام من العقوبة', 'Clemency from the sentence'], ['cld', 'استرحام من الإبعاد (إلغاء الإبعاد)', 'Clemency from deportation (cancel deportation)']],
    subsFor: 'd',
  },
  fam: { n: ['أحوال شخصية (أسرة)', 'Personal status (family)'], roles: [['h', 'الزوج', 'Husband'], ['w', 'الزوجة', 'Wife']] },
  coll: { n: ['إجراءات تحصيل', 'Debt collection'], subs: [['full', 'إجراءات تحصيل شاملة', 'Full collection process'], ['note', 'إنذار من المكتب فقط', 'Office demand letter only']] },
  inq: { n: ['استعلام', 'Inquiry'], subs: [['civ', 'استعلام مدني', 'Civil inquiry'], ['cri', 'استعلام جنائي', 'Criminal inquiry'], ['imm', 'استعلام هجرة', 'Immigration inquiry']] },
  draft: {
    n: ['صياغة عقود', 'Contract drafting'],
    subs: [['sale', 'عقد بيع وشراء', 'Sale & purchase agreement'], ['part', 'اتفاقية شراكة', 'Partnership agreement'], ['mou', 'مذكرة تفاهم MOU', 'MOU'], ['other', 'عقد / اتفاقية أخرى', 'Other contract / agreement'], ['rev', 'تعديل أو مراجعة عقد', 'Contract amendment or review']],
  },
  corp: { n: ['خدمات الشركات', 'Corporate services'], subs: [['liq', 'تصفية شركة كاملة', 'Full company liquidation'], ['res', 'إعادة هيكلة شركات', 'Group restructuring']] },
};

export const CLIENT_TYPES: [number, string, string][] = [
  [0, 'عميل عادي', 'Walk-in client'],
  [10, 'عقد بدون باكج (خصم 10%)', 'Contract, no package (10% off)'],
  [20, 'باكج شهري (خصم 20%)', 'Monthly package (20% off)'],
];

export const BROKER_TYPES: [number, string, string][] = [
  [0, 'لا يوجد', 'No broker'],
  [15, 'بروكر 15%', 'Broker 15%'],
  [20, 'بروكر 20%', 'Broker 20%'],
];

export const FEE_CAP = 75000;

export interface FeeLine { l: string; w: string; v: Money; monthly?: boolean; nocap?: boolean }
export interface FeeResult {
  lines: FeeLine[];
  succ: { p?: number; abs?: number | null; base: string } | null;
  later: { w: string; v: Money }[];
  notes: string[];
  tag: string;
  f: { amt?: string; amtHint?: string; col?: string; colHint?: string };
  empty?: string;
}

export const n0 = (n: number) => Math.round(n).toLocaleString('en-US');
export const mul = (v: Money, m: number): Money => (Array.isArray(v) ? [v[0] * m, v[1] * m] : v * m);
export const add = (x: Money, y: Money): Money =>
  Array.isArray(x) || Array.isArray(y)
    ? ([0, 1].map((i) => (Array.isArray(x) ? x[i] : x) + (Array.isArray(y) ? y[i] : y)) as [number, number])
    : x + y;

export function makeFormat(lang: Lang) {
  const L = (a: string, e: string) => (lang === 'ar' ? a : e);
  const fmt = (n: number) => L(n0(n) + ' درهم', 'AED ' + n0(n));
  const rng = (v: Money) =>
    Array.isArray(v)
      ? v[0] === v[1]
        ? fmt(v[0])
        : L(n0(v[0]) + ' – ' + fmt(v[1]), 'AED ' + n0(v[0]) + ' – ' + n0(v[1]))
      : fmt(v);
  return { L, fmt, rng };
}

const tierOf = (a: number) => (a <= 500000 ? 1 : a < 1000000 ? 2 : 3);
const capV = (v: Money): Money => (Array.isArray(v) ? [Math.min(v[0], FEE_CAP), Math.min(v[1], FEE_CAP)] : Math.min(v, FEE_CAP));
export const optName = (list: Opt[], id: string, lang: Lang) => {
  const x = list.find((s) => s[0] === id);
  return x ? (lang === 'ar' ? x[1] : x[2]) : '';
};

export function calcFees(lang: Lang, type: CaseType, role: string, sub: string | null, a: number, q: number, col: number | null): FeeResult {
  const { L, fmt } = makeFormat(lang);
  const R: FeeResult = { lines: [], succ: null, later: [], notes: [], tag: '', f: {} };
  const OPT = L('(اختياري — لتقدير نسبة التحصيل)', '(optional, to estimate the success fee)');
  const atFile = L('عند استلام الملف', 'On opening the file');
  const TIERN: Record<number, string> = {
    1: L('أقل من 500,000 درهم', 'Under AED 500,000'),
    2: L('من 500,001 إلى أقل من 1,000,000', 'AED 500,001 to under 1,000,000'),
    3: L('1,000,000 درهم فما فوق', 'AED 1,000,000 and above'),
  };

  if (type === 'civil') {
    R.f = {
      amt: L('قيمة المطالبة (درهم)', 'Claim amount (AED)'),
      col: role === 'p' ? L('المبلغ المتوقع تحصيله', 'Expected amount collected') : L('المبلغ المتوقع توفيره', 'Expected amount saved'),
      colHint: L('(اختياري — فاضي = كامل المطالبة)', '(optional, blank = full claim)'),
    };
    if (!a) { R.empty = L('اكتب قيمة المطالبة', 'Enter the claim amount'); return R; }
    const t = tierOf(a);
    R.tag = L('شريحة: ', 'Band: ') + TIERN[t];
    const of = L('من قيمة المطالبة', 'of the claim');
    if (t === 1) {
      R.lines.push({ l: '5% ' + of + L(' (حد أدنى 5,000)', ' (min AED 5,000)'), w: atFile, v: Math.max(0.05 * a, 5000) });
      R.lines.push({ l: '2% ' + of + L(' (حد أدنى 5,000)', ' (min AED 5,000)'), w: L('عند صدور حكم أول درجة', 'On first-instance judgment'), v: Math.max(0.02 * a, 5000) });
      [L('عند بدء الاستئناف', 'on filing the appeal'), L('عند صدور حكم الاستئناف', 'on the appeal judgment'), L('عند بدء الطعن (التمييز)', 'on filing cassation'), L('عند صدور حكم الطعن', 'on the cassation judgment')].forEach((w) => R.later.push({ w, v: 0.02 * a }));
    } else {
      R.lines.push({ l: '3% ' + of, w: atFile, v: 0.03 * a });
      R.lines.push({ l: '3% ' + of, w: L('عند صدور حكم أول درجة', 'On first-instance judgment'), v: 0.03 * a });
      R.notes.push(L('أتعاب الاستئناف والطعن لهذه الشريحة تُتفق عند بدء المرحلة.', 'Appeal and cassation fees for this band are agreed when that stage starts.'));
    }
    R.succ = { p: 3, base: role === 'p' ? L('من المبلغ المحصَّل', 'of the amount collected') : L('من المبلغ الموفَّر على الموكل', 'of the amount saved for the client') };
  } else if (type === 'crim' && role === 'd' && sub && sub !== 'stages') {
    R.tag = L('استرحام', 'Clemency petition');
    R.lines.push({ l: L('أتعاب مقدمة', 'Upfront fee'), w: atFile, v: 15000 });
    R.lines.push({ l: L('أتعاب مؤخرة', 'Second payment'), w: L('فقط إذا تم قبول الاسترحام', 'Only if the petition is accepted'), v: 80000, nocap: true });
    R.notes.push(L('المؤخر (80,000) مستحق فقط في حالة قبول الاسترحام، ومستثنى من الحد الأقصى 75,000.', 'The second payment (AED 80,000) is due only if the petition is accepted, and is exempt from the AED 75,000 cap.'));
  } else if (type === 'lab') {
    const v = role === 'p' ? 7000 : 10000;
    R.f = {
      amt: L('قيمة المطالبة (درهم)', 'Claim amount (AED)'), amtHint: OPT,
      col: role === 'p' ? L('المبلغ المتوقع تحصيله', 'Expected amount collected') : L('المبلغ المتوقع توفيره', 'Expected amount saved'),
      colHint: L('(اختياري — فاضي = كامل المطالبة)', '(optional, blank = full claim)'),
    };
    R.lines.push({ l: L('أتعاب مقدمة', 'Upfront fee'), w: atFile, v });
    R.lines.push({ l: L('أتعاب مؤخرة', 'Second payment'), w: L('عند صدور حكم أول درجة', 'On first-instance judgment'), v });
    R.succ = role === 'p' ? { p: 10, base: L('من المبلغ المحصَّل', 'of the amount collected') } : { p: 5, base: L('من المبلغ الموفَّر على الشركة', 'of the amount saved for the company') };
  } else if (type === 'exec') {
    if (role === 'p') {
      R.f = { amt: L('المبلغ المطلوب تنفيذه (درهم)', 'Amount to be enforced (AED)'), amtHint: OPT };
      R.lines.push({ l: L('أتعاب مقدمة (من 7,000 إلى 10,000)', 'Upfront fee (AED 7,000 to 10,000)'), w: atFile, v: [7000, 10000] });
      R.succ = { p: 8, base: L('من المبلغ المحصَّل مباشرة', 'of the amount collected') };
    } else {
      R.lines.push({ l: L('أتعاب مقدمة', 'Upfront fee'), w: atFile, v: 5000 });
      R.lines.push({ l: L('متابعة شهرية للملف', 'Monthly file follow-up'), w: L('كل شهر', 'Every month'), v: [400, 500], monthly: true });
      R.notes.push(L('المتابعة الشهرية (400 – 500 درهم) مستمرة طول فترة الملف، والإجمالي محسوب على شهر واحد.', 'The monthly follow-up (AED 400–500) runs for the life of the file; the total counts one month.'));
    }
  } else if (type === 'bank') {
    if (role === 'p') {
      R.lines.push({ l: L('أتعاب مقدمة', 'Upfront fee'), w: atFile, v: 50000 }, { l: L('أتعاب مؤخرة', 'Second payment'), w: L('بعد قرار القاضي بفتح إجراءات الإفلاس', 'After the judge opens bankruptcy proceedings'), v: 50000 });
      R.notes.push(L('تشمل المراحل حتى قرار الإفلاس النهائي.', 'Covers all stages up to the final bankruptcy decision.'));
    } else R.lines.push({ l: L('أتعاب الملف كاملة', 'Full file fee'), w: atFile, v: 10000 });
  } else if (type === 'crim') {
    const stages: [string, number, number][] =
      role === 'p'
        ? [[L('البلاغ', 'Police report'), 10000, 50000], [L('النيابة العامة', 'Public prosecution'), 10000, 50000], [L('محكمة أول درجة', 'First-instance court'), 8000, 60000], [L('الاستئناف', 'Appeal'), 8000, 60000]]
        : [[L('الشرطة', 'Police'), 8000, 8000], [L('النيابة العامة', 'Public prosecution'), 10000, 10000], [L('الخبرة', 'Expert stage'), 10000, 10000], [L('محكمة أول درجة', 'First-instance court'), 20000, 20000], [L('الاستئناف', 'Appeal'), 20000, 20000]];
    stages.forEach(([n, lo, hi]) => R.lines.push({ l: L('مرحلة ', 'Stage: ') + n, w: L('عند بدء المرحلة', 'When the stage starts'), v: lo === hi ? lo : [lo, hi] }));
    if (role === 'p') {
      R.f = { amt: L('قيمة التسوية أو التنازل المتوقعة (درهم)', 'Expected settlement / waiver amount (AED)'), amtHint: OPT };
      R.succ = { p: 7, base: L('في حالة التسوية أو التنازل فقط', 'only on settlement or waiver') };
      R.tag = L('الأتعاب نطاق: حد أدنى – حد أقصى', 'Fees are a range: minimum – maximum');
    }
  } else if (type === 'fam') {
    R.lines.push({ l: L('الدعوى – أول درجة', 'Case – first instance'), w: atFile, v: 15000 });
    R.lines.push({ l: L('الاستئناف', 'Appeal'), w: L('عند بدء الاستئناف', 'On filing the appeal'), v: 15000 });
    if (role === 'h') {
      R.f = { amt: L('النفقة الشهرية المطلوبة من الزوجة (درهم)', 'Monthly maintenance claimed by the wife (AED)'), col: L('النفقة الشهرية المحكوم بها (درهم)', 'Monthly maintenance awarded (AED)') };
      const sv = a ? Math.max(a - (col || 0), 0) : null;
      R.succ = {
        abs: sv == null || col == null ? null : sv * 3,
        base: sv == null || col == null ? L('الموفَّر شهريًا (المطلوب − المحكوم به) × 3 شهور', 'Monthly saving (claimed − awarded) × 3 months') : L('الموفَّر شهريًا ' + fmt(sv) + ' × 3 شهور', 'Monthly saving ' + fmt(sv) + ' × 3 months'),
      };
    } else {
      R.f = { amt: L('النفقة الشهرية المحكوم بها (درهم)', 'Monthly maintenance awarded (AED)') };
      R.succ = { abs: a ? a * 2 : null, base: a ? L('نفقة أول شهرين (' + fmt(a) + ' × 2)', 'First two months of maintenance (' + fmt(a) + ' × 2)') : L('نفقة أول شهرين من الحكم', 'First two months of awarded maintenance') };
    }
  } else if (type === 'coll') {
    R.f = { amt: L('المبلغ المطلوب تحصيله (درهم)', 'Amount to collect (AED)'), amtHint: OPT };
    R.lines.push({ l: sub === 'full' ? L('إجراءات تحصيل شاملة (إنذار من المكتب، إنذار كاتب عدل، تنفيذ شيكات…)', 'Full collection (office demand, notary notice, cheque enforcement…)') : L('إرسال إنذار من المكتب', 'Office demand letter'), w: atFile, v: 2000 });
    R.succ = { p: sub === 'full' ? 15 : 10, base: L('من المبالغ المحصَّلة', 'of amounts collected') };
  } else if (type === 'inq') {
    const prices: Record<string, number> = { civ: 1000, cri: 500, imm: 500 };
    R.lines.push({ l: optName(CASES.inq.subs!, sub || 'civ', lang) + (q > 1 ? ' × ' + q : ''), w: L('عند الطلب', 'On request'), v: (prices[sub || 'civ'] ?? 1000) * q });
  } else if (type === 'draft') {
    R.lines.push({ l: optName(CASES.draft.subs!, sub || 'sale', lang), w: L('عند الطلب', 'On request'), v: sub === 'rev' ? 1500 : 3000 });
  } else if (type === 'corp') {
    if (sub === 'liq') {
      R.lines.push({ l: L('تصفية الشركة كاملة (شاملة الرسوم الحكومية)', 'Full liquidation (government fees included)'), w: atFile, v: 25000 });
    } else {
      const v = q <= 3 ? 20000 : q <= 5 ? 40000 : 60000;
      R.lines.push({ l: L('إعادة هيكلة ', 'Restructuring of ') + q + L(q <= 10 && q > 2 ? ' شركات' : ' شركة', q > 1 ? ' companies' : ' company'), w: atFile, v });
      R.tag = L('حتى 3 شركات 20,000 · حتى 5 شركات 40,000 · أكثر من 5 شركات 60,000', 'Up to 3 companies 20,000 · up to 5 40,000 · more than 5 60,000');
    }
  }

  [0, 1].forEach((i) => {
    const x = R.lines[i];
    if (!x || x.monthly || x.nocap) return;
    const c = capV(x.v);
    if (JSON.stringify(c) !== JSON.stringify(x.v)) {
      x.v = c;
      x.l += L(' (بحد أقصى 75,000)', ' (capped at AED 75,000)');
    }
  });
  return R;
}

export const SCHEDULE: Record<Lang, [string, string[]][]> = {
  ar: [
    ['عام', ['الحد الأقصى: 75,000 للمقدم و75,000 للدفعة الثانية', 'خصم العميل: عقد بدون باكج 10%، باكج شهري 20% على كل المبالغ', 'البروكر: يُضاف 15% أو 20% على الأتعاب المستحقة بعد الخصم']],
    ['مدني (مدعي / مدعى عليه)', ['أقل من 500,000: ‏5% مقدم (حد أدنى 5,000) + 2% بعد حكم أول درجة (حد أدنى 5,000) + 2% لكل مرحلة استئناف/طعن', '500,001 فما فوق: ‏3% + 3%', 'نسبة التحصيل: 3% من المحصَّل أو الموفَّر']],
    ['عمالي', ['العامل: 7,000 مقدم + 7,000 مؤخر + 10% من المحصَّل', 'صاحب العمل: 10,000 مقدم + 10,000 مؤخر + 5% من الموفَّر']],
    ['تنفيذ', ['طالب تنفيذ: 7,000 – 10,000 مقدم + 8% من المحصَّل', 'منفذ ضده: 5,000 مقدم + 400 – 500 شهريًا']],
    ['إفلاس وتصفية', ['رافع الإفلاس: 50,000 مقدم + 50,000 بعد قرار فتح الإجراءات', 'مرفوع ضده: 10,000 فقط']],
    ['جنائي', ['شاكي: بلاغ 10–50 ألف، نيابة 10–50 ألف، أول درجة 8–60 ألف، استئناف 8–60 ألف', 'شاكي: 7% في حالة التسوية أو التنازل فقط', 'متهم: شرطة 8,000، نيابة 10,000، خبرة 10,000، أول درجة 20,000، استئناف 20,000', 'متهم – استرحام (من العقوبة أو الإبعاد): 15,000 مقدم + 80,000 مؤخر في حالة القبول فقط']],
    ['أحوال شخصية', ['الزوج والزوجة: أول درجة 15,000 + استئناف 15,000', 'الزوج: + الموفَّر من النفقة الشهرية × 3 شهور', 'الزوجة: + نفقة أول شهرين من الحكم']],
    ['خدمات الشركات', ['تصفية شركة كاملة شاملة الرسوم الحكومية: 25,000', 'إعادة هيكلة: حتى 3 شركات 20,000 · حتى 5 شركات 40,000 · أكثر من 5 شركات 60,000']],
    ['إجراءات تحصيل', ['شاملة (إنذار مكتب، إنذار كاتب عدل، تنفيذ شيكات…): 2,000 + 15% من المحصَّل', 'إنذار من المكتب فقط: 2,000 + 10% من المحصَّل']],
    ['أخرى', ['استعلام: مدني 1,000 · جنائي 500 · هجرة 500', 'صياغة عقود (بيع وشراء، شراكة، MOU…): 3,000 · تعديل أو مراجعة: 1,500']],
  ],
  en: [
    ['General', ['Cap: AED 75,000 upfront and AED 75,000 second payment', 'Client discount: contract without package 10%, monthly package 20% on all amounts', 'Broker: 15% or 20% added on the fees due after discount']],
    ['Civil (claimant / defendant)', ['Under 500,000: 5% upfront (min 5,000) + 2% on first-instance judgment (min 5,000) + 2% per appeal/cassation step', '500,001 and above: 3% + 3%', 'Success fee: 3% of the amount collected or saved']],
    ['Labour', ['Employee: AED 7,000 upfront + 7,000 second payment + 10% of the amount collected', 'Employer: AED 10,000 upfront + 10,000 second payment + 5% of the amount saved']],
    ['Execution', ['Applicant: AED 7,000–10,000 upfront + 8% of the amount collected', 'Judgment debtor: AED 5,000 upfront + 400–500 per month']],
    ['Bankruptcy & liquidation', ['Filing party: AED 50,000 upfront + 50,000 once proceedings open', 'Party filed against: AED 10,000 only']],
    ['Criminal', ['Complainant: police report 10–50k, prosecution 10–50k, first instance 8–60k, appeal 8–60k', 'Complainant: 7% only on settlement or waiver', 'Accused: police 8,000, prosecution 10,000, expert 10,000, first instance 20,000, appeal 20,000', 'Accused – clemency petition (sentence or deportation): AED 15,000 upfront + 80,000 only if accepted']],
    ['Personal status', ['Husband or wife: first instance AED 15,000 + appeal 15,000', 'Husband: + monthly maintenance saved × 3 months', 'Wife: + first two months of awarded maintenance']],
    ['Corporate services', ['Full company liquidation incl. government fees: AED 25,000', 'Restructuring: up to 3 companies 20,000 · up to 5 40,000 · more than 5 60,000']],
    ['Debt collection', ['Full process (office demand, notary notice, cheque enforcement…): AED 2,000 + 15% of amounts collected', 'Office demand letter only: AED 2,000 + 10% of amounts collected']],
    ['Other', ['Inquiry: civil 1,000 · criminal 500 · immigration 500', 'Contract drafting (sale, partnership, MOU…): 3,000 · amendment or review: 1,500']],
  ],
};

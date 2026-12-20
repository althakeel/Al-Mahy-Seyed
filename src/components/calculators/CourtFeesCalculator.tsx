'use client';

import { useState } from 'react';
import { COURT_SYSTEMS, MAIN_STAGES, VALUE_LABELS, type Lang } from '@/lib/court-fees';

const COPY = {
  ar: {
    em: 'الإمارة / النظام القضائي', ct: 'المحكمة', rq: 'نوع الدعوى أو الطلب', st: 'الدرجة القضائية / المرحلة',
    vh: '(درهم)', a: 'قيمة الشق المستأنف', ah: '(اتركه فارغاً إذا كان الاستئناف عن كامل القيمة)',
    scope: 'تشمل الحاسبة الرسوم القضائية والتأمينات فقط، ولا تشمل رسوم الخدمات الإلكترونية والإعلان القضائي وأتعاب الخبرة والمحاماة.',
    now: 'يُدفع مقدماً عند القيد', dep: 'تأمين (يُسترد أو يُصادر)', lat: 'يُحصّل لاحقاً (بعد الحكم أو عند التنفيذ)', cur: 'درهم',
    all: 'رسوم كل مراحل هذا الطلب', h: ['المرحلة', 'مقدماً', 'تأمين', 'لاحقاً', 'الأساس'],
    tot: 'إجمالي المسار الأساسي للقضية', sum: 'المقدّم مع التأمينات',
    leg: 'الإجمالي يجمع المراحل الأساسية بالترتيب: مركز التسوية لا يُحسب لأنه يُخصم من رسم المحكمة، والتظلم والالتماس والاعتراضات تظهر باللون الرمادي لأنها تُدفع فقط عند تقديمها. التأمين يُرد إذا كسبت الطعن ويُصادر إذا رُفض.',
    src: 'المصدر القانوني لهذا النظام',
    disc: 'الأرقام مأخوذة من نصوص قوانين وجداول الرسوم المنشورة رسمياً، وآخر مراجعة لها في 8 ديسمبر 2026. قد تفرض المحكمة رسوماً إضافية حسب ظروف الدعوى، والتقدير النهائي يصدر عن قلم المحكمة. هذه الحاسبة للاسترشاد وليست استشارة قانونية.',
    fee: 'الرسم', deposit: 'تأمين', later: 'بعد الحكم / عند انتهاء التنفيذ', total: 'المطلوب سداده الآن',
    exempt: 'معفاة من الرسوم', fix: 'رسم ثابت لا يتغير بالقيمة',
    ctaTitle: 'تحتاج تقديرًا دقيقًا لقضيتك؟', ctaText: 'مستشارونا يراجعون ملفك ويحددون الرسوم والخطوات المناسبة.', cta: 'تواصل عبر واتساب',
  },
  en: {
    em: 'Emirate / court system', ct: 'Court', rq: 'Claim or request type', st: 'Stage',
    vh: '(AED)', a: 'Value under appeal', ah: '(leave empty if the whole value is appealed)',
    scope: 'Covers judicial fees and deposits only; excludes e-service, notification, expert and lawyer fees.',
    now: 'Paid upfront at filing', dep: 'Deposit (refundable or forfeited)', lat: 'Collected later (after judgment or at execution)', cur: 'AED',
    all: 'Fees for every stage of this request', h: ['Stage', 'Upfront', 'Deposit', 'Later', 'Basis'],
    tot: 'Total for the main path of the case', sum: 'Upfront incl. deposits',
    leg: 'The total adds the main stages in order. The settlement centre is left out because it is deducted from the court fee; grievances, review and objections are greyed because they are paid only if filed. A deposit is refunded if the challenge succeeds and forfeited if it is dismissed.',
    src: 'Legal source for this system',
    disc: 'Figures are taken from the officially published fee laws and schedules, last reviewed on 8 December 2026. Courts may add fees depending on the case, and the court registry issues the final assessment. This calculator is guidance, not legal advice.',
    fee: 'Fee', deposit: 'Deposit', later: 'After judgment / on completion', total: 'Payable now',
    exempt: 'Exempt from fees', fix: 'Fixed fee, independent of value',
    ctaTitle: 'Need an exact estimate for your case?', ctaText: 'Our consultants review your file and confirm the fees and next steps.', cta: 'Chat on WhatsApp',
  },
} as const;

const fmt = (n: number) => n.toLocaleString('en-US');
const num = (x: string) => {
  const n = parseFloat(String(x).replace(/[,\s٬]/g, '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))));
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

const fieldClass =
  'w-full min-h-[48px] border border-[#0E1A2B]/15 bg-white px-3 text-[15px] text-[#0E1A2B] outline-none transition focus:border-[#B38D42] focus:ring-2 focus:ring-[#B38D42]/20';

function Step({ n }: { n: number }) {
  return (
    <span className="me-2 inline-grid h-6 w-6 place-items-center bg-[#0E1A2B] text-[12px] font-semibold text-white [font-variant-numeric:lining-nums]">
      {n}
    </span>
  );
}

export default function CourtFeesCalculator({ locale }: { locale: Lang }) {
  const t = COPY[locale];
  const L = (ar: string, en: string) => (locale === 'ar' ? ar : en);

  const [em, setEm] = useState(0);
  const [ct, setCt] = useState(0);
  const [rq, setRq] = useState(0);
  const [stI, setStI] = useState(0);
  const [value, setValue] = useState('750,000');
  const [appealed, setAppealed] = useState('');
  const E = COURT_SYSTEMS[em];
  const C = E.courts[ct] ?? E.courts[0];
  const R = C.reqs[rq] ?? C.reqs[0];
  const S = R.st[stI] ?? R.st[0];

  const needV = !!R.val;
  const v = needV ? num(value) : 0;
  const av = appealed.trim() === '' ? v : Math.min(v, num(appealed));
  const fee = S.fee(v, av);
  const dep = S.dep || 0;
  const lat = S.later ? S.later(v) : 0;

  const table = (() => {
    const rows = R.st.map((x, i) => ({
      x,
      i,
      f: x.fee(v, x.app ? av : v),
      d: x.dep || 0,
      l: x.later ? x.later(v) : 0,
      main: MAIN_STAGES.includes(x.k),
    }));
    const mains = rows.filter((r) => r.main);
    const sum = (k: 'f' | 'd' | 'l') => mains.reduce((acc, r) => acc + r[k], 0);
    return { rows, tf: sum('f'), td: sum('d'), tl: sum('l'), showTotal: mains.length > 1 };
  })();

  const path = [E, C, R].map((x) => x[locale].split(' — ')[0]).join(' › ') + ' › ' + L(S.ar, S.en);
  const note = fee === 0 && !dep ? t.exempt : !needV ? t.fix : '';

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* Form */}
      <form className="grid min-w-0 gap-5 border border-[#0E1A2B]/10 bg-white p-6 md:p-8" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="cf-em" className="mb-2 block text-sm font-semibold text-[#0E1A2B]"><Step n={1} />{t.em}</label>
          <select id="cf-em" className={fieldClass} value={em} onChange={(e) => { setEm(+e.target.value); setCt(0); setRq(0); setStI(0); }}>
            {COURT_SYSTEMS.map((x, i) => <option key={x.en} value={i}>{x[locale]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cf-ct" className="mb-2 block text-sm font-semibold text-[#0E1A2B]"><Step n={2} />{t.ct}</label>
          <select id="cf-ct" className={fieldClass} value={ct} onChange={(e) => { setCt(+e.target.value); setRq(0); setStI(0); }}>
            {E.courts.map((x, i) => <option key={x.en} value={i}>{x[locale]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cf-rq" className="mb-2 block text-sm font-semibold text-[#0E1A2B]"><Step n={3} />{t.rq}</label>
          <select id="cf-rq" className={fieldClass} value={rq} onChange={(e) => { setRq(+e.target.value); setStI(0); }}>
            {C.reqs.map((x, i) => <option key={x.en} value={i}>{x[locale]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cf-st" className="mb-2 block text-sm font-semibold text-[#0E1A2B]"><Step n={4} />{t.st}</label>
          <select id="cf-st" className={fieldClass} value={stI} onChange={(e) => setStI(+e.target.value)}>
            {R.st.map((x, i) => <option key={x.k + i} value={i}>{L(x.ar, x.en)}</option>)}
          </select>
        </div>
        {needV && R.val ? (
          <div>
            <label htmlFor="cf-v" className="mb-2 block text-sm font-semibold text-[#0E1A2B]">
              <Step n={5} />{L(VALUE_LABELS[R.val][0], VALUE_LABELS[R.val][1])}{' '}
              {R.val !== 'cnt' ? <span className="font-normal text-[#0E1A2B]/55">{t.vh}</span> : null}
            </label>
            <input
              id="cf-v"
              inputMode="decimal"
              autoComplete="off"
              className={fieldClass}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onBlur={() => { const n = num(value); setValue(n ? n.toLocaleString('en-US') : ''); }}
            />
          </div>
        ) : null}
        {needV && S.app ? (
          <div>
            <label htmlFor="cf-a" className="mb-2 block text-sm font-semibold text-[#0E1A2B]">
              {t.a} <span className="font-normal text-[#0E1A2B]/55">{t.ah}</span>
            </label>
            <input id="cf-a" inputMode="decimal" autoComplete="off" className={fieldClass} value={appealed} onChange={(e) => setAppealed(e.target.value)} />
          </div>
        ) : null}
        <p className="text-[13px] leading-6 text-[#0E1A2B]/55">{t.scope}</p>
      </form>

      {/* Receipt */}
      <section aria-live="polite" className="min-w-0">
        <div className="border border-[#0E1A2B]/10 bg-white">
          <div className="border-b border-dashed border-[#0E1A2B]/15 px-6 py-4 text-sm font-semibold text-[#0E1A2B]">{path}</div>
          <div className={`grid grid-cols-1 border-b border-dashed border-[#0E1A2B]/15 ${[true, !!dep, !!lat].filter(Boolean).length === 3 ? 'sm:grid-cols-3' : [true, !!dep, !!lat].filter(Boolean).length === 2 ? 'sm:grid-cols-2' : ''}`}>
            <div className="bg-[#0E1A2B] px-6 py-6 text-white">
              <small className="block text-[12px] text-white/60">{t.now}</small>
              <b className="mt-1 block font-[family-name:var(--font-heading)] text-[40px] font-medium leading-tight text-[#E8D5A8] [font-variant-numeric:lining-nums]">
                {fmt(fee)} <span className="font-[family-name:var(--font-sans)] text-sm font-medium text-white/60">{t.cur}</span>
              </b>
            </div>
            {dep ? (
              <div className="px-6 py-6 sm:border-s sm:border-[#0E1A2B]/10">
                <small className="block text-[12px] text-[#0E1A2B]/55">{t.dep}</small>
                <b className="mt-1 block font-[family-name:var(--font-heading)] text-[36px] font-medium leading-tight text-[#9A7635] [font-variant-numeric:lining-nums]">
                  {fmt(dep)} <span className="font-[family-name:var(--font-sans)] text-sm text-[#0E1A2B]/55">{t.cur}</span>
                </b>
              </div>
            ) : null}
            {lat ? (
              <div className="px-6 py-6 sm:border-s sm:border-[#0E1A2B]/10">
                <small className="block text-[12px] text-[#0E1A2B]/55">{t.lat}</small>
                <b className="mt-1 block font-[family-name:var(--font-heading)] text-[36px] font-medium leading-tight text-[#0E1A2B] [font-variant-numeric:lining-nums]">
                  {fmt(lat)} <span className="font-[family-name:var(--font-sans)] text-sm text-[#0E1A2B]/55">{t.cur}</span>
                </b>
              </div>
            ) : null}
          </div>
          <div className="px-6 py-3 text-[15px]">
            <div className="flex justify-between gap-4 border-b border-[#0E1A2B]/10 py-3">
              <span className="flex-1">{t.fee}<em className="mt-0.5 block text-[13px] not-italic text-[#0E1A2B]/55">{S.basis[locale]}</em></span>
              <span className="whitespace-nowrap font-semibold">{fmt(fee)} {t.cur}</span>
            </div>
            {dep ? (
              <div className="flex justify-between gap-4 border-b border-[#0E1A2B]/10 py-3">
                <span>{t.deposit}</span><span className="whitespace-nowrap font-semibold">{fmt(dep)} {t.cur}</span>
              </div>
            ) : null}
            <div className="flex justify-between gap-4 py-3">
              <b>{t.total}</b><span className="whitespace-nowrap font-semibold text-[#9A7635]">{fmt(fee + dep)} {t.cur}</span>
            </div>
            {lat ? (
              <div className="flex justify-between gap-4 border-t border-[#0E1A2B]/10 py-3">
                <span>{t.later}</span><span className="whitespace-nowrap font-semibold">{fmt(lat)} {t.cur}</span>
              </div>
            ) : null}
          </div>
          {note ? <p className="mx-6 mb-5 bg-[#F7F4EE] px-4 py-3 text-sm text-[#0E1A2B]/75">{note}</p> : null}
        </div>

        <h2 className="mt-12 text-[28px] font-medium text-[#0E1A2B] [html[lang=ar]_&]:font-bold">{t.all}</h2>
        <div className="mt-5 overflow-x-auto border border-[#0E1A2B]/10 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-[14px]">
            <thead>
              <tr className="text-start text-[12px] text-[#0E1A2B]/55">
                {t.h.map((h, i) => (
                  <th key={h} className={`border-b border-[#0E1A2B]/10 px-4 py-3 font-semibold ${i > 0 && i < 4 ? 'text-end' : 'text-start'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map(({ x, i, f, d, l, main }) => (
                <tr key={x.k + i} className={`${i === stI ? 'bg-[#F7F4EE]' : ''} ${main ? 'text-[#0E1A2B]' : 'text-[#0E1A2B]/45'}`}>
                  <td className="border-b border-[#0E1A2B]/10 px-4 py-3 align-top">{L(x.ar, x.en)}</td>
                  <td className="whitespace-nowrap border-b border-[#0E1A2B]/10 px-4 py-3 text-end align-top font-semibold">{fmt(f)}</td>
                  <td className="whitespace-nowrap border-b border-[#0E1A2B]/10 px-4 py-3 text-end align-top font-semibold">{d ? fmt(d) : ''}</td>
                  <td className="whitespace-nowrap border-b border-[#0E1A2B]/10 px-4 py-3 text-end align-top font-semibold">{l ? fmt(l) : ''}</td>
                  <td className="border-b border-[#0E1A2B]/10 px-4 py-3 align-top text-[13px]">{x.basis[locale]}</td>
                </tr>
              ))}
            </tbody>
            {table.showTotal ? (
              <tfoot>
                <tr className="font-bold">
                  <td className="border-t-2 border-[#0E1A2B] px-4 py-3">{t.tot}</td>
                  <td className="whitespace-nowrap border-t-2 border-[#0E1A2B] px-4 py-3 text-end text-[#9A7635]">{fmt(table.tf)}</td>
                  <td className="whitespace-nowrap border-t-2 border-[#0E1A2B] px-4 py-3 text-end">{table.td ? fmt(table.td) : ''}</td>
                  <td className="whitespace-nowrap border-t-2 border-[#0E1A2B] px-4 py-3 text-end">{table.tl ? fmt(table.tl) : ''}</td>
                  <td className="border-t-2 border-[#0E1A2B] px-4 py-3 text-[13px] font-semibold">
                    {t.sum}: {fmt(table.tf + table.td)} {t.cur}
                    {table.tl ? ` · ${t.later}: ${fmt(table.tl)} ${t.cur}` : ''}
                  </td>
                </tr>
              </tfoot>
            ) : null}
          </table>
        </div>
        <p className="mt-3 text-[13px] leading-6 text-[#0E1A2B]/55">{t.leg}</p>

        <div className="mt-10">
          <h2 className="text-[24px] font-medium text-[#0E1A2B] [html[lang=ar]_&]:font-bold">{t.src}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {E.src.map((s) => (
              <li key={s[2]}>
                <a href={s[2]} target="_blank" rel="noopener noreferrer" className="text-[#9A7635] underline decoration-[#B38D42]/40 underline-offset-4 hover:text-[#0E1A2B]">
                  {L(s[0], s[1])}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[13px] leading-6 text-[#0E1A2B]/55">{t.disc}</p>
        </div>

        <div className="mt-10 flex flex-col gap-5 bg-[#0E1A2B] p-7 text-white md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-heading)] text-[26px] leading-tight">{t.ctaTitle}</p>
            <p className="mt-2 text-sm text-white/65">{t.ctaText}</p>
          </div>
          <a href="https://wa.me/971504096028" target="_blank" rel="noopener noreferrer" className="ed-btn ed-btn-gold shrink-0">{t.cta}</a>
        </div>
      </section>
    </div>
  );
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  BROKER_TYPES,
  CASES,
  CLIENT_TYPES,
  SCHEDULE,
  add,
  calcFees,
  makeFormat,
  mul,
  n0,
  optName,
  type CaseType,
  type Lang,
  type Money,
} from '@/lib/office-fees';

const UI = {
  type: ['نوع القضية', 'Case type'], sub: ['نوع الطلب', 'Request type'], role: ['صفة الموكل', 'Client role'],
  client: ['نوع العميل', 'Client type'], broker: ['هل الملف فيه بروكر (سمسار)؟', 'Is there a broker on this file?'],
  c1: ['الدفعة الأولى (مقدم)', 'First payment (upfront)'], c2: ['الدفعة الثانية (مؤخر)', 'Second payment'], c3: ['نسبة التحصيل / Success fee', 'Success fee'],
  h1: ['البند', 'Item'], h2: ['موعد الاستحقاق', 'When due'], h3: ['المبلغ', 'Amount'],
  copy: ['نسخ العرض كنص', 'Copy quote as text'], reset: ['تفريغ', 'Clear'], sched: ['لائحة الأتعاب المستخدمة في الحساب', 'Fee schedule used in the calculation'],
} as const;

const STORAGE_KEY = 'almahy-office-fees';
const num = (s: string) => {
  const v = parseFloat(String(s || '').replace(/[,\s٬]/g, '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))));
  return Number.isFinite(v) && v > 0 ? v : 0;
};
type Saved = { type: CaseType; role?: string; sub?: string; amt?: string; col?: string; qty?: number; cli?: number; brk?: number };
// Component is only rendered client-side (dynamic, ssr: false), so reading storage during init is safe.
function loadSaved(): Saved | null {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return s && s.type in CASES ? (s as Saved) : null;
  } catch {
    return null;
  }
}
const pct = (p: number) => Math.round(p * 100) / 100 + '%';

const fieldClass =
  'w-full min-h-[46px] border border-[#0E1A2B]/15 bg-white px-3 text-[15px] text-[#0E1A2B] outline-none transition focus:border-[#B38D42] focus:ring-2 focus:ring-[#B38D42]/20';

function Segmented<T extends string | number>({
  options, value, onChange, lang,
}: { options: [T, string, string][]; value: T; onChange: (v: T) => void; lang: Lang }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([id, ar, en]) => (
        <button
          key={String(id)}
          type="button"
          aria-pressed={id === value}
          onClick={() => onChange(id)}
          className={`min-h-[44px] flex-1 basis-[140px] border px-3 text-sm font-semibold transition ${
            id === value ? 'border-[#0E1A2B] bg-[#0E1A2B] text-white' : 'border-[#0E1A2B]/15 bg-white text-[#0E1A2B] hover:border-[#B38D42]'
          }`}
        >
          {lang === 'ar' ? ar : en}
        </button>
      ))}
    </div>
  );
}

export default function OfficeFeesCalculator({ locale }: { locale: Lang }) {
  const lang = locale;
  const { L, fmt, rng } = makeFormat(lang);
  const u = (k: keyof typeof UI) => (lang === 'ar' ? UI[k][0] : UI[k][1]);

  const [saved] = useState(loadSaved);
  const [type, setType] = useState<CaseType>(saved?.type ?? 'civil');
  const [role, setRole] = useState<string>(saved?.role ?? 'p');
  const [sub, setSub] = useState<string>(saved?.sub ?? '');
  const [amt, setAmt] = useState<string>(saved ? saved.amt ?? '' : '1,000,000');
  const [col, setCol] = useState<string>(saved?.col ?? '');
  const [qty, setQty] = useState<number>(saved?.qty ?? 1);
  const [cli, setCli] = useState<number>(saved?.cli ?? 0);
  const [brk, setBrk] = useState<number>(saved?.brk ?? 0);
  const [msg, setMsg] = useState('');

  const def = CASES[type];
  const roles = def.roles;
  const effRole = roles && !roles.some((r) => r[0] === role) ? roles[0][0] : role;
  const subOn = !!def.subs && (!def.subsFor || def.subsFor === effRole);
  const effSub = subOn ? (def.subs!.some((s) => s[0] === sub) ? sub : def.subs![0][0]) : null;
  const a = num(amt);
  const q = Math.max(1, qty || 1);
  const R = useMemo(
    () => calcFees(lang, type, effRole, effSub, a, q, col.trim() === '' ? null : num(col)),
    [lang, type, effRole, effSub, a, q, col],
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ type, role: effRole, sub: effSub, amt, col, qty: q, cli, brk }));
    } catch {
      /* ignore */
    }
  }, [type, effRole, effSub, amt, col, q, cli, brk]);

  const showQty = type === 'inq' || (type === 'corp' && effSub === 'res');
  const roleTxt = roles ? optName(roles, effRole, lang) : '';
  const subTxt = subOn && effSub !== 'stages' ? optName(def.subs!, effSub!, lang) : '';
  const cliOpt = CLIENT_TYPES.find((c) => c[0] === cli);
  const cliTxt = cli && cliOpt ? (lang === 'ar' ? cliOpt[1] : cliOpt[2]) : '';
  const title = [lang === 'ar' ? def.n[0] : def.n[1], subTxt, roleTxt].filter(Boolean).join(' · ');
  const d = cli / 100;
  const b = brk / 100;
  const m = (1 - d) * (1 + b);

  const LN = R.lines.map((x) => ({ ...x, v: mul(x.v, m) }));
  let total: Money = 0;
  let list: Money = 0;
  LN.forEach((x) => { total = add(total, x.v); });
  R.lines.forEach((x) => { list = add(list, x.v); });
  const disc = mul(list, d);
  const brkAmt = mul(list, (1 - d) * b);

  let c3 = '—';
  let c3w = L('لا توجد نسبة تحصيل', 'No success fee');
  let succTxt = '';
  if (R.succ && R.succ.p == null) {
    const v = R.succ.abs == null ? null : (R.succ.abs ?? 0) * m;
    c3 = v == null ? '—' : fmt(v);
    c3w = R.succ.base;
    succTxt = (v == null ? '' : fmt(v) + ' — ') + R.succ.base;
  } else if (R.succ && R.succ.p != null) {
    const p = R.succ.p * m;
    const base = num(col) || a;
    c3 = pct(p);
    c3w = R.succ.base + (base ? ' ≈ ' + fmt((base * p) / 100) : '');
    succTxt = pct(p) + ' ' + R.succ.base + (base ? ' (≈ ' + fmt((base * p) / 100) + ')' : '');
  }

  const notes = [...R.notes];
  if (R.later.length)
    notes.unshift(
      L('مراحل لاحقة إن وُجدت (غير داخلة في الإجمالي): 2% من المطالبة ', 'Later stages if any (not in the total): 2% of the claim ') +
        R.later.map((x) => x.w + ' ' + rng(mul(x.v, m))).join(L('، ', ', ')) + '.',
    );
  if (R.succ && (d || b)) notes.push(L('نسبة التحصيل محسوبة بعد الخصم وزيادة البروكر.', 'The success fee already reflects the discount and broker uplift.'));
  notes.push(L('الأتعاب لا تشمل الرسوم القضائية والمصاريف.', 'Fees exclude court fees and expenses.'));

  const quoteText = R.empty
    ? ''
    : [
        L('عرض أتعاب: ', 'Fee quote: ') + title,
        cliTxt ? L('نوع العميل: ', 'Client type: ') + cliTxt : '',
        R.f.amt && a ? R.f.amt + ': ' + n0(a) : '',
        ...LN.map((x) => '- ' + x.l + ' (' + x.w + '): ' + rng(x.v)),
        d ? '- ' + L('خصم ', 'Discount ') + cli + '%: −' + rng(disc) : '',
        b ? '- ' + L('منها حصة البروكر ', 'Of which broker share ') + brk + '%: ' + rng(brkAmt) : '',
        L('الإجمالي: ', 'Total: ') + rng(total),
        succTxt ? L('نسبة التحصيل: ', 'Success fee: ') + succTxt : '',
      ].filter(Boolean).join('\n');

  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(quoteText);
      setMsg(L('تم النسخ', 'Copied'));
    } catch {
      setMsg(L('النسخ غير متاح هنا', 'Copy is not available here'));
    }
    setTimeout(() => setMsg(''), 2500);
  };

  const big = (label: string, value: string, sub: string, small: boolean) => (
    <div className="border-[#0E1A2B]/10 px-6 py-5 max-sm:border-t sm:border-s sm:first:border-s-0">
      <small className="block text-[12px] text-[#0E1A2B]/55">{label}</small>
      <strong className={`my-1 block font-[family-name:var(--font-heading)] font-medium leading-tight text-[#9A7635] [font-variant-numeric:lining-nums] ${small ? 'text-[22px]' : 'text-[30px]'}`}>
        {value}
      </strong>
      <span className="text-[13px] text-[#0E1A2B]/55">{sub}</span>
    </div>
  );

  return (
    <div>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <form className="grid min-w-0 gap-5 border border-[#0E1A2B]/10 bg-white p-6 md:p-7" onSubmit={(e) => e.preventDefault()} autoComplete="off">
          <div>
            <label htmlFor="of-type" className="mb-2 block text-sm font-semibold">{u('type')}</label>
            <select id="of-type" className={fieldClass} value={type} onChange={(e) => { setType(e.target.value as CaseType); setCol(''); if (e.target.value !== 'civil') setAmt(''); setSub(''); }}>
              {(Object.keys(CASES) as CaseType[]).map((k) => <option key={k} value={k}>{lang === 'ar' ? CASES[k].n[0] : CASES[k].n[1]}</option>)}
            </select>
          </div>
          {subOn ? (
            <div>
              <label htmlFor="of-sub" className="mb-2 block text-sm font-semibold">{u('sub')}</label>
              <select id="of-sub" className={fieldClass} value={effSub ?? ''} onChange={(e) => setSub(e.target.value)}>
                {def.subs!.map((s) => <option key={s[0]} value={s[0]}>{lang === 'ar' ? s[1] : s[2]}</option>)}
              </select>
            </div>
          ) : null}
          {roles ? (
            <div>
              <span className="mb-2 block text-sm font-semibold">{u('role')}</span>
              <Segmented options={roles} value={effRole} onChange={(v) => { setRole(v); setCol(''); }} lang={lang} />
            </div>
          ) : null}
          {R.f.amt ? (
            <div>
              <label htmlFor="of-amt" className="mb-2 block text-sm font-semibold">{R.f.amt} <span className="font-normal text-[#0E1A2B]/55">{R.f.amtHint}</span></label>
              <input id="of-amt" inputMode="decimal" className={fieldClass} placeholder={L('مثال: 1,000,000', 'e.g. 1,000,000')} value={amt}
                onChange={(e) => setAmt(e.target.value)} onBlur={() => { const v = num(amt); setAmt(v ? v.toLocaleString('en-US') : ''); }} />
            </div>
          ) : null}
          {R.f.col ? (
            <div>
              <label htmlFor="of-col" className="mb-2 block text-sm font-semibold">{R.f.col} <span className="font-normal text-[#0E1A2B]/55">{R.f.colHint}</span></label>
              <input id="of-col" inputMode="decimal" className={fieldClass} value={col}
                onChange={(e) => setCol(e.target.value)} onBlur={() => { const v = num(col); setCol(v ? v.toLocaleString('en-US') : ''); }} />
            </div>
          ) : null}
          {showQty ? (
            <div>
              <label htmlFor="of-qty" className="mb-2 block text-sm font-semibold">{type === 'corp' ? L('عدد الشركات', 'Number of companies') : L('العدد', 'Quantity')}</label>
              <input id="of-qty" type="number" min={1} inputMode="numeric" className={fieldClass} value={qty} onChange={(e) => setQty(parseInt(e.target.value) || 1)} />
            </div>
          ) : null}
          <div>
            <span className="mb-2 block text-sm font-semibold">{u('client')}</span>
            <Segmented options={CLIENT_TYPES} value={cli} onChange={setCli} lang={lang} />
          </div>
          <div>
            <span className="mb-2 block text-sm font-semibold">{u('broker')}</span>
            <Segmented options={BROKER_TYPES} value={brk} onChange={setBrk} lang={lang} />
          </div>
        </form>

        <section className="min-w-0 overflow-x-auto border border-[#0E1A2B]/10 bg-white" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0E1A2B]/10 px-6 py-4">
            <b className="font-[family-name:var(--font-heading)] text-[22px] font-medium">{title}</b>
            {cliTxt || R.tag ? <span className="bg-[#F7F4EE] px-3 py-1 text-[12px] text-[#0E1A2B]/65">{cliTxt || R.tag}</span> : null}
          </div>
          <div className="grid grid-cols-1 border-b border-[#0E1A2B]/10 sm:grid-cols-3">
            {big(u('c1'), R.empty || !LN[0] ? '—' : rng(LN[0].v), R.empty || !LN[0] ? '' : LN[0].w, !!LN[0] && Array.isArray(LN[0].v))}
            {big(u('c2'), R.empty || !LN[1] ? '—' : rng(LN[1].v), R.empty ? '' : LN[1] ? LN[1].w : L('لا يوجد مؤخر', 'No second payment'), !!LN[1] && Array.isArray(LN[1].v))}
            {big(u('c3'), R.empty ? '—' : c3, R.empty ? '' : c3w, false)}
          </div>
          <table className="w-full border-collapse text-[14px]">
            <thead>
              <tr className="text-[12px] text-[#0E1A2B]/55">
                <th className="border-b border-[#0E1A2B]/10 px-6 py-3 text-start font-medium">{u('h1')}</th>
                <th className="border-b border-[#0E1A2B]/10 px-6 py-3 text-start font-medium">{u('h2')}</th>
                <th className="border-b border-[#0E1A2B]/10 px-6 py-3 text-end font-medium">{u('h3')}</th>
              </tr>
            </thead>
            <tbody>
              {R.empty ? (
                <tr><td colSpan={3} className="px-6 py-4">{R.empty}</td></tr>
              ) : (
                <>
                  {LN.map((x, i) => (
                    <tr key={i}>
                      <td className="border-b border-[#0E1A2B]/10 px-6 py-3 align-top">{x.l}</td>
                      <td className="border-b border-[#0E1A2B]/10 px-6 py-3 align-top">{x.w}</td>
                      <td className="whitespace-nowrap border-b border-[#0E1A2B]/10 px-6 py-3 text-end align-top">{rng(x.v)}</td>
                    </tr>
                  ))}
                  {d ? (
                    <tr className="text-[#2E5E6E]">
                      <td className="border-b border-[#0E1A2B]/10 px-6 py-3">{L('خصم نوع العميل ', 'Client-type discount ') + cli + '%'}</td>
                      <td className="border-b border-[#0E1A2B]/10 px-6 py-3">{L('قبل الخصم: ', 'Before discount: ') + rng(list)}</td>
                      <td className="whitespace-nowrap border-b border-[#0E1A2B]/10 px-6 py-3 text-end">−{rng(disc)}</td>
                    </tr>
                  ) : null}
                  {b ? (
                    <tr className="text-[#2E5E6E]">
                      <td className="border-b border-[#0E1A2B]/10 px-6 py-3">{L('منها حصة البروكر (', 'Of which broker share (') + brk + '%)'}</td>
                      <td className="border-b border-[#0E1A2B]/10 px-6 py-3">{L('تُضاف على الأتعاب وتُدفع للسمسار', 'Added on top of the fees, paid to the broker')}</td>
                      <td className="whitespace-nowrap border-b border-[#0E1A2B]/10 px-6 py-3 text-end">{rng(brkAmt)}</td>
                    </tr>
                  ) : null}
                  <tr className="font-bold">
                    <td className="px-6 py-3">{L('إجمالي الأتعاب الثابتة', 'Total fixed fees')}</td>
                    <td className="px-6 py-3">{R.succ ? L('+ نسبة التحصيل', '+ success fee') : ''}</td>
                    <td className="whitespace-nowrap px-6 py-3 text-end text-[#9A7635]">{rng(total)}</td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
          {!R.empty ? (
            <div className="bg-[#F7F4EE] px-6 py-4 text-[13px] text-[#0E1A2B]/70">
              <ul className="list-disc space-y-1 ps-5">{notes.map((n) => <li key={n}>{n}</li>)}</ul>
            </div>
          ) : null}
          <div className="flex flex-wrap items-center gap-3 border-t border-[#0E1A2B]/10 px-6 py-4">
            <button type="button" className="ed-btn ed-btn-gold !min-h-[44px]" onClick={() => void copyQuote()} disabled={!quoteText}>{u('copy')}</button>
            <button type="button" className="ed-btn !min-h-[44px] border-[#0E1A2B]/20 text-[#0E1A2B] hover:border-[#B38D42]" onClick={() => { setAmt(''); setCol(''); setQty(1); }}>{u('reset')}</button>
            {msg ? <span className="text-sm text-[#2E5E6E]">{msg}</span> : null}
          </div>
        </section>
      </div>

      <details className="mt-12 border-t border-[#0E1A2B]/15 pt-4">
        <summary className="flex min-h-[44px] cursor-pointer items-center font-semibold">{u('sched')}</summary>
        <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {SCHEDULE[lang].map(([h, items]) => (
            <div key={h} className="border border-[#0E1A2B]/10 bg-white p-4">
              <h3 className="mb-2 text-[18px] font-semibold">{h}</h3>
              <ul className="list-disc space-y-1 ps-5 text-[#0E1A2B]/75">{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}

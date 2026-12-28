import { isCountFormula, calculateScheduledFee, adgmBands, type Court } from "@/lib/court-fees/schedules";
import { publishedDubaiFee } from "@/lib/court-fees/calculator";
import { parseAmount, DUBAI_FEE_RULES } from "@/lib/court-fees/rules";
import { feeInputKind } from "@/lib/court-fees/procedures";
import type { CalculationInput, FeeResult } from "@/lib/court-fees/types";
import styles from "./Calculator.module.css";

export default function FeeCurve({locale,input,result,schedule}: {
  schedule?: { court: Court; requestIndex: number };
  locale:"en"|"ar"; input:CalculationInput; result:FeeResult|null;
}) {
  const ar = locale === "ar";
  const entry = schedule?.court.requests[schedule.requestIndex]?.stages[input.stage];
  const currency = schedule?.court.currency ?? "AED";
  const kind = isCountFormula(entry?.formula) ? "count" : !schedule ? feeInputKind(input) : typeof entry?.formula === "number" ? "none" : "claim";
  const amount = parseAmount(input.amount);
  const fmt = (n:number) => new Intl.NumberFormat(ar ? "ar-AE" : "en-AE", {notation:"compact", maximumFractionDigits:1}).format(n);
  const caption = ar ? "منحنى الرسوم التقديرية" : "Estimated fee curve";
  if (result?.status !== "calculated" || result.payableNow === null) {
    return <figure className={styles.curve}>
      <figcaption>{caption}</figcaption>
      <small>{result ? (ar ? "يتوفر المنحنى عند حساب تقدير رقمي صالح." : "A fee curve needs a valid numerical estimate.") : (ar ? "احسب الرسوم لعرض المنحنى." : "Calculate fees to display your curve.")}</small>
    </figure>;
  }

  const isExempt = result.payableNow === 0 && (!schedule || entry?.formula === "exemption");
  const isFixed = kind === "none" || result.rule === "commercialExecution";
  if (isExempt || isFixed || amount === null) {
    return <figure className={styles.curve}>
      <figcaption>{isExempt ? (ar ? "إعفاء محتمل من الرسم" : "Potential fee exemption") : (ar ? "تقدير رسم ثابت" : "Fixed fee estimate")}</figcaption>
      <svg viewBox="0 0 320 58" role="img" aria-label={isExempt ? (ar ? "لا رسم قضائي تقديري" : "Estimated zero judicial fee") : (ar ? "رسم ثابت" : "Fixed fee")}>
        <line x1="22" x2="298" y1="30" y2="30" stroke="#695544" strokeDasharray="3 4" />
        <line x1="22" x2="298" y1="30" y2="30" stroke="#d8b66c" strokeWidth="2.5" />
        <circle cx="160" cy="30" r="5" fill="#d8b66c" stroke="white" strokeWidth="1.5" />
        <text x="160" y="17" textAnchor="middle" fill="#f5d99c" fontSize="12">{currency} {fmt(result.payableNow)}</text>
      </svg>
      <small>{isExempt ? (ar ? "يخضع لشروط الإعفاء والمراجعة القانونية." : "Subject to exemption eligibility and legal review.") : (ar ? "لا يتغير الرسم حسب قيمة المطالبة لهذا الاختيار." : "The selected fee is not based on a variable claim amount.")}</small>
    </figure>;
  }

  const count = kind === "count";
  const limit = count ? 1000 : 100000000000;
  const max = count ? Math.min(limit, Math.max(20, Math.ceil(amount * 1.25))) :
    Math.min(limit, Math.max(kind === "paidFee" ? 10000 : 100000, Math.ceil(amount * 1.3)));
  const boundaries = count ? [10,11,20,21] : schedule ? [4999.99,5000,100000,200000,500000,50000000,...adgmBands.map(([v]) => v)].flatMap(v=>[v,v+.01]) : kind === "paidFee" ? [] :
    [...DUBAI_FEE_RULES.civil.tiers.map(t=>t.upper),DUBAI_FEE_RULES.commercial.threshold,DUBAI_FEE_RULES.labour.threshold]
      .filter(n=>Number.isFinite(n)).flatMap(n=>[n,n+.01]);
  const min = count ? 1 : .01;
  const values = Array.from(new Set([min, amount, max, ...Array.from({length:81},(_,i)=>
    Math.max(min, count ? Math.round(max*i/80) : Math.round(max*i/80*100)/100)),
    ...boundaries.filter(n => n >= min && n <= max)])).sort((a,b)=>a-b);
  const points = values.map(v=>({
    v, fee: schedule ? calculateScheduledFee(schedule.court,schedule.requestIndex,input.stage,v.toFixed(2),input.originalClaim).payableNow : publishedDubaiFee({...input,amount: count ? String(v) : v.toFixed(2)}).payableNow,
  }));
  const top = Math.max(1, result.payableNow, ...points.map(p=>p.fee??0));
  const x=(v:number)=>49+v/max*259;
  const y=(v:number)=>124-v/top*103;
  let path="", previous=false;
  for(const p of points) {
    if(p.fee===null || !Number.isFinite(p.fee)) { previous=false; continue; }
    path += (previous ? "L" : "M") + x(p.v) + " " + y(p.fee) + " ";
    previous=true;
  }
  const xLabel = schedule ? (entry?.input?.[locale] ?? (ar ? "القيمة" : "Value")) + (count ? "" : " (" + currency + ")") : kind === "count" ? (ar ? "عدد الطلبات" : "Number of requests") :
    kind === "paidFee" ? (ar ? "الرسم المدفوع سابقاً (درهم)" : "Previously paid fee (AED)") :
    kind === "appeal" ? (ar ? "قيمة الجزء المستأنف (درهم)" : "Appealed value (AED)") :
    kind === "enforcement" ? (ar ? "مبلغ التنفيذ (درهم)" : "Enforcement amount (AED)") :
    (ar ? "قيمة المطالبة (درهم)" : "Claim value (AED)");
  return <figure className={styles.curve}>
    <figcaption>{entry?.balance ? (ar ? "الرصيد بالدرهم" : "Balance (AED)") : entry?.credit ? (ar ? "المتبقي بالدولار" : "Balance (USD)") : schedule ? (ar ? "الرسم والتأمين المعلوم" : "Fee and known deposit") + " (" + currency + ")" : result.deposit === null ? (ar ? "الرسم القضائي دون التأمين (درهم)" : "Judicial fee excluding deposit (AED)") : (ar ? "الرسوم المستحقة تقديرياً (درهم)" : "Estimated payable fee (AED)")}</figcaption>
    <svg viewBox="0 0 320 154" role="img" aria-label={caption} direction="ltr">
      {[0,.5,1].map(f=><g key={f}>
        <line x1="49" x2="308" y1={y(top*f)} y2={y(top*f)} stroke="#695544" strokeDasharray="3 4"/>
        <text x="44" y={y(top*f)+3} textAnchor="end" fill="#e8d5a8" fontSize="10">{fmt(top*f)}</text>
      </g>)}
      <path d={path} fill="none" stroke="#d8b66c" strokeWidth="2.5" strokeLinejoin="round"/>
      <line x1={x(amount)} x2={x(amount)} y1={y(result.payableNow)} y2="124" stroke="#d8b66c" strokeDasharray="3 3"/>
      <text x={Math.min(270,Math.max(80,x(amount)))} y={Math.max(12,y(result.payableNow)-10)} textAnchor="middle" fill="#f5d99c" fontSize="10">{currency} {fmt(result.payableNow)}</text>
      <circle cx={x(amount)} cy={y(result.payableNow)} r="5" fill="#d8b66c" stroke="white" strokeWidth="1.5"/>
      {[0,.5,1].map(f=><text key={f} x={x(max*f)} y="142" textAnchor={f===0?"start":f===1?"end":"middle"} fill="#e8d5a8" fontSize="10">{fmt(count ? Math.round(max*f) : max*f)}</text>)}
    </svg>
    <small>{xLabel} {ar ? "— لا تشمل الرسوم المؤجلة" : "— excludes deferred fees"}</small>
  </figure>;
}

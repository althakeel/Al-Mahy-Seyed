import { calculateDubaiCourtFee } from "@/lib/court-fees/calculator";
import { parseAmount, DUBAI_FEE_RULES } from "@/lib/court-fees/rules";
import type { CalculationInput, FeeResult } from "@/lib/court-fees/types";
import styles from "./Calculator.module.css";
export default function FeeCurve({locale,input,result}:{locale:"en"|"ar";input:CalculationInput;result:FeeResult|null}) {
  const ar=locale==="ar";
  const amount=parseAmount(input.amount);
    if(result?.status!=="calculated" || amount===null || result.payableNow===null) return <figure className={styles.curve}><figcaption>{ar?"منحنى الرسوم":"Court fee progression"}</figcaption><svg viewBox="0 0 320 120" aria-hidden="true">{[20,55,90].map(y=><line key={y} x1="35" x2="308" y1={y} y2={y} stroke="#695544" strokeDasharray="3 4"/>)}<path d="M35 10 V90 H308" fill="none" stroke="#927b60"/></svg><small>{result ? (ar?"لا يتوفر منحنى دون تقدير رقمي صالح.":"Fee curve unavailable without a valid numerical estimate.") : (ar?"أدخل البيانات واحسب الرسوم لعرض المنحنى.":"Calculate your fees to display the curve.")}</small></figure>;
  const max=Math.max(1000000,amount*1.25);
  const boundaries=[...DUBAI_FEE_RULES.civil.tiers.map(t=>t.upper),DUBAI_FEE_RULES.commercial.threshold,DUBAI_FEE_RULES.labour.threshold].filter(n=>Number.isFinite(n)&&n<max);
  const values=Array.from(new Set([0.01,amount,max,...Array.from({length:81},(_,i)=>Math.max(.01,Math.round(max*i/80*100)/100)),...boundaries.flatMap(n=>[n,n+.01])])).sort((a,b)=>a-b);
  const points=values.map(v=>({v,fee:calculateDubaiCourtFee({...input,amount:v.toFixed(2)}).payableNow}));
  const top=Math.max(1,...points.map(p=>p.fee??0));
  const x=(v:number)=>44+v/max*264;
  const y=(v:number)=>124-v/top*100;
  let path="", previous=false;
  for(const p of points){if(p.fee===null){previous=false;continue;}path+=`${previous?"L":"M"}${x(p.v)} ${y(p.fee)} `;previous=true;}
  const fmt=(n:number)=>new Intl.NumberFormat(ar?"ar-AE":"en-AE",{notation:"compact",maximumFractionDigits:1}).format(n);
  return <figure className={styles.curve}><figcaption>{ar?"تغير الرسوم المستحقة (درهم)":"Payable fee progression (AED)"}</figcaption><svg viewBox="0 0 320 154" role="img" aria-label={ar?"منحنى الرسوم التقديرية":"Estimated payable fee by claim value"}>
    {[0,.5,1].map(f=><g key={f}><line x1="44" x2="308" y1={y(top*f)} y2={y(top*f)} stroke="#695544" strokeDasharray="3 4"/><text x="39" y={y(top*f)+3} textAnchor="end" fill="#e8d5a8" fontSize="10">{fmt(top*f)}</text></g>)}
    <path d={path} fill="none" stroke="#d8b66c" strokeWidth="2.5"/><line x1={x(amount)} x2={x(amount)} y1={y(result.payableNow)} y2="124" stroke="#d8b66c" strokeDasharray="3 3"/><text x={Math.min(275,Math.max(75,x(amount)))} y={Math.max(12,y(result.payableNow)-10)} textAnchor="middle" fill="#f5d99c" fontSize="10">AED {fmt(result.payableNow)}</text><circle cx={x(amount)} cy={y(result.payableNow)} r="5" fill="#d8b66c" stroke="white" strokeWidth="1.5"/>
    {[0,.5,1].map(f=><text key={f} x={x(max*f)} y="142" textAnchor={f===0?"start":f===1?"end":"middle"} fill="#e8d5a8" fontSize="10">{fmt(max*f)}</text>)}
  </svg><small>{ar?"قيمة المطالبة (درهم) — لا تشمل الرسوم المؤجلة":"Claim value (AED) — excludes deferred fees"}</small></figure>;
}
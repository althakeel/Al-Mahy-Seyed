"use client";

import { useState } from "react";
import Link from "next/link";

import { calculateDubaiCourtFee } from "@/lib/court-fees/calculator";
import { parseAmount, normalizeAmount } from "@/lib/court-fees/rules";
import { availableProcedures, feeInputKind, needsOriginalClaim } from "@/lib/court-fees/procedures";

import type {
  CaseType,
  FamilyKind,
  ApplicationKind,
  CalculationInput,
  JudicialStage,
  FeeResult,
} from "@/lib/court-fees/types";

import { calculatorTranslations } from "./translations";
import CalculatorInformation from "./CalculatorInformation";
import styles from "./Calculator.module.css";
import FeeCurve from "./FeeCurve";

type Locale = "en" | "ar";

export default function CourtFeeCalculator({
  locale, compact = false,
}: {
  locale: Locale; compact?: boolean;
}) {
  const t = calculatorTranslations[locale];
  const ar = locale === "ar";

  const friendlyStages: Record<string, string> = ar
    ? {
        first: "رفع دعوى جديدة",
        execution: "تنفيذ حكم أو سند تنفيذي",
        appeal: "استئناف حكم",
        cassation: "الطعن بالتمييز",
        review: "التماس إعادة النظر",
        settlement: "تقدير التسوية السابق (للمراجعة)",
      }
    : {
        first: "File a new case",
        execution: "Enforce a judgment or instrument",
        appeal: "Appeal a judgment",
        cassation: "Challenge a judgment in cassation",
        review: "Request reconsideration",
        settlement: "Legacy settlement estimate (review)",
      };

  const friendlyCases: Record<string, string> = ar
    ? {
        civil: "نزاع مدني أو عقاري",
        commercial: "نزاع تجاري أو أعمال",
        labour: "نزاع عمالي",
        family: "نزاع أسري",
        unspecified: "دعوى غير محددة القيمة",
        other: "نوع آخر من الدعاوى",
      }
    : {
        civil: "Civil or real estate dispute",
        commercial: "Business or commercial dispute",
        labour: "Employment dispute",
        family: "Family dispute",
        unspecified: "Claim without a specified value",
        other: "Other type of case",
      };


  const [caseType, setCaseType] = useState<CaseType>("civil");
  const [stage, setStage] = useState<JudicialStage>("first");

  const [familyKind, setFamilyKind] = useState<FamilyKind | "">("");
  const [application, setApplication] = useState<ApplicationKind | "">("");
  const [amount, setAmount] = useState("");
  const [originalClaim, setOriginalClaim] = useState("");
  const [judgmentAmount, setJudgmentAmount] = useState("");

  const [claimant, setClaimant] =
    useState<"employee" | "employer">("employee");

  const [confirmed, setConfirmed] = useState(false);
  const [result, setResult] = useState<FeeResult | null>(null);

  const isCommercial = caseType === "commercial";
  const isLabour = caseType === "labour";

  const input: CalculationInput = {
    caseType, stage, amount, originalClaim, judgmentAmount, claimant,
    familyKind: familyKind || undefined, application: application || undefined,
    ordinaryProceeding: confirmed,
  };
  const availableStages = availableProcedures(input);
  const kind = feeInputKind(input);
  const showAmount = kind !== "none";
  const showOriginal = needsOriginalClaim(input);
  const amountValue = parseAmount(amount);
  const originalValue = parseAmount(originalClaim);
  const mismatch = showOriginal && (stage === "execution" || stage === "appeal") &&
    amountValue !== null && originalValue !== null && amountValue > originalValue;

  const familyTypes: Record<FamilyKind, string> = ar ? {
    standard: "طلب أحوال شخصية عادي (غير النفقة)",
    paternity: "إثبات أو نفي النسب",
    maintenance: "النفقة",
  } : {
    standard: "Ordinary personal status (non-alimony)",
    paternity: "Confirmation or denial of paternity",
    maintenance: "Alimony or maintenance",
  };
  const applications: Record<ApplicationKind, string> = ar ? {
    paymentOrder: "أمر أداء (مدني عادي)",
    petition: "أمر على عريضة (مدني)",
    travelBan: "طلب منع من السفر (مدني مستقل)",
    attachment: "حجز تحفظي عادي",
    bankruptcy: "إشهار إفلاس أو صلح واقٍ",
    executionObjection: "استشكال في التنفيذ (غير الأحوال الشخصية)",
  } : {
    paymentOrder: "Ordinary civil payment order",
    petition: "Civil order on petition",
    travelBan: "Standalone civil travel ban",
    attachment: "Ordinary precautionary attachment",
    bankruptcy: "Bankruptcy / protective composition",
    executionObjection: "Ordinary non-family execution objection",
  };
  const mainStages: JudicialStage[] = caseType === "other" ? availableStages :
    caseType === "family" && !familyKind ? [] : ["first", "appeal", "cassation", "execution"];
  const extraStages = availableStages.filter(value => !mainStages.includes(value));
  const currentStageLabel = (value: JudicialStage) => {
    if (value === "grievance") return ar ? "تظلم" : "Grievance";
    if (caseType === "other" && value === "first") return ar ? "تقديم الطلب" : "File application";
    const short: Partial<Record<JudicialStage, string>> = ar
      ? {first:"رفع دعوى", appeal:"استئناف", cassation:"تمييز", execution:"تنفيذ"}
      : {first:"File a case", appeal:"Appeal", cassation:"Cassation", execution:"Execution"};
    return short[value] || t.stages[value];
  };
  const labels: Record<string, [string, string]> = {
    claim: [ar ? "ما قيمة المطالبة؟" : "How much are you claiming?",
      ar ? "المبلغ المالي المطلوب الحكم به." : "Enter the amount you are claiming from the other party."],
    appeal: [ar ? "ما قيمة الجزء المستأنف؟" : "Amount being appealed",
      ar ? "أدخل قيمة الجزء من الحكم المطعون فيه." : "Enter the value of the part of the judgment you are challenging."],
    enforcement: [ar ? "ما قيمة المبلغ المطلوب تنفيذه؟" : "How much are you seeking to enforce?",
      ar ? "المبلغ المستحق بموجب الحكم أو السند التنفيذي." : "Enter the amount due under the judgment or enforceable instrument."],
    paidFee: [ar ? "ما الرسم المدفوع سابقاً؟" : "Fee previously paid",
      ar ? "الرسم القضائي المدفوع للمحكمة مصدرة الحكم وليس قيمة المطالبة." : "Enter the judicial fee paid to the issuing court, not the claim value."],
    count: [ar ? "كم عدد الطلبات؟" : "Number of requests",
      ar ? "عدد الطلبات المستقلة الخاضعة للرسم، وليس قيمة مالية." : "Enter the number of distinct chargeable requests, not a monetary value."],
  };
  const presets = kind === "count" ? [1, 2, 5, 10] : kind === "paidFee" ? [500, 1000, 5000, 20000] : [50000, 100000, 500000, 1000000];
  // Keep raw input while editing; format valid values only when leaving the field.
  const formatInput = (raw: string) => {
    if (parseAmount(raw) === null) return raw;
    const [whole, fraction] = normalizeAmount(raw).replace(/,/g, "").split(".");
    return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (fraction !== undefined ? "." + fraction : "");
  };

  const money = (value: number | null | undefined) =>
    value === null || value === undefined
      ? "\u2014"
      : new Intl.NumberFormat(ar ? "ar-AE" : "en-AE", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(value);

  function clearResult() {
    setResult(null);
  }

  function clearFields() {
    setAmount("");
    setOriginalClaim("");
    setJudgmentAmount("");
    setConfirmed(false);
    clearResult();
  }

  function calculate() {
    setResult(calculateDubaiCourtFee(input));
  }

  function reset() {
    setCaseType("civil");
    setFamilyKind("");
    setApplication("");
    setStage("first");
    setAmount("");
    setOriginalClaim("");
    setJudgmentAmount("");
    setClaimant("employee");
    setConfirmed(false);
    setResult(null);
  }

  const ruleText = result?.rule
    ? result.rule === "provisional" ? (ar ? "تقدير أولي يخضع للمراجعة القانونية" : "Provisional estimate — subject to legal review") : t.rules[result.rule as keyof typeof t.rules]
    : "";

  const customErrors: Record<string, string> = {
    selectSubtype: ar ? "يرجى تحديد نوع الطلب." : "Please choose the specific case or application type.",
    invalidCount: ar ? "يرجى إدخال عدد صحيح من 1 إلى 1000." : "Enter a whole number of requests from 1 to 1,000.",
    labourExecutionReview: ar ? "تتطلب رسوم التنفيذ العمالي التحقق من التعميم رقم 2 لسنة 2025 والإعفاءات." : "Labour enforcement requires review of Circular 2/2025 and applicable exemptions.",
    familyMaintenanceReview: ar ? "تتطلب رسوم النفقة لهذه المرحلة مراجعة قانونية." : "Maintenance fees for this stage require legal assessment.",
  };
  const errorText = result?.reason
    ? customErrors[result.reason] || t.errors[result.reason as keyof typeof t.errors] || (ar ? "يتطلب مراجعة قانونية." : "Requires legal review.")
    : "";

  return (
    <main className={`${styles.page} ${compact ? styles.compact : ""}`} dir={ar ? "rtl" : "ltr"}>

      {!compact && <div className={styles.hero}>
        <div className={styles.heroInner}>

          <nav
            className={styles.breadcrumb}
            aria-label={ar ? "مسار الصفحة" : "Breadcrumb"}
          >
            <Link href={`/${locale}`}>{t.home}</Link>
            <span aria-hidden="true"> / </span>
            <span>{t.title}</span>
          </nav>

          <header className={styles.heading}>
            <div className={styles.eyebrow}>
              <span aria-hidden="true" />
              {ar ? "الأدوات القانونية" : "ALMAHY LEGAL TOOLS"}
            </div>

            <h1>
              {ar
                ? "حاسبة الرسوم القضائية لمحاكم دبي"
                : "Dubai Court Fee Calculator"}
            </h1>

            <p>
              {ar
                ? "احسب الرسوم القضائية التقديرية وفقاً لنوع الدعوى وقيمتها والمرحلة القضائية."
                : "Estimate your Dubai court fees in three simple steps."}
            </p>
          </header>

          <div className={styles.portalTrust}>
            <span>
              {ar ? "محاكم دبي" : "Dubai Courts"}
            </span>
            <span>
              {ar ? "مراجع تشريعية" : "Legislative references"}
            </span>
            <span>
              {ar ? "مجانية الاستخدام" : "Free to use"}
            </span>
          </div>

        </div>
      </div>}

      <div className={styles.container}>

        <div className={styles.layout}>

          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault();
              if (!confirmed || !availableStages.includes(stage)) return;
              calculate();

              if (window.matchMedia("(max-width: 767px)").matches) {
                requestAnimationFrame(() => {
                  document
                    .getElementById("court-fee-result")
                    ?.scrollIntoView({
                      behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                      ).matches ? "auto" : "smooth",
                      block: "start",
                    });
                });
              }
            }}
          >

            <div className={styles.formHeading}>
              <h2>
                {ar
                  ? "احسب الرسوم القضائية"
                  : "Calculate Court Fees"}
              </h2>

              <p className={styles.fieldHelp}>
                {ar
                  ? "أدخل تفاصيل الدعوى للحصول على تقدير الرسوم."
                  : "Answer a few simple questions to get your estimate."}
              </p>
            </div>

            <div className={styles.field}>
              <label htmlFor="court-case-type" className={styles.questionLabel}>
    <span className={styles.stepNumber}>1</span>
    {ar ? "ما نوع الدعوى؟" : "What is your case about?"}
  </label>

              <select
                id="court-case-type"
                value={caseType}
                onChange={(event) => {
                  setCaseType(event.target.value as CaseType);
                  setStage("first");
                  setFamilyKind("");
                  setApplication("");
                  clearFields();
                }}
              >
                {Object.entries(t.cases).map(([value, label]) => (
                  <option key={value} value={value}>
    {friendlyCases[value] || label}
  </option>
                ))}
              </select>
            </div>

            {isLabour && (
              <div className={styles.field}>
                <label htmlFor="court-claimant">
                  {t.claimant}
                </label>

                <select
                  id="court-claimant"
                  value={claimant}
                  onChange={(event) => {
                    setClaimant(
                      event.target.value as "employee" | "employer"
                    );
                    setStage("first");
                    clearFields();
                  }}
                >
                  <option value="employee">{t.employee}</option>
                  <option value="employer">{t.employer}</option>
                </select>
              </div>
            )}

            {caseType === "family" && (
              <div className={styles.field}>
                <label htmlFor="court-family-kind">{ar ? "نوع طلب الأحوال الشخصية" : "Personal status case type"}</label>
                <select id="court-family-kind" value={familyKind} onChange={event => {
                  const value = event.target.value as FamilyKind | "";
                  setFamilyKind(value);
                  setStage(value === "maintenance" ? "appeal" : "first");
                  clearFields();
                }}>
                  <option value="">{t.select}</option>
                  {Object.entries(familyTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </div>
            )}
            {caseType === "other" && (
              <div className={styles.field}>
                <label htmlFor="court-application-kind">{ar ? "نوع الطلب القضائي" : "Application type"}</label>
                <select id="court-application-kind" value={application} onChange={event => {
                  setApplication(event.target.value as ApplicationKind | "");
                  setStage("first");
                  clearFields();
                }}>
                  <option value="">{t.select}</option>
                  {Object.entries(applications).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
                {application === "attachment" && <p className={styles.fieldHelp}>{ar ? "لا يشمل حجز السفن والطائرات." : "Excludes attachment of ships or aircraft."}</p>}
              </div>
            )}

            {mainStages.length > 0 && <fieldset className={styles.stageFieldset}>
              <legend className={styles.questionLabel}>
                <span className={styles.stepNumber}>2</span>
                {ar ? "ما الإجراء القضائي المطلوب؟" : "What would you like to do?"}
              </legend>
              <div className={styles.stageOptions}>
                {mainStages.map(value => (
                  <label key={value} className={styles.stageOption} data-active={stage === value}>
                    <input type="radio" name="judicial-stage" value={value} checked={stage === value} onChange={() => {
                      setStage(value);
                      clearFields();
                    }} />
                    <span className={styles.stageTitle}>{compact ? currentStageLabel(value) : (caseType === "other" ? currentStageLabel(value) : friendlyStages[value])}</span>
                    <small>{availableStages.includes(value) ? (ar ? "تقدير متاح" : "Estimate available") : (ar ? "مراجعة قانونية" : "Legal review")}</small>
                  </label>
                ))}
              </div>
              {extraStages.length > 0 && <details className={styles.otherProcedures} open={extraStages.includes(stage) || undefined}>
                <summary>{ar ? "إجراءات قضائية أخرى" : "Other judicial procedures"}</summary>
                <div className={styles.stageOptions}>
                  {extraStages.map(value => (
                    <label key={value} className={styles.stageOption} data-active={stage === value}>
                      <input type="radio" name="judicial-stage" value={value} checked={stage === value} onChange={() => {
                        setStage(value);
                        clearFields();
                      }} />
                      <span className={styles.stageTitle}>{friendlyStages[value] || currentStageLabel(value)}</span>
                      <small>{ar ? "تقدير أولي" : "Provisional estimate"}</small>
                    </label>
                  ))}
                </div>
              </details>}
            </fieldset>}

            {stage === "settlement" && <p className={styles.reviewNotice}>{ar ? "هذه الصيغة السابقة للتجربة فقط. يجب مراجعة رسوم التسجيل بموجب قانون دبي رقم 9 لسنة 2025 قبل النشر." : "Legacy formula retained for internal approval only. Registration fees under Dubai Law 9/2025 must be checked before public release."}</p>}
            {showAmount && (
              <div className={styles.field}>
                <label htmlFor="court-amount" className={styles.questionLabel}>
                  <span className={styles.stepNumber}>3</span>
                  {labels[kind][0]}
                </label>
                <div className={styles.amountInput}>
                  <input id="court-amount" inputMode={kind === "count" ? "numeric" : "decimal"} autoComplete="off"
                    aria-describedby="court-amount-help" value={amount}
                    placeholder={kind === "count" ? (ar ? "عدد الطلبات" : "Number of requests") : t.placeholder}
                    onChange={event => { setAmount(event.target.value); clearResult(); }}
                    onBlur={() => { if (kind !== "count") setAmount(formatInput(amount)); }} />
                  {kind !== "count" && <span>AED</span>}
                </div>
                <p id="court-amount-help" className={styles.fieldHelp}>{labels[kind][1]}</p>

                <div className={styles.amountPresets}>
                  {presets.map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={parseAmount(amount) === value}
                      onClick={() => {
                        setAmount(String(value));
                        clearResult();
                      }}
                    >
                      {new Intl.NumberFormat("en-AE").format(value)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {showOriginal && (
              <div className={styles.field}>
                <label htmlFor="court-original">
                  {isLabour ? (ar ? "قيمة مطالبة العامل الأصلية" : "Original worker claim value") : t.originalClaim}
                </label>

                <div className={styles.amountInput}>
                  <input
                    id="court-original"
                    inputMode="decimal"
                    value={originalClaim}
                    onBlur={() => setOriginalClaim(formatInput(originalClaim))}
                    placeholder={t.placeholder}
                    onChange={(event) => {
                      setOriginalClaim(event.target.value);
                      clearResult();
                    }}
                  />
                  <span>AED</span>
                </div>

                <p className={styles.fieldHelp}>
                  {ar
                    ? "قيمة المطالبة في الدعوى الأصلية قبل صدور الحكم."
                    : "The monetary value of the original lawsuit, before the judgment was issued."}
                </p>
                {isLabour && <p className={styles.fieldHelp}>{ar ? "تستخدم لتقييم أهلية الإعفاء، وليس لحساب الجزء المستأنف." : "Used to assess exemption eligibility, not the value of the appealed part."}</p>}
                {mismatch && <p className={styles.reviewNotice}>{ar ? "المبلغ المدخل يتجاوز قيمة الدعوى الأصلية. يرجى التحقق من المبالغ." : "The amount entered exceeds the original claim. Please verify both amounts."}</p>}
              </div>
            )}

            {isCommercial && stage === "first" && (
              <details className={styles.optional}>
                <summary>{t.judgmentAmount}</summary>

                <div className={styles.amountInput}>
                  <input
                    aria-label={t.judgmentAmount}
                    inputMode="decimal"
                    value={judgmentAmount}
                    onBlur={() => setJudgmentAmount(formatInput(judgmentAmount))}
                    placeholder={t.placeholder}
                    onChange={(event) => {
                      setJudgmentAmount(event.target.value);
                      clearResult();
                    }}
                  />
                  <span>AED</span>
                </div>
              </details>
            )}

            {availableStages.includes(stage) && (
              <label className={styles.confirmation}>
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(event) => {
                    setConfirmed(event.target.checked);
                    clearResult();
                  }}
                />
                <span>{ar ? "البيانات صحيحة ولا توجد ظروف أو إعفاءات أخرى غير محددة أعلاه." : "These details are correct; no additional claims or special exemptions beyond those selected above."}</span>
              </label>
            )}

            {!availableStages.includes(stage) && (
              <div className={styles.reviewNotice}>
                {isLabour && stage === "execution" ? customErrors.labourExecutionReview : caseType === "family" && !familyKind || caseType === "other" && !application ? customErrors.selectSubtype : ar
                  ? "قد تتطلب هذه الإجراءات مراجعة قانونية لتحديد الرسوم."
                  : "An automatic estimate is not available for this selection. Choose a supported procedure or request a legal assessment."}
              </div>
            )}

            <button
              type="submit"
              disabled={!availableStages.includes(stage) || !confirmed}
              className={styles.calculateButton}
            >
              {ar ? "احسب الرسوم القضائية" : "Calculate Court Fees"}
            </button>

            <button
              type="button"
              className={styles.resetButton}
              onClick={reset}
            >
              {t.reset}
            </button>

          </form>

          <section
            id="court-fee-result" className={styles.result}
            aria-live="polite"
            aria-atomic="true"
          >

            <div className={styles.resultHeader}>

              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
                className={styles.scaleIcon}
              >
                <path d="M12 3v18M5 21h14M3 7h18" />
                <path d="M6 7 2 15h8L6 7ZM18 7l-4 8h8l-4-8Z" />
              </svg>

              <p className={styles.resultLabel}>{result?.status === "calculated" && result.deposit === null ? (ar ? "الرسم القضائي التقديري (دون التأمين)" : "Estimated judicial fee (excludes deposit)") : t.payable}</p>

              <div className={styles.total}>
                <span>AED</span>{" "}
                {money(result?.payableNow)}
              </div>

              <p className={styles.message}>
                {result?.status === "calculated"
                  ? result.rule === "provisional"
                    ? (ar ? "تقدير أولي — يخضع للمراجعة القانونية." : "Provisional estimate — subject to legal review.")
                    : (ar ? "الرسوم التقديرية للإجراء المحدد." : "Estimated fees for your selected proceeding.")
                  : errorText || t.initial}
              </p>
              {compact && <FeeCurve locale={locale} input={input} result={result} />}

            </div>

            <div className={styles.resultBody}>

              <h2>{ar ? "تفاصيل الرسوم" : "Fee Breakdown"}</h2>

              <div className={styles.breakdown}>

                <div className={styles.feeRow}>
                  <span>{t.courtFee}</span>
                  <strong>{money(result?.courtFee)}</strong>
                </div>

                <div className={styles.feeRow}>
                  <span>{t.deposit}</span>
                  <strong>{result?.status === "calculated" && result.deposit === null ? (ar ? "يتطلب مراجعة" : "To be confirmed") : money(result?.deposit)}</strong>
                </div>

              </div>

              

              {result?.deferredFee != null && (
                <div className={styles.deferredBox}>
                  <span>{t.deferred}</span>
                  <strong>AED {money(result.deferredFee)}</strong>
                  <small>{t.deferredNote}</small>
                </div>
              )}

              {result?.rule === "commercialSpecial" &&
                result.deferredFee === null && (
                  <p className={styles.fieldHelp}>
                    {t.commercialNote}
                  </p>
                )}

              <div className={styles.resultNotice}>
    {ar
      ? "قد تطبق رسوم إضافية. لا تشمل التقديرات أتعاب المحاماة والخبرة."
      : "Additional fees may apply. Lawyer and expert fees are not included."}
  </div>

  <details className={styles.legalDetails}>
                <summary>
                  {ar
                    ? "طريقة الحساب والسند القانوني"
                    : "How was this calculated?"}
                </summary>

                {ruleText && <p>{ruleText}</p>}

                {result?.reference && <p>{result.reference}</p>}

                {!result && <p>{t.initial}</p>}

                <a
                  href="https://dlp.dubai.gov.ae/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ar
                    ? "بوابة دبي التشريعية"
                    : "Dubai Legislation Portal"}
                </a>
              </details>

              <Link
                href={`/${locale}/contact`}
                className={styles.portalContact}
              >
                {ar
                  ? "تواصل مع مستشار قانوني"
                  : "Need help? Speak to our legal team"}
                <span aria-hidden="true">{ar ? "←" : "→"}</span>
              </Link>

            </div>
          </section>
        </div>

        <div className={styles.notice}>
    <p className={styles.disclaimer}>
      {t.disclaimer} {t.preview}
    </p>
  </div>

        {!compact && <CalculatorInformation locale={locale} />}

      </div>
    </main>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";

import { calculateDubaiCourtFee } from "@/lib/court-fees/calculator";

import type {
  CaseType,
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
        settlement: "تسوية نزاع ودياً",
      }
    : {
        first: "File a new case",
        execution: "Enforce a judgment or instrument",
        appeal: "Appeal a judgment",
        cassation: "Challenge a judgment in cassation",
        review: "Request reconsideration",
        settlement: "Settle a dispute amicably",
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

  const [amount, setAmount] = useState("");
  const [originalClaim, setOriginalClaim] = useState("");
  const [judgmentAmount, setJudgmentAmount] = useState("");

  const [claimant, setClaimant] =
    useState<"employee" | "employer">("employee");

  const [confirmed, setConfirmed] = useState(false);
  const [result, setResult] = useState<FeeResult | null>(null);

  const isCommercial = caseType === "commercial";
  const isLabour = caseType === "labour";

  const isMonetary =
    caseType === "civil" ||
    caseType === "commercial" ||
    caseType === "labour";

  const showAmount =
    isMonetary &&
    (stage === "first" || stage === "execution");

  const availableStages: JudicialStage[] = [
    "first",
    "execution",
  ];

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

  function calculate() {
    setResult(
      calculateDubaiCourtFee({
        caseType,
        stage,
        amount,
        originalClaim,
        judgmentAmount,
        claimant,
        ordinaryProceeding: confirmed,
      })
    );
  }

  function reset() {
    setCaseType("civil");
    setStage("first");
    setAmount("");
    setOriginalClaim("");
    setJudgmentAmount("");
    setClaimant("employee");
    setConfirmed(false);
    setResult(null);
  }

  const ruleText = result?.rule
    ? t.rules[result.rule as keyof typeof t.rules]
    : "";

  const errorText = result?.reason
    ? t.errors[result.reason as keyof typeof t.errors]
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
                  setAmount("");
                  setOriginalClaim("");
                  setJudgmentAmount("");
                  setConfirmed(false);
                  clearResult();
                }}
              >
                {Object.entries(t.cases).map(([value, label]) => (
                  <option key={value} value={value}>
    {friendlyCases[value] || label}
  </option>
                ))}
              </select>
            </div>

            <fieldset className={styles.stageFieldset}>
              <legend className={styles.questionLabel}>
    <span className={styles.stepNumber}>2</span>
    {ar ? "ما الإجراء القضائي المطلوب؟" : "What would you like to do?"}
  </legend>

              
  <div className={styles.stageOptions}>
    {(compact ? (["first", "appeal", "cassation", "execution"] as JudicialStage[]) : availableStages).map((value) => (
      <label
        key={value}
        className={styles.stageOption}
        data-active={stage === value}
      >
        <input
          type="radio"
          name="judicial-stage"
          value={value}
          checked={stage === value}
          onChange={() => {
            setStage(value);
            setAmount("");
            setOriginalClaim("");
            setJudgmentAmount("");
            setConfirmed(false);
            clearResult();
          }}
        />

        <span className={styles.stageTitle}>
          {compact ? (ar ? ({first:"رفع دعوى", appeal:"استئناف", cassation:"تمييز", execution:"تنفيذ"} as Record<string,string>)[value] : ({first:"File a case", appeal:"Appeal", cassation:"Cassation", execution:"Execution"} as Record<string,string>)[value]) : friendlyStages[value]}
        </span>

        <small>{availableStages.includes(value) ? t.stages[value] : (ar ? "يتطلب مراجعة" : "Legal review required")}</small>
      </label>
    ))}
  </div>

  <details
    className={styles.otherProcedures}
    open={!availableStages.includes(stage) || undefined}
  >
    <summary>
      {ar ? "إجراءات قضائية أخرى" : "Other judicial procedures"}
    </summary>

    <p className={styles.fieldHelp}>
      {ar
        ? "تتطلب هذه الإجراءات تقييماً قانونياً مستقلاً للرسوم."
        : "These procedures require an individual legal fee assessment."}
    </p>

    <div className={styles.stageOptions}>
      {Object.entries(t.stages)
        .filter(([value]) =>
          !(compact ? ["first", "appeal", "cassation", "execution"] : availableStages).includes(value as JudicialStage)
        )
        .map(([value, label]) => (
          <label
            key={value}
            className={styles.stageOption}
            data-active={stage === value}
          >
            <input
              type="radio"
              name="judicial-stage"
              value={value}
              checked={stage === value}
              onChange={() => {
                setStage(value as JudicialStage);
                setAmount("");
                setOriginalClaim("");
                setJudgmentAmount("");
                setConfirmed(false);
                clearResult();
              }}
            />

            <span className={styles.stageTitle}>
              {friendlyStages[value] || label}
            </span>

            <small>
              {ar
                ? "قيمة المطالبة المالية"
                : "Requires legal assessment"}
            </small>
          </label>
        ))}
    </div>
  </details>
</fieldset>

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
                    setConfirmed(false);
                    clearResult();
                  }}
                >
                  <option value="employee">{t.employee}</option>
                  <option value="employer">{t.employer}</option>
                </select>
              </div>
            )}

            {showAmount && (
              <div className={styles.field}>
                <label htmlFor="court-amount" className={styles.questionLabel}>
    <span className={styles.stepNumber}>3</span>
    {stage === "execution"
      ? ar
        ? "ما قيمة المطالبة المالية؟"
        : "How much are you seeking to enforce?"
      : ar
        ? "أدخل المبلغ الذي تطالب به."
        : "How much are you claiming?"}
  </label>

                <div className={styles.amountInput}>
                  <input
                    id="court-amount"
                    inputMode="decimal"
                    autoComplete="off"
                    aria-describedby="court-amount-help"
                    value={amount.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                    placeholder={t.placeholder}
                    onChange={(event) => {
                      setAmount(event.target.value.replace(/,/g, ""));
                      clearResult();
                    }}
                  />
                  <span>AED</span>
                </div>

                <p
                  id="court-amount-help"
                  className={styles.fieldHelp}
                >
                  {stage === "execution"
                    ? ar
                      ? "أدخل المبلغ المطلوب تنفيذه."
                      : "Enter the amount you are seeking to enforce."
                    : ar
                      ? "أدخل المبلغ المالي الذي تطلب الحكم به أمام المحكمة."
                      : "Enter the amount you are claiming from the other party."}
                </p>

                <div className={styles.amountPresets}>
                  {[50000, 100000, 500000, 1000000].map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={Number(amount.replace(/,/g, "")) === value}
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

            {isCommercial && stage === "execution" && (
              <div className={styles.field}>
                <label htmlFor="court-original">
                  {t.originalClaim}
                </label>

                <div className={styles.amountInput}>
                  <input
                    id="court-original"
                    inputMode="decimal"
                    value={originalClaim}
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
                    : "The value of the original lawsuit before the judgment was issued."}
                </p>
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

            {showAmount && (
              <label className={styles.confirmation}>
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(event) => {
                    setConfirmed(event.target.checked);
                    clearResult();
                  }}
                />
                <span>{t.confirmation}</span>
              </label>
            )}

            {(!availableStages.includes(stage) || !isMonetary) && (
              <div className={styles.reviewNotice}>
                {ar
                  ? "قد تتطلب هذه الإجراءات مراجعة قانونية لتحديد الرسوم."
                  : "An automatic estimate is not available for this procedure. Please contact our legal team for an assessment."}
              </div>
            )}

            <button
              type="submit"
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

              <p className={styles.resultLabel}>{t.payable}</p>

              <div className={styles.total}>
                <span>AED</span>{" "}
                {money(result?.payableNow)}
              </div>

              <p className={styles.message}>
                {result?.status === "calculated"
                  ? ar
                    ? "الرسوم التقديرية للإجراء المحدد."
                    : "Estimated fees for your selected proceeding."
                  : errorText || t.initial}
              </p>
              {compact && <FeeCurve locale={locale} input={{caseType, stage, amount, originalClaim, judgmentAmount, claimant, ordinaryProceeding: confirmed}} result={result} />}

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
                  <strong>{money(result?.deposit)}</strong>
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
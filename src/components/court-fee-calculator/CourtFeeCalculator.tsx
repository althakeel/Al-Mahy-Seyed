"use client";

import { useState } from "react";
import Link from "next/link";

import { popupCourts as courts } from "@/lib/court-fees/reference";
import { localSources } from "@/lib/court-fees/local-schedules";
import { isCountFormula, emirates, calculateScheduledFee, conciliationUrl, dubaiLaw, dubaiAmendment, federalUrl, labourUrl, scheduleExplanation, type Emirate } from "@/lib/court-fees/schedules";
import { publishedDubaiFee } from "@/lib/court-fees/calculator";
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
        settlement: "تسجيل نزاع للصلح",
      }
    : {
        first: "File a new case",
        execution: "Enforce a judgment or instrument",
        appeal: "Appeal a judgment",
        cassation: "Challenge a judgment in cassation",
        review: "Request reconsideration",
        settlement: "Register for conciliation",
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


  const [emirate, setEmirate] = useState<Emirate>("dubai");
  const [courtId, setCourtId] = useState("civil");
  const [requestIndex, setRequestIndex] = useState(0);
  const court = courts[emirate].find(item => item.id === courtId)!;
  const scheduled = court.id !== "dubai";
  const request = court.requests[requestIndex];
  const entry = request?.stages[stage];
  const currency = court.currency;
  const isCommercial = (entry?.dubaiInput?.caseType ?? caseType) === "commercial";
  const isLabour = caseType === "labour";

  const input: CalculationInput = {
    caseType, stage, amount, originalClaim, judgmentAmount, claimant,
    familyKind: familyKind || undefined, application: application || undefined,
    ordinaryProceeding: confirmed,
  };
  const availableStages = scheduled ? Object.keys(request.stages) as JudicialStage[] : availableProcedures(input);
  const requiresConfirmation = entry?.formula === "confirmation" || (!availableStages.includes(stage) &&
    (caseType === "labour" || familyKind === "maintenance"));
  const kind = requiresConfirmation ? "none" : isCountFormula(entry?.formula) ? "count" : entry?.dubaiInput ? feeInputKind(entry.dubaiInput) : !scheduled ? feeInputKind(input) : !entry || typeof entry.formula === "number" ? "none" :
    stage === "execution" ? "enforcement" : stage === "appeal" && court.url === federalUrl && entry.item === "124" ? "appeal" : "claim";
  const showAmount = kind !== "none";
  const showOriginal = entry?.workerAppeal || (entry?.dubaiInput ? needsOriginalClaim(entry.dubaiInput) : !scheduled && needsOriginalClaim(input));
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
  const mainStages: JudicialStage[] = scheduled ? availableStages : caseType === "other" ? availableStages :
    caseType === "family" && !familyKind ? [] : ["first", "appeal", "cassation", "execution"];
  const extraStages = availableStages.filter(value => !mainStages.includes(value));
  const currentStageLabel = (value: JudicialStage) => {
    const custom = request?.stages[value]?.label;
    if (custom) return custom[locale];
    if (scheduled && value === "first") return ar ? "تسجيل" : "File";
    if (scheduled && value === "settlement" && court.id !== "guidance") return ar ? "تسوية ودية" : "Settlement";
    if (scheduled && value === "settlement" && court.id === "guidance") return ar ? "توجيه أسري" : "Family guidance";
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
  if (kind === "paidFee" && stage === "appeal") labels.paidFee = [
    ar ? "الرسم الابتدائي المحصل" : "First-instance fee collected",
    ar ? "للاستئناف الكامل فقط. يستلزم الاستئناف الجزئي تأكيد الرسم." : "Full judgment only. A partial appeal requires fee confirmation."
  ];
  if (entry?.input) labels[kind] = [entry.input[locale], entry.input[locale]];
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
    const estimate = scheduled ? calculateScheduledFee(court,requestIndex,stage,amount,originalClaim,judgmentAmount) : publishedDubaiFee(input);
    setResult(estimate);
  }

  function reset(next: Emirate = "dubai", id = courts[next][0].id, index = 0) {
    const selected = courts[next].find(item => item.id === id)!;
    setEmirate(next);
    setCourtId(id);
    setRequestIndex(index);
    setCaseType("civil");
    setFamilyKind("");
    setApplication("");
    setStage((Object.keys(selected.requests[index]?.stages ?? {})[0] as JudicialStage) || "first");
    setAmount("");
    setOriginalClaim("");
    setJudgmentAmount("");
    setClaimant("employee");
    setConfirmed(false);
    setResult(null);
  }

  const source = entry?.workerAppeal && result?.courtFee === 0 ? labourUrl : entry?.url ?? (scheduled ? court.url : stage === "settlement" ? conciliationUrl :
    familyKind === "maintenance" ? localSources.dubai2020 :
    result?.reference.includes("33/2021") ? labourUrl :
    result?.reference.includes("2 of 2019") || result?.reference.includes("2/2019") ? dubaiAmendment : dubaiLaw);
  const ruleText = result?.rule === "dubaiSchedule" ?
    (ar ? "الرسم وفق البند المبين أدناه، مع تقريب كسر الدرهم إلى الأعلى." : "Fee under the provision below, rounded up to the next whole dirham if fractional.") :
    result?.rule === "schedule" && entry ? scheduleExplanation(court,entry,ar) :
    result?.rule === "conciliation" ? (ar ? "رسم التسجيل فقط. لا رسم إضافياً عند اعتماد الصلح وتذييله بالصيغة التنفيذية. تطبق رسوم التقاضي عند الإحالة بعد تعذر الصلح." : "Registration only. No further fee for an approved settlement with the executory formula. Court fees apply on referral after failed conciliation.") : result?.rule
    ? result.rule === "provisional" ? (ar ? "تقدير أولي يخضع للمراجعة القانونية" : "Provisional estimate — subject to legal review") : t.rules[result.rule as keyof typeof t.rules]
    : "";

  const customErrors: Record<string, string> = {
    confirmation: ar ? "الرسم يتطلب التأكيد" : "Fee requires confirmation",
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
              if (!confirmed || requiresConfirmation || !availableStages.includes(stage)) return;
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
              <label htmlFor="court-emirate">{ar ? "الإمارة" : "Emirate"}</label>
              <select id="court-emirate" value={emirate} onChange={event => reset(event.target.value as Emirate)}>
                {Object.entries(emirates).map(([id,name]) => <option key={id} value={id}>{name[locale]}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="court-authority">{ar ? "المحكمة أو الجهة" : "Court or authority"}</label>
              <select id="court-authority" value={courtId} onChange={event => reset(emirate,event.target.value)}>
                {courts[emirate].map(item => <option key={item.id} value={item.id}>{item[locale]}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="court-case-type" className={styles.questionLabel}>
    <span className={styles.stepNumber}>1</span>
    {ar ? "ما نوع الدعوى؟" : "What is your case about?"}
  </label>

              <select
                id="court-case-type"
                value={scheduled ? requestIndex : caseType}
                onChange={(event) => {
                  if (scheduled) return reset(emirate,courtId,Number(event.target.value));
                  setCaseType(event.target.value as CaseType);
                  setStage("first");
                  setFamilyKind("");
                  setApplication("");
                  clearFields();
                }}
              >
                {scheduled ? court.requests.map((item,i) => <option key={i} value={i}>{item[locale]}</option>) : Object.entries(t.cases).map(([value, label]) => (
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
                    <span className={styles.stageTitle}>{compact || scheduled ? currentStageLabel(value) : (caseType === "other" ? currentStageLabel(value) : friendlyStages[value])}</span>
                    <small>{request?.stages[value]?.information ? (ar ? "للاطلاع فقط" : "Information only") : request?.stages[value]?.formula === "confirmation" ? customErrors.confirmation : availableStages.includes(value) ? (ar ? "تقدير متاح" : "Estimate available") : (ar ? "مراجعة قانونية" : "Legal review")}</small>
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
                      <small>{value === "settlement" ? (ar ? "رسم التسجيل" : "Registration fee") : (ar ? "تقدير أولي" : "Provisional estimate")}</small>
                    </label>
                  ))}
                </div>
              </details>}
            </fieldset>}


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
                  {kind !== "count" && <span>{currency}</span>}
                </div>
                <p id="court-amount-help" className={styles.fieldHelp}>{entry?.input ? currency : labels[kind][1]}</p>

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

            {(entry?.credit || entry?.balance) && (
              <div className={styles.field}>
                <label htmlFor="court-credit">{entry?.balance ? (ar ? "رسم القيد المدفوع (٣٠٠ أو ١٥٠٠ أو ٤٠٠٠)" : "Initial fee paid (300, 1,500 or 4,000)") : ar ? "رسم قيد الدعوى الصغيرة المدفوع" : "SCT filing fee already paid"}</label>
                <div className={styles.amountInput}>
                  <input id="court-credit" inputMode="decimal" value={originalClaim}
                    onBlur={() => setOriginalClaim(formatInput(originalClaim))}
                    onChange={event => { setOriginalClaim(event.target.value); clearResult(); }} />
                  <span>{currency}</span>
                </div>
              </div>
            )}

            {showOriginal && (
              <div className={styles.field}>
                <label htmlFor="court-original">
                  {isLabour || entry?.workerAppeal || entry?.dubaiInput?.caseType === "labour" ? (ar ? "قيمة مطالبة العامل الأصلية" : "Original worker claim value") : t.originalClaim}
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
                  <span>{currency}</span>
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
                  <span>{currency}</span>
                </div>
              </details>
            )}

            {!requiresConfirmation && availableStages.includes(stage) && (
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

            {(requiresConfirmation || !availableStages.includes(stage)) && (
              <div className={styles.reviewNotice}>
                {requiresConfirmation ? customErrors.confirmation : caseType === "family" && !familyKind || caseType === "other" && !application ? customErrors.selectSubtype : ar
                  ? "قد تتطلب هذه الإجراءات مراجعة قانونية لتحديد الرسوم."
                  : "An automatic estimate is not available for this selection. Choose a supported procedure or request a legal assessment."}
              </div>
            )}

            <button
              type="submit"
              disabled={requiresConfirmation || !availableStages.includes(stage) || !confirmed}
              className={styles.calculateButton}
            >
              {ar ? "احسب الرسوم القضائية" : "Calculate Court Fees"}
            </button>

            <button
              type="button"
              className={styles.resetButton}
              onClick={() => reset()}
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

              <p className={styles.resultLabel}>{entry?.securityOnly ? (ar ? "التأمين فقط" : "Security only") : entry?.deferred ? (ar ? "المستحق حالياً قبل الحكم" : "Due now before judgment") : entry?.credit || entry?.balance ? (ar ? "المتبقي بعد خصم الرسم السابق" : "Balance after filing fee credit") : result?.status === "calculated" && result.deposit === null ? (ar ? "الرسم القضائي التقديري (دون التأمين)" : "Estimated judicial fee (excludes deposit)") : t.payable}</p>

              <div className={styles.total}>
                <span>{currency}</span>{" "}
                {money(result?.payableNow)}
              </div>

              <p className={styles.message}>
                {result?.status === "calculated"
                  ? result.rule === "provisional"
                    ? (ar ? "تقدير أولي — يخضع للمراجعة القانونية." : "Provisional estimate — subject to legal review.")
                    : (ar ? "الرسوم التقديرية للإجراء المحدد." : "Estimated fees for your selected proceeding.")
                  : requiresConfirmation || result?.status === "unsupported" ? customErrors.confirmation : errorText || t.initial}
              </p>
              {compact && <FeeCurve schedule={scheduled && !entry?.dubaiInput ? { court, requestIndex } : undefined} locale={locale} input={{...input,...entry?.dubaiInput}} result={result} />}

            </div>

            <div className={styles.resultBody}>

              <h2>{ar ? "تفاصيل الرسوم" : "Fee Breakdown"}</h2>

              <div className={styles.breakdown}>

                <div className={styles.feeRow}>
                  <span>{t.courtFee}</span>
                  <strong>{money(entry?.securityOnly ? null : result?.courtFee)}</strong>
                </div>
                {(entry?.credit || entry?.balance) && result?.status === "calculated" && <div className={styles.feeRow}>
                  <span>{ar ? "الرسم المدفوع" : "Fee credited"}</span>
                  <strong>{money(originalValue)}</strong>
                </div>}

                <div className={styles.feeRow}>
                  <span>{t.deposit}</span>
                  <strong>{result?.status === "calculated" && result.deposit === null ? (ar ? "يتطلب مراجعة" : "To be confirmed") : money(requiresConfirmation ? entry?.deposit : result?.deposit)}</strong>
                </div>

              </div>

              

              {result?.deferredFee != null && (
                <div className={styles.deferredBox}>
                  <span>{entry?.deferred ? (ar ? "رسم مشروط عند الحكم" : "Conditional fee at judgment") : t.deferred}</span>
                  <strong>AED {money(result.deferredFee)}</strong>
                  <small>{entry?.deferred ? (ar ? "لا يضاف مرة أخرى إلى الرسم القضائي." : "Already included in the judicial fee.") : t.deferredNote}</small>
                  {!entry?.deferred && <small>{ar ? "مجموع رسوم الطرفين" : "Combined fees for both parties"} AED {money((result.courtFee ?? 0) + result.deferredFee)}</small>}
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

                {result?.reference && <p>{source === federalUrl && (ar ? "قرار مجلس الوزراء ٥٩ لسنة ٢٠٢٤ • بند " : "Cabinet Resolution 59/2024 • item ")}{result.reference} {court.effective}</p>}
                {result?.status === "calculated" && !scheduled && stage === "appeal" && kind === "paidFee" && <p>{ar ? "نصف الرسم المحصل في الدرجة الأولى." : "Half the collected first-instance fee."}</p>}
                {result?.status === "calculated" && entry && <p>{request[locale]}</p>}
                {(result || requiresConfirmation) && entry?.note && <p>{entry.note[locale]}</p>}
                {court.id === "rdc" && <p>{ar ? "الرسم الأساسي فقط. تضاف رسوم الإعلان والمعرفة والابتكار وغيرها حسب الحالة." : "Base fee only. Service, knowledge, innovation and any applicable agency or partner charges are additional."}</p>}
                {!scheduled && !!result?.deposit && <p>{stage === "cassation"
                  ? (ar ? "يرد التأمين عند قبول الطعن وانتهاء الخصومة بناء عليه، ويصادر عند عدم القبول أو الرفض أو الرد كلياً أو جزئياً." : "Refunded when cassation is admitted and concludes the litigation. Forfeited for inadmissibility or partial or full dismissal or rejection.")
                  : (ar ? "تُراجع شروط رد تأمين الاستئناف أو مصادرته مع المحكمة." : "Confirm appeal deposit release or forfeiture with the court.")}</p>}
                {entry?.formula === "worker" && <p><a href={labourUrl}>{ar ? "الإعفاء العمالي" : "Labour exemption"}</a></p>}

                {entry?.wholeDirham && result?.status === "calculated" && <p>{ar ? "يقرّب كسر الدرهم إلى درهم كامل." : "A fraction of a dirham rounds up to a full dirham."}</p>}
                {emirate === "sharjah" && entry?.legislation === "62/2025" && <p><a href={localSources.sharjahLaw} target="_blank" rel="noopener noreferrer">{ar ? "قانون الشارقة ٨ لسنة ٢٠٢٥" : "Sharjah Law 8/2025"}</a></p>}
                {!result && <p>{requiresConfirmation ? customErrors.confirmation : t.initial}</p>}

                {source && (!requiresConfirmation || !!entry?.deposit || entry?.information) && <a
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ar
                    ? "المصدر الرسمي"
                    : "Official source"}
                </a>}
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
      {scheduled ? (ar ? "تخضع الرسوم لتقدير الجهة المختصة. تتطلب الحالات غير المدرجة تأكيداً." : "Subject to assessment by the authority. Unlisted cases require confirmation.") : t.disclaimer} {t.preview}
    </p>
  </div>

        {!compact && <CalculatorInformation locale={locale} />}

      </div>
    </main>
  );
}

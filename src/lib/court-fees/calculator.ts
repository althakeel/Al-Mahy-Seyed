import type {
  CalculationInput,
  FeeResult,
} from "./types";

import {
  DUBAI_FEE_RULES as rules,
  parseAmount,
  wholeDirhamFee as applyFee,
  civilFee,
} from "./rules";

function unavailable(
  reason: string,
  status: "invalid" | "unsupported" = "unsupported"
): FeeResult {
  return {
    status,
    payableNow: null,
    courtFee: null,
    deposit: null,
    deferredFee: null,
    rule: "",
    reference: "",
    reason,
  };
}

function result(
  courtFee: number,
  rule: string,
  reference: string,
  deferredFee: number | null = null,
  deposit = 0
): FeeResult {
  return {
    status: "calculated",
    payableNow: Math.ceil(courtFee) + deposit,
    courtFee: Math.ceil(courtFee),
    deposit,
    deferredFee,
    rule,
    reference,
  };
}

// Preserve the regression estimator while withholding unverified amounts in the popup.
export function publishedDubaiFee(input:CalculationInput):FeeResult {
  const estimate = calculateDubaiCourtFee(input);
  if (estimate.rule === "provisional" && estimate.deposit !== null)
    return {...unavailable("confirmation"),reference:estimate.reference};
  return estimate;
}

export function calculateDubaiCourtFee(
  input: CalculationInput
): FeeResult {
  if (!input.ordinaryProceeding) {
    return unavailable("specialCircumstances");
  }

  const extension = extendedEstimate(input);
  if (extension) return classifyDubai(input,extension);

  const extra = additionalEstimate(input);
  if (extra) return classifyDubai(input,extra);

  if (
    input.caseType === "family" ||
    input.caseType === "unspecified" ||
    input.caseType === "other"
  ) {
    return unavailable("specialClassification");
  }

  if (
    input.stage !== "first" &&
    input.stage !== "execution"
  ) {
    return unavailable("pendingVerification");
  }

  const amount = parseAmount(input.amount);

  if (amount === null) {
    return unavailable("invalidAmount", "invalid");
  }

  if (input.stage === "first") {
    if (input.caseType === "civil") {
      return result(
        civilFee(amount),
        "civilFirst",
        "Law No. 21 of 2015 - Article 14"
      );
    }

    if (input.caseType === "commercial") {
      if (amount <= rules.commercial.threshold) {
        const fee = applyFee(
          amount,
          rules.commercial.registration
        );

        const award = input.judgmentAmount
          ? parseAmount(input.judgmentAmount)
          : null;

        if (input.judgmentAmount && award === null) {
          return unavailable("invalidAmount", "invalid");
        }

        const deferred =
          award !== null
            ? applyFee(
                award,
                rules.commercial.subsequent
              )
            : null;

        return result(
          fee,
          "commercialSpecial",
          "Law No. 2 of 2019 - Amended Article 14",
          deferred
        );
      }

      return result(
        civilFee(amount),
        "commercialGeneral",
        "Law No. 2 of 2019 - Amended Article 14"
      );
    }

    if (input.caseType === "labour") {
      if (
        input.claimant !== "employee" ||
        amount <= rules.labour.threshold
      ) {
        return unavailable("labourExemptionReview");
      }

      return result(
        applyFee(amount, {
          rate: rules.labour.rate,
          minimum: 0,
          maximum: rules.labour.maximum,
        }),
        "labourFirst",
        "Law No. 2 of 2019 - Amended Article 14"
      );
    }
  }

  if (input.stage === "execution") {
    if (input.caseType === "labour") {
      return unavailable("labourExemptionReview");
    }

    if (input.caseType === "commercial") {
      const original = parseAmount(
        input.originalClaim ?? ""
      );

      if (original === null) {
        return unavailable(
          "invalidOriginalClaim",
          "invalid"
        );
      }

      if (original <= rules.commercial.threshold) {
        return result(
          rules.execution.commercialRegistration,
          "commercialExecution",
          "Law No. 2 of 2019 - Amended Article 35",
          rules.execution.commercialSubsequent
        );
      }
    }

    return result(
      applyFee(amount, {
        rate: rules.execution.rate,
        minimum: rules.execution.minimum,
        maximum: rules.execution.maximum,
      }),
      "ordinaryExecution",
      "Law No. 2 of 2019 - Amended Article 35"
    );
  }

  return unavailable("pendingVerification");
}
// A statutory base fee can be known even where security or eligibility is unresolved.
function classifyDubai(input:CalculationInput, quote:FeeResult):FeeResult {
  if (quote.rule !== "provisional") return quote;
  if (input.caseType === "labour" && quote.courtFee !== 0) return quote;
  if (input.application === "paymentOrder" && input.stage === "first") return quote;
  return {...quote,rule:"dubaiSchedule"};
}
function additionalEstimate(input: CalculationInput): FeeResult | undefined {
  const {caseType:c,stage:s,claimant} = input;
  const a = parseAmount(input.amount);
  const general = c === "civil" || c === "commercial";
  const employee = c === "labour" && claimant === "employee";
  const employer = c === "labour" && claimant === "employer";
  const provisional = (fee:number, article:string, deposit=0) => result(fee,"provisional",article,null,deposit);
  const invalid = () => unavailable("invalidAmount","invalid");
  if (s === "first" && employer) {
    if (a === null) return invalid();
    if (a > rules.labour.threshold) return result(applyFee(a,{rate:rules.labour.rate,minimum:0,maximum:rules.labour.maximum}),"labourFirst","Law No. 2 of 2019 - Article 14(c)");
    return provisional(civilFee(a),"Article 14");
  }
  if (s === "appeal" && (c === "commercial" || employer)) {
    return a === null ? invalid() : result(Math.ceil(a/2),"dubaiSchedule","Articles 29, 37",null,1000);
  }
  if (s === "first" && employee && a !== null && a <= rules.labour.threshold) return provisional(0,"33/2021 §55 • 21/2015 §9");
  if (c === "unspecified") {
    if(s === "first") return provisional(civilFee(200001),"Article 15");
    if(s === "appeal") return provisional(civilFee(200001)/2,"Articles 15, 29, 37",1000);
    if(s === "cassation") return provisional(2000,"Articles 32, 37",3000);
    if(s === "execution") return provisional(Math.min(5000,Math.max(200,civilFee(200001)/5)),"Article 35 B");
  }
  if (s === "appeal" && c === "civil") return a === null ? invalid() : provisional(civilFee(a)/2,"Articles 29, 37",1000);
  if (s === "cassation" && (general || employer)) return provisional(2000,"Articles 32, 37",3000);
  if (s === "settlement" && general) return result(250, "conciliation", "18/2021 §30 • 9/2025");
  if (s === "review" && general) return a === null ? invalid() : provisional(Math.ceil(a/4),"Article 34; fee previously paid to issuing court");

  return undefined;
}

// Keep unknown security separate from the judicial fee.
function extendedEstimate(input: CalculationInput): FeeResult | undefined {
  const { caseType, stage, claimant, familyKind, application } = input;
  const amount = parseAmount(input.amount);
  const invalid = () => unavailable("invalidAmount", "invalid");
  const provisional = (fee: number, reference: string, deposit: number | null = 0): FeeResult => {
    const computed = result(fee, "provisional", reference, null, deposit ?? 0);
    return { ...computed, deposit };
  };
  const feeOnly = (fee: number, reference: string) => provisional(fee, reference, null);
  const count = () => amount !== null && Number.isInteger(amount) && amount <= 1000 ? amount : null;
  const rounded = (n: number) => Math.ceil(n);
  const executionFee = (v: number) => applyFee(v, {
    rate: rules.execution.rate,
    minimum: rules.execution.minimum,
    maximum: rules.execution.maximum,
  });

  if (caseType === "labour") {
    // Circular 2/2025 is reported to change execution fees. Do not quote a payable-now amount
    // until applicability, exemption, payer, cap and ancillary charges are checked.
    if (stage === "execution") return unavailable("labourExecutionReview");
    if (claimant === "employee" && (stage === "appeal" || stage === "cassation")) {
      const original = parseAmount(input.originalClaim ?? "");
      if (original === null) return unavailable("invalidOriginalClaim", "invalid");
      if (stage === "appeal" && amount === null) return invalid();
      if (original <= rules.labour.threshold && (stage !== "appeal" || amount! <= rules.labour.threshold)) {
        return provisional(0, "Federal Decree-Law 33/2021, Article 55; Dubai Law 21/2015, Article 9 — exemption eligibility subject to review");
      }
      if (original <= rules.labour.threshold) return unavailable("labourExemptionReview");
      if (stage === "cassation") return feeOnly(2000, "Dubai Law 21/2015, Article 32; security deposit requires confirmation");
      return feeOnly(rounded(applyFee(amount!, { rate: rules.labour.rate, minimum: 0, maximum: rules.labour.maximum }) / 2), "Dubai Law 21/2015, Article 29 and amended Article 14; security deposit requires confirmation");
    }
    return undefined;
  }

  if (caseType === "family") {
    if (!familyKind) return unavailable("selectSubtype", "invalid");
    if (familyKind === "maintenance") {
      if (stage === "appeal") return provisional(0, "Dubai Law 7/2020, amended Article 8(4) — alimony appeal");
      return unavailable("familyMaintenanceReview");
    }
    if (stage === "first") {
      if (familyKind === "paternity") return provisional(1000, "Dubai Law 21/2015, Schedule 2, items 2–4");
      const n = count();
      return n === null ? unavailable("invalidCount", "invalid") : provisional(Math.min(n * 100, 2000), "Dubai Law 21/2015, Schedule 2, item 1");
    }
    if (stage === "appeal") return feeOnly(100, "Dubai Law 21/2015, Schedule 3, item 5; deposit eligibility requires confirmation");
    if (stage === "cassation") return feeOnly(2000, "Dubai Law 21/2015, Article 32; deposit eligibility requires confirmation");
    if (stage === "review") return provisional(300, "Dubai Law 21/2015, Schedule 3, item 7");
    if (stage === "execution") {
      const n = count();
      return n === null ? unavailable("invalidCount", "invalid") : provisional(n * 50, "Dubai Law 21/2015, Schedule 4, item 10 — non-alimony relief");
    }
    return unavailable("pendingVerification");
  }

  if (caseType === "other") {
    if (!application) return unavailable("selectSubtype", "invalid");
    if (application === "paymentOrder") {
      if (stage === "first" || stage === "grievance" || stage === "execution") {
        if (amount === null) return invalid();
        if (stage === "first") return provisional(civilFee(amount), "Dubai Law 21/2015, Article 14 — ordinary payment order");
        if (stage === "grievance") return feeOnly(Math.min(10000, rounded(civilFee(amount) / 2)), "Dubai Law 21/2015, Schedule 1, item 1; any deposit requires confirmation");
        return provisional(executionFee(amount), "Dubai Law 2/2019, amended Article 35 — ordinary monetary enforcement, not special commercial enforcement");
      }
    }
    if (application === "petition" && (stage === "first" || stage === "grievance")) return provisional(stage === "first" ? 300 : 200, "Dubai Law 21/2015, Schedule 1, items 53–54");
    if (application === "travelBan" && (stage === "first" || stage === "grievance")) return provisional(stage === "first" ? 1000 : 300, "Dubai Law 21/2015, Schedule 1, items 51–52 — standalone civil application");
    if (application === "attachment" && (stage === "first" || stage === "grievance")) {
      if (stage === "grievance") return provisional(300, "Dubai Law 21/2015, Schedule 1, item 50");
      return amount === null ? invalid() : provisional(rounded(civilFee(amount) / 2), "Dubai Law 21/2015, Schedule 1, item 45 — ordinary attachment, not ship or aircraft");
    }
    if (application === "bankruptcy" && stage === "first") return provisional(500, "Dubai Law 2/2019, Article 2, amending Schedule 1, items 72 and 74");
    if (application === "executionObjection" && stage === "first") return provisional(500, "Dubai Law 21/2015, Schedule 4, item 4 — ordinary non-family execution challenge");
    return unavailable("pendingVerification");
  }
  return undefined;
}

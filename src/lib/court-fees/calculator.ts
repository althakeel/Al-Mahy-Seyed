import type {
  CalculationInput,
  FeeResult,
} from "./types";

import {
  DUBAI_FEE_RULES as rules,
  parseAmount,
  applyFee,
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
    payableNow: courtFee + deposit,
    courtFee,
    deposit,
    deferredFee,
    rule,
    reference,
  };
}

export function calculateDubaiCourtFee(
  input: CalculationInput
): FeeResult {
  if (!input.ordinaryProceeding) {
    return unavailable("specialCircumstances");
  }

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
export type CaseType =
  | "civil"
  | "commercial"
  | "labour"
  | "family"
  | "unspecified"
  | "other";

export type JudicialStage =
  | "first"
  | "appeal"
  | "cassation"
  | "execution"
  | "review"
  | "settlement";

export interface CalculationInput {
  caseType: CaseType;
  stage: JudicialStage;
  amount: string;
  originalClaim?: string;
  judgmentAmount?: string;
  claimant?: "employee" | "employer";
  ordinaryProceeding: boolean;
}

export interface FeeResult {
  status: "calculated" | "invalid" | "unsupported";
  payableNow: number | null;
  courtFee: number | null;
  deposit: number | null;
  deferredFee: number | null;
  rule: string;
  reference: string;
  reason?: string;
}

export interface FeeLimits {
  rate: number;
  minimum: number;
  maximum: number;
}
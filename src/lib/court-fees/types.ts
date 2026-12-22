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
  | "settlement"
  | "grievance";

export type FamilyKind = "standard" | "maintenance" | "paternity";
export type ApplicationKind = "paymentOrder" | "petition" | "travelBan" | "attachment" | "bankruptcy" | "executionObjection";

export interface CalculationInput {
  caseType: CaseType;
  stage: JudicialStage;
  amount: string;
  originalClaim?: string;
  judgmentAmount?: string;
  claimant?: "employee" | "employer";
  familyKind?: FamilyKind;
  application?: ApplicationKind;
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

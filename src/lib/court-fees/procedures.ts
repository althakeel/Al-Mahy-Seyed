import type { CalculationInput, JudicialStage } from "./types";

export type FeeInputKind = "claim" | "appeal" | "enforcement" | "paidFee" | "count" | "none";

type Selection = Pick<CalculationInput, "caseType" | "stage" | "claimant" | "familyKind" | "application">;

export function availableProcedures(input: Selection): JudicialStage[] {
  const { caseType, familyKind, application } = input;
  if (caseType === "civil" || caseType === "commercial") return ["first", "appeal", "cassation", "execution", "review", "settlement"];
  if (caseType === "labour") return ["first", "appeal", "cassation"];
  if (caseType === "unspecified") return ["first", "appeal", "cassation", "execution"];
  if (caseType === "family") {
    if (familyKind === "maintenance") return ["appeal"];
    if (familyKind === "standard" || familyKind === "paternity") return ["first", "appeal", "cassation", "execution", "review"];
    return [];
  }
  if (application === "paymentOrder") return ["first", "grievance", "execution"];
  if (application === "petition" || application === "travelBan" || application === "attachment") return ["first", "grievance"];
  if (application === "bankruptcy" || application === "executionObjection") return ["first"];
  return [];
}

export function feeInputKind(input: Selection): FeeInputKind {
  const { caseType, stage, familyKind, application } = input;
  if (!availableProcedures(input).includes(stage)) return "none";
  if (caseType === "unspecified") return "none";
  if (caseType === "family") return ((familyKind === "standard" && (stage === "first" || stage === "execution")) || (familyKind === "paternity" && stage === "execution")) ? "count" : "none";
  if (caseType === "other") {
    if (application === "paymentOrder") return stage === "execution" ? "enforcement" : "claim";
    if (application === "attachment" && stage === "first") return "claim";
    return "none";
  }
  if (stage === "settlement" || stage === "cassation") return "none";
  if (stage === "review") return "paidFee";
  if (stage === "execution") return "enforcement";
  if (stage === "appeal" && (caseType === "commercial" || (caseType === "labour" && input.claimant === "employer"))) return "paidFee";
  if (stage === "appeal") return "appeal";
  return "claim";
}

export function needsOriginalClaim(input: Selection): boolean {
  return (input.caseType === "commercial" && input.stage === "execution") ||
    (input.caseType === "labour" && input.claimant === "employee" &&
      (input.stage === "appeal" || input.stage === "cassation"));
}

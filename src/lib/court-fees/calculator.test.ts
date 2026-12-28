import { calculateDubaiCourtFee } from "./calculator";
import { parseAmount } from "./rules";
import type { CalculationInput } from "./types";
import { availableProcedures, feeInputKind, needsOriginalClaim } from "./procedures";

let passed = 0;

function test(
  name: string,
  input: Partial<CalculationInput>,
  expected: number | null
) {
  const result = calculateDubaiCourtFee({
    caseType: "civil",
    stage: "first",
    amount: "100000",
    ordinaryProceeding: true,
    ...input,
  });

  if (result.payableNow !== expected) {
    throw new Error(
      `${name}: expected ${expected}, received ${result.payableNow}`
    );
  }

  passed++;
  console.log(`PASS: ${name}`);
}

test("Civil minimum", { amount: "5000" }, 500);
test("Civil 100k", { amount: "100000" }, 6000);
test("Civil 500k", { amount: "500000" }, 20000);
test("Civil above 500k", { amount: "500001" }, 30000);
test("Civil 750k", { amount: "750000" }, 30000);
test("Civil 1m", { amount: "1000000" }, 30000);
test("Civil above 1m", { amount: "1000001" }, 40000);

test("Commercial 50k", {
  caseType: "commercial",
  amount: "50000",
}, 3000);

test("Commercial 250k", {
  caseType: "commercial",
  amount: "250000",
}, 5000);

test("Commercial 500k", {
  caseType: "commercial",
  amount: "500000",
}, 5000);

test("Commercial 750k", {
  caseType: "commercial",
  amount: "750000",
}, 30000);

test("Labour 150k", {
  caseType: "labour",
  claimant: "employee",
  amount: "150000",
}, 7500);

test("Labour maximum", {
  caseType: "labour",
  claimant: "employee",
  amount: "600000",
}, 20000);

test("Provisional labour exemption", {caseType:"labour",claimant:"employee",amount:"100000"}, 0);

test("Execution minimum", {
  stage: "execution",
  amount: "5000",
}, 200);

test("Execution ordinary", {
  stage: "execution",
  amount: "100000",
}, 2000);

test("Execution maximum", {
  stage: "execution",
  amount: "500000",
}, 5000);

test("Commercial execution", {
  caseType: "commercial",
  stage: "execution",
  amount: "150000",
  originalClaim: "250000",
}, 1000);

test("Commercial missing original value", {
  caseType: "commercial",
  stage: "execution",
}, null);

test("Provisional appeal", {stage:"appeal"}, 4000);

test("Provisional cassation", {stage:"cassation"}, 5000);

test("Conciliation registration under Law 9/2025", {stage:"settlement",amount:""}, 250);

test("Invalid negative amount", {
  amount: "-500",
}, null);

test("Invalid zero amount", {
  amount: "0",
}, null);

test("Invalid grouping", {
  amount: "10,00",
}, null);

test("Arabic numerals", {
  amount: "١٠٠٠٠٠",
}, 6000);

test("Formatted amount", {
  amount: "100,000.00",
}, 6000);

test("Special circumstances", {
  ordinaryProceeding: false,
}, null);

const commercial = calculateDubaiCourtFee({
  caseType: "commercial",
  stage: "first",
  amount: "250000",
  judgmentAmount: "250000",
  ordinaryProceeding: true,
});

if (
  commercial.payableNow !== 5000 ||
  commercial.deferredFee !== 15000
) {
  throw new Error("Deferred commercial fee test failed");
}

passed++;
console.log("PASS: Separate commercial debtor fee");

if (parseAmount("1e5") !== null) {
  throw new Error("Scientific notation must be rejected");
}

passed++;
console.log("PASS: Invalid scientific notation");

console.log(`PASS: ${passed} original tests completed.`);

test("Employer first",{caseType:"labour",claimant:"employer"},6000);
test("Review prior fee",{stage:"review",amount:"6000"},1500);
test("Unspecified cassation",{caseType:"unspecified",stage:"cassation",amount:""},5000);

test("Worker appeal — original 500k and appealed 500k", {caseType:"labour", claimant:"employee", stage:"appeal", originalClaim:"500000", amount:"500000"}, 10000);
test("Worker appeal — partial appeal of larger original claim", {caseType:"labour", claimant:"employee", stage:"appeal", originalClaim:"500000", amount:"50000"}, 1250);
test("Worker appeal — eligible original 100k", {caseType:"labour", claimant:"employee", stage:"appeal", originalClaim:"100000"}, 0);
test("Worker appeal — missing original value", {caseType:"labour", claimant:"employee", stage:"appeal", originalClaim:""}, null);
test("Worker appeal — inconsistent exemption facts", {caseType:"labour", claimant:"employee", stage:"appeal", originalClaim:"50000", amount:"500000"}, null);
test("Worker cassation — eligible", {caseType:"labour", claimant:"employee", stage:"cassation", originalClaim:"100000", amount:""}, 0);
test("Worker cassation — fee only", {caseType:"labour", claimant:"employee", stage:"cassation", originalClaim:"250000", amount:""}, 2000);
test("Worker execution — pending 2025 circular review", {caseType:"labour", claimant:"employee", stage:"execution"}, null);
test("Employer execution — pending 2025 circular review", {caseType:"labour", claimant:"employer", stage:"execution"}, null);
test("Family classification required", {caseType:"family"}, null);
test("Family 3 requests", {caseType:"family", familyKind:"standard", amount:"3"}, 300);
test("Family count cap", {caseType:"family", familyKind:"standard", amount:"25"}, 2000);
test("Family count invalid", {caseType:"family", familyKind:"standard", amount:"1.5"}, null);
test("Family paternity", {caseType:"family", familyKind:"paternity", amount:""}, 1000);
test("Family appeal", {caseType:"family", familyKind:"standard", stage:"appeal", amount:""}, 100);
test("Family cassation", {caseType:"family", familyKind:"standard", stage:"cassation", amount:""}, 2000);
test("Family reconsideration", {caseType:"family", familyKind:"standard", stage:"review", amount:""}, 300);
test("Family enforcement 3 non-alimony reliefs", {caseType:"family", familyKind:"standard", stage:"execution", amount:"3"}, 150);
test("Family alimony appeal", {caseType:"family", familyKind:"maintenance", stage:"appeal", amount:""}, 0);
test("Family alimony execution requires review", {caseType:"family", familyKind:"maintenance", stage:"execution", amount:""}, null);
test("Application classification required", {caseType:"other"}, null);
test("Payment order 100k", {caseType:"other", application:"paymentOrder"}, 6000);
test("Payment order grievance capped", {caseType:"other", application:"paymentOrder", stage:"grievance", amount:"1000000"}, 10000);
test("Payment order execution", {caseType:"other", application:"paymentOrder", stage:"execution"}, 2000);
test("Order on petition", {caseType:"other", application:"petition", amount:""}, 300);
test("Order on petition grievance", {caseType:"other", application:"petition", stage:"grievance", amount:""}, 200);
test("Civil travel ban", {caseType:"other", application:"travelBan", amount:""}, 1000);
test("Civil travel ban grievance", {caseType:"other", application:"travelBan", stage:"grievance", amount:""}, 300);
test("Ordinary attachment", {caseType:"other", application:"attachment"}, 3000);
test("Attachment grievance", {caseType:"other", application:"attachment", stage:"grievance", amount:""}, 300);
test("Bankruptcy application", {caseType:"other", application:"bankruptcy", amount:""}, 500);
test("Execution objection", {caseType:"other", application:"executionObjection", amount:""}, 500);
test("Unsupported specialist stage", {caseType:"other", application:"travelBan", stage:"cassation"}, null);
test("Special circumstances still excluded", {caseType:"family", familyKind:"standard", amount:"3", ordinaryProceeding:false}, null);
const labourFeeOnly = calculateDubaiCourtFee({caseType:"labour", claimant:"employee", stage:"appeal", originalClaim:"500000", amount:"500000", ordinaryProceeding:true});
if (labourFeeOnly.deposit !== null || labourFeeOnly.rule !== "provisional") throw Error("Unknown security deposit must not be represented as zero");
passed++;
console.log("PASS: Unknown security deposit distinguished from zero");

const selection = (overrides: Partial<CalculationInput>): CalculationInput => ({
  caseType:"civil", stage:"first", amount:"100000", ordinaryProceeding:true, ...overrides
});
const procedureChecks: [string, boolean][] = [
  ["Family count input", feeInputKind(selection({caseType:"family",familyKind:"standard"})) === "count"],
  ["Worker cassation needs original but no amount", needsOriginalClaim(selection({caseType:"labour",claimant:"employee",stage:"cassation"})) && feeInputKind(selection({caseType:"labour",claimant:"employee",stage:"cassation"})) === "none"],
  ["Commercial execution needs both amounts", needsOriginalClaim(selection({caseType:"commercial",stage:"execution"})) && feeInputKind(selection({caseType:"commercial",stage:"execution"})) === "enforcement"],
  ["Payment order grievance supports amount", feeInputKind(selection({caseType:"other",application:"paymentOrder",stage:"grievance"})) === "claim"],
  ["Labour execution not presented as available", !availableProcedures(selection({caseType:"labour",claimant:"employee",stage:"execution"})).includes("execution")],
  ["Family subtype required", availableProcedures(selection({caseType:"family"})).length === 0],
];
for (const [name, ok] of procedureChecks) {
  if (!ok) throw Error(name);
  passed++;
  console.log("PASS: " + name);
}
console.log("SUCCESS: " + passed + " total regression and extension tests passed.");

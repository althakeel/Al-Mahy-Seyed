import { calculateDubaiCourtFee } from "./calculator";
import { parseAmount } from "./rules";
import type { CalculationInput } from "./types";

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

test("Labour exemption review", {
  caseType: "labour",
  claimant: "employee",
  amount: "100000",
}, null);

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

test("Unsupported appeal", {
  stage: "appeal",
}, null);

test("Unsupported cassation", {
  stage: "cassation",
}, null);

test("Unsupported settlement", {
  stage: "settlement",
}, null);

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

console.log(`SUCCESS: ${passed} tests passed.`);
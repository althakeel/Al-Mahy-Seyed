import { calculateDubaiCourtFee } from "./calculator";
import { strict as assert } from "node:assert";
import { courts, calculateScheduledFee as quote, scheduleExplanation } from "./schedules";
import type { JudicialStage } from "./types";

let combinations = 0;
for (const group of Object.values(courts)) {
  assert.equal(new Set(group.map(c => c.id)).size,group.length);
  for (const court of group) {
    assert.match(court.url,/^https:/);
    court.requests.forEach((request,index) => {
      for (const stage of Object.keys(request.stages) as JudicialStage[]) {
        const rule = request.stages[stage]!;
        const fixed = typeof rule.formula === "number";
        const raw = ["rakCount","adCount","pages"].includes(String(rule.formula)) ? "3" : court.id === "adCivil" ? "200000" : "١٠٬٠٠٠٫٠٠";
        const result = quote(court,index,stage,fixed ? "" : raw, rule.balance ? "300" : "500");
        if (rule.formula === "confirmation") {
          assert.equal(result.status,"unsupported");
          assert.equal(result.payableNow,null);
          continue;
        }
        assert.equal(result.status,"calculated",court.id + request.en);
        assert.ok(Number.isFinite(result.payableNow));
        assert.equal(result.payableNow,result.courtFee! - (result.deferredFee ?? 0) + (rule.formula === "rdcSecurity" ? 5000 : rule.deposit ?? 0) - (rule.credit ? 500 : rule.balance ? 300 : 0));
        if (fixed) assert.equal(result.courtFee,rule.formula);
        else for (const value of ["","0","1e7","-1","100000000001","Infinity","1.234"]) {
          assert.equal(quote(court,index,stage,value).status,"invalid");
        }
        for (const ar of [true,false]) assert.ok(scheduleExplanation(court,rule,ar));
        combinations++;
      }
    });
    assert.equal(quote(court,-1,"first","1").status,"unsupported");
  }
}
const cfi = courts.dubai.find(c=>c.id === "difcCFI")!;
assert.equal(quote(cfi,4,"first","100000").status,"invalid");
assert.equal(quote(cfi,4,"first","100000","500").payableNow,4500);
assert.equal(quote(cfi,4,"first","100000","5001").status,"unsupported");
assert.equal(quote(cfi,0,"first","750000").courtFee,27500);
for (const [value,fee] of [[100000,5000],[500000,25000],[1000000,30000],[5000000,50000],[10000000,70000],[50000000,130000]]) {
  for (const delta of [-.01,0,.01]) assert.equal(quote(cfi,0,"first",(value+delta).toFixed(2)).courtFee,fee);
}
const [civil] = courts.ajman;
const [ad, employment, small] = courts.abuDhabi;
const [,rdc,difc] = courts.dubai;
const labour = courts.uaq.find(c => c.id === "labour")!;
const family = courts.fujairah.find(c => c.id === "family")!;
assert.equal(quote(civil,0,"cassation","").payableNow,5000);
assert.equal(quote(civil,0,"cassation","").deposit,3000);
assert.equal(quote(civil,0,"settlement","1").status,"unsupported");
assert.equal(quote(family,6,"review","").deposit,2000);
assert.match(family.requests[6].stages.review!.note!.en,/forfeited upon judgment rejecting/);
assert.equal(quote(civil,3,"grievance","500").courtFee,250);
assert.equal(quote(civil,3,"first","1").courtFee,500);
assert.equal(quote(civil,0,"appeal","400000").courtFee,15000);
assert.equal(quote(difc,0,"appeal","١٢٣٤٥").courtFee,123.45);
assert.equal(quote(difc,2,"first","4000").courtFee,200);
assert.equal(quote(rdc,0,"first","1000000").courtFee,15000);
assert.equal(quote(rdc,1,"first","1000000").courtFee,20000);
assert.equal(quote(employment,0,"first","500").courtFee,100);
assert.equal(quote(small,0,"appeal","99999").courtFee,2499.98);
for (const delta of [-.01,0,.01]) {
  const amount = (value:number) => (value + delta).toFixed(2);
  assert.equal(quote(civil,0,"first",amount(500000)).courtFee,delta > 0 ? 20001 : 20000);
  assert.equal(quote(labour,0,"first",amount(100000)).courtFee,delta > 0 ? 2001 : 0);
  assert.equal(quote(small,0,"first",amount(100000)).courtFee,delta > 0 ? null : 3000);
  assert.equal(quote(ad,0,"first",amount(100000)).courtFee,delta > 0 ? 4000 : null);
  for (const [value,fee] of [[500000,20000],[1000000,30000],[5000000,50000],[10000000,70000]]) {
    assert.equal(quote(ad,0,"first",amount(value)).courtFee,fee);
  }
}
assert.equal(quote(ad,0,"first","100000000000").courtFee,120000);
assert.equal(quote(civil,0,"first","100000000000").courtFee,45000);
for (const delta of [-.01,0,.01]) {
  const dubai = (value: number, caseType: "civil" | "commercial" | "labour") =>
    calculateDubaiCourtFee({caseType, amount:(value+delta).toFixed(2), claimant:"employee", stage:"first", ordinaryProceeding:true});
  assert.equal(dubai(500000,"civil").courtFee,delta > 0 ? 30000 : 20000);
  assert.equal(dubai(1000000,"civil").courtFee,delta > 0 ? 40000 : 30000);
  assert.equal(dubai(500000,"commercial").courtFee,delta > 0 ? 30000 : 5000);
  assert.equal(dubai(100000,"labour").courtFee,delta > 0 ? 5001 : 0);
}
const commercial = calculateDubaiCourtFee({caseType:"commercial",amount:"500000",judgmentAmount:"400000",stage:"first",ordinaryProceeding:true});
assert.deepEqual([commercial.payableNow,commercial.deferredFee],[5000,15000]);
const nonMoney = courts.dubai.find(c=>c.id === "nonMonetary")!;
assert.equal(quote(nonMoney,0,"execution","100").courtFee,200);
assert.equal(quote(nonMoney,0,"execution","10000").courtFee,2000);
assert.equal(quote(nonMoney,0,"execution","30000").courtFee,5000);
console.log("PASS",combinations,"scheduled selections plus boundary and deposit tests");

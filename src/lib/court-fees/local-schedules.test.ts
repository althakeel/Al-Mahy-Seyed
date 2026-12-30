import { strict as assert } from "node:assert";
import { calculateScheduledFee, courts, type Emirate } from "./schedules";
import { calculateDubaiCourtFee, publishedDubaiFee } from "./calculator";
import type { JudicialStage } from "./types";

// Expected amounts are independent of the catalogue's rate and limit constants.
function check(region:Emirate,id:string,request:string,stage:JudicialStage,raw:string) {
  const court = courts[region].find(c=>c.id===id)!;
  const index = court.requests.findIndex(r=>r.en.startsWith(request));
  assert.ok(index>=0,region+" "+request);
  return calculateScheduledFee(court,index,stage,raw);
}
function boundary(region:Emirate,id:string,name:string,stage:JudicialStage,value:number,expected:(number|null)[]) {
  const actual = [-.01,0,.01].map(delta=>check(region,id,name,stage,(value+delta).toFixed(2)).payableNow);
  assert.deepEqual(actual,expected,[region,name,stage,value].join(" "));
}
// Abu Dhabi Law 13/2017, Articles 7, 24, 28, 31, 36–49, 55–56.
boundary("abuDhabi","civil","Valued","first",2000,[100,100,101]);
boundary("abuDhabi","commercial","Valued","first",800000,[40000,40000,40000]);
boundary("abuDhabi","civil","Valued","appeal",200000,[10000,10000,10000]);
boundary("abuDhabi","execution","Valued","execution",5000,[100,100,101]);
boundary("abuDhabi","execution","Valued","execution",150000,[3000,3000,3000]);
boundary("abuDhabi","execution","Execution objection","execution",200000,[300,300,null]);
assert.equal(check("abuDhabi","family","Ordinary","first","١١").payableNow,500);
assert.equal(check("abuDhabi","family","Ordinary","first","1.2").status,"invalid");
assert.equal(check("abuDhabi","labour","Worker","execution","").deposit,0);
assert.equal(check("abuDhabi","civil","Valued","cassation","").payableNow,5000);
assert.equal(check("abuDhabi","family","Ordinary","cassation","").payableNow,1500);
assert.equal(check("abuDhabi","family","Ordinary","review","").payableNow,800);
assert.equal(check("abuDhabi","civil","Valued","review","").payableNow,1500);
assert.equal(check("abuDhabi","civil","Valued claim • special","appeal","30000").payableNow,3500);
const conviction = check("abuDhabi","criminal","Felony","first","");
assert.deepEqual([conviction.courtFee,conviction.payableNow,conviction.deferredFee],[100,0,100]);
// Sharjah Law 8/2025 and Resolution 62/2025, Tables 2, 3, 6, 7, 8 and 10.
boundary("sharjah","civil","Valued","first",12500,[500,500,501]);
boundary("sharjah","civil","Valued","first",500000,[20000,20000,20001]);
boundary("sharjah","commercial","Valued","first",1000000,[45000,45000,45000]);
boundary("sharjah","labour","Private","first",100000,[0,0,2001]);
assert.equal(check("sharjah","labour","Private","appeal","1000000").courtFee,15000);
assert.equal(check("sharjah","civil","Valued","appeal","100000").deposit,null);
assert.equal(check("sharjah","civil","Special valued","appeal","100000").deposit,2000);
assert.equal(check("sharjah","criminal","Misdemeanour","appeal","").payableNow,575);
assert.equal(check("sharjah","execution","Cheque","execution","300000").courtFee,6000);
assert.equal(check("sharjah","execution","Monetary","execution","300000").courtFee,3000);
assert.equal(check("sharjah","execution","First debtor","execution","").payableNow,5750);
// RAK Law 16/2023, Articles 5 and 8 and items 4, 5, 73, 78, 80, 94–100.
boundary("rak","civil","Valued","first",500000,[20000,20000,30000]);
boundary("rak","commercial","Valued","first",1000000,[30000,30000,40000]);
boundary("rak","labour","Eligible","first",100000,[0,0,6001]);
boundary("rak","execution","Request to civil","execution",5000,[30,null,100]);
assert.equal(check("rak","civil","Payment order","first","1000000").payableNow,20000);
assert.equal(check("rak","civil","Partial","appeal","150000").payableNow,4500);
assert.equal(check("rak","civil","Valued","first","١٠٠").payableNow,100);
assert.equal(check("rak","petition","Travel ban","first","").payableNow,2000);
assert.equal(check("rak","civil","Reversal","review","").payableNow,25000);
assert.equal(check("rak","criminal","Felony","first","100").payableNow,null);
// Ajman Decision 2/2026, Articles 2–3 and Table 1.
boundary("ajman","rent","Eviction","first",25000,[500,500,500]);
boundary("ajman","rent","Eviction","first",500000,[10000,10000,10000]);
assert.equal(check("ajman","rent","Eviction","first","25000.50").courtFee,500.01);
assert.equal(check("ajman","rent","Rent recovery","first","100000").courtFee,3000);
assert.equal(check("ajman","rent","Unvalued","first","").courtFee,500);
assert.equal(check("ajman","rent","Payment","grievance","1200").courtFee,600);
assert.equal(check("ajman","rentAppeal","Ordinary","appeal","4000").payableNow,2000);
assert.equal(check("ajman","rentAppeal","Final-limit","appeal","4000").payableNow,3000);
assert.equal(check("ajman","rentAppeal","Committee","review","4000").payableNow,null);
assert.equal(check("ajman","rentAppeal","Committee","review","4000").deposit,2000);
assert.equal(check("ajman","rentGeneral","Copies","first","4").courtFee,8);
assert.equal(check("ajman","rentGeneral","Recuse judge","first","").payableNow,5500);
assert.equal(check("ajman","rentExecution","Non-monetary","execution","3000").courtFee,600);
assert.equal(check("ajman","rentExecution","Monetary","execution","300000").courtFee,5000);
assert.equal(check("ajman","rentExecution","Execution travel","execution","").courtFee,25);
// Dubai Article 6 rounds even a sub-fils charge up to the next dirham.
assert.equal(calculateDubaiCourtFee({caseType:"civil",stage:"first",amount:"10000.01",ordinaryProceeding:true}).courtFee,601);
assert.equal(calculateDubaiCourtFee({caseType:"unspecified",stage:"first",amount:"",ordinaryProceeding:true}).courtFee,12001);
assert.equal(calculateDubaiCourtFee({caseType:"commercial",stage:"appeal",amount:"5000",ordinaryProceeding:true}).payableNow,3500);
assert.equal(check("dubai","criminal","Infraction","appeal","").deposit,200);
assert.equal(check("dubai","criminal","Misdemeanour","appeal","").deposit,500);
assert.equal(publishedDubaiFee({caseType:"other",application:"paymentOrder",stage:"first",amount:"100000",ordinaryProceeding:true}).payableNow,null);
assert.equal(check("sharjah","rental","Rent","first","100000").courtFee,2000);
assert.equal(check("sharjah","rental","Rent","appeal","100000").courtFee,3000);
assert.equal(check("dubai","rdc","Monetary award","appeal","32000").deposit,16000);
const ad = courts.abuDhabi.find(c=>c.id==="civil")!;
const balanceIndex = ad.requests.findIndex(r=>r.en.includes("balance after"));
assert.equal(calculateScheduledFee(ad,balanceIndex,"first","100000","1500").payableNow,3500);
assert.equal(calculateScheduledFee(ad,balanceIndex,"first","1000","4000").payableNow,0);
assert.equal(calculateScheduledFee(ad,balanceIndex,"first","100000","").payableNow,null);
console.log("PASS local statutory examples, limits, timing and security");

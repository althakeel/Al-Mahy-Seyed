import { strict as assert } from "node:assert";
import { writeFileSync, readFileSync } from "node:fs";
import { popupCourts, referenceCourts } from "./reference";
import { calculateScheduledFee as quote, courts, emirates, federalUrl, type Emirate } from "./schedules";
import type { JudicialStage } from "./types";

const rows = [["Path","Emirate","Court","Request","Stage","Emirate AR","Court AR","Request AR","Stage AR",
  "Implementation","Verification","Source","Provision","Limitations"]];
let count = 0, requests = 0, stages = 0, information = 0, pending = 0;
const regions = Object.keys(referenceCourts) as Emirate[];
for (const [e,region] of regions.entries()) {
  const list = popupCourts[region];
  assert.equal(new Set(list.map(c=>c.id)).size,list.length);
  for (const [c,court] of list.entries()) {
    const ref = referenceCourts[region][c];
    if (ref) count++;
    for (const [q,request] of court.requests.entries()) {
      const scoped = !!ref?.requests[q];
      if (scoped) requests++;
      for (const [i,[key,rule]] of Object.entries(request.stages).entries()) {
        const path = scoped ? [e,c,q,i].join("/") : ["extra",region,court.id,q,key].join("/");
        const label = rule.label ?? {en:key,ar:({first:"أول درجة",appeal:"استئناف",cassation:"نقض",review:"التماس",execution:"تنفيذ",grievance:"تظلم",settlement:"تسوية"} as Record<string,string>)[key]};
        const url = rule.url ?? court.url;
        const blocked = rule.formula === "confirmation";
        if (scoped) {
          stages++;
          assert.ok(rule.label && request.en && request.ar && court.en && court.ar && label.en && label.ar,path);
          assert.ok(url.startsWith("https://") || rule.information,path);
          if (rule.information) information++;
          else if (blocked) pending++;
          const sample = quote(court,q,key as JudicialStage,"3","10000");
          if (blocked) assert.equal(sample.payableNow,null,path);
          else assert.ok(sample.status==="calculated" && Number.isFinite(sample.payableNow),path+" "+sample.reason);
        }
        rows.push([path,emirates[region].en,court.en,request.en,label.en,emirates[region].ar,court.ar,request.ar,label.ar,
          rule.information?"Information only":blocked?"Confirmation required":rule.securityOnly?"Security only":"Estimate",
          rule.information?"No reference amount":blocked?"Unresolved":rule.dubaiInput?"Dubai engine":court.verification,
          url,[rule.legislation,rule.item].filter(Boolean).join(" "),
          [rule.input?.en,rule.note?.en,rule.information?(url?"Authority reference only":"Local source needed"):blocked?"No total":rule.dubaiInput?"Subject to eligibility and security checks":rule.deposit===undefined?"Confirm security separately":"Check eligibility"].filter(Boolean).join(" • ")]);
      }
    }
  }
  for (const original of courts[region]) {
    const current = list.find(c=>c.id===original.id)!;
    assert.ok(original.requests.every(q=>current.requests.includes(q)));
  }
}
assert.deepEqual([regions.length,count,requests,stages,information],[7,73,300,743,20]);
const [civil,commercial] = referenceCourts.dubai;
assert.equal(quote(civil,0,"first","250000").courtFee,15000);
assert.equal(quote(commercial,0,"first","250000").courtFee,5000);
assert.equal(quote(civil,0,"procedure6" as JudicialStage,"").courtFee,500);
assert.equal(quote(civil,1,"execution","").courtFee,2401);
assert.equal(quote(civil,8,"procedure4" as JudicialStage,"15000").courtFee,3000);
assert.equal(quote(referenceCourts.rak[2],4,"procedure2" as JudicialStage,"").reference.includes("74"),true);
for (const region of ["ajman","fujairah","uaq"] as const) {
  const group=referenceCourts[region];
  assert.equal(group[0].url,federalUrl);
  assert.equal(quote(group[7],3,"execution","500001").courtFee,15000);
  assert.equal(quote(group[7],3,"execution","100.01").courtFee,4);
  assert.equal(quote(group[3],0,"appeal","5000","100000").courtFee,0);
  assert.equal(quote(group[3],0,"appeal","5000","100000.01").courtFee,250);
}
const csv = "\uFEFF"+rows.map(row=>row.map(cell=>'"'+cell.replace(/"/g,'""')+'"').join(",")).join("\n")+"\n";
const file = "src/lib/court-fees/COVERAGE.csv";
if (process.argv.includes("--write")) writeFileSync(file,csv);
else assert.ok(readFileSync(file,"utf8").replace(/\r\n/g,"\n")===csv,"Coverage changed. Review the affected mappings.");
console.log({count,requests,stages,information,pending,extras:rows.length-1-stages});

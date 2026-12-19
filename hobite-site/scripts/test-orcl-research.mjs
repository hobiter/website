import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import ts from "typescript";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
require.extensions[".ts"]=(m,f)=>m._compile(ts.transpileModule(readFileSync(f,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText,f);
const root="../app/research/oracle-15-year-fundamental-analysis/";
const data=require(root+"financials.json"),m=require(root+"forecastModel.ts");
assert.equal(data.annual.length,15);
assert.equal(data.quarterly.length,30);
const last=data.quarterly.at(-1);
assert.deepEqual([last.assets,last.equity,last.debt,last.liquid,last.netDebt,last.fcf],[339586,81235,134851,34738,100113,-24418]);
for(const r of [...data.annual,...data.quarterly]){
  assert.ok([r.assets,r.equity,r.debt,r.liquid,r.cash,r.investments].every(Number.isFinite));
  assert.equal(r.cash+r.investments,r.liquid);
  assert.equal(r.debt-r.liquid,r.netDebt);
}
for(const a of data.annual.filter(r=>r.fy>=2020)){
  const qs=data.quarterly.filter(r=>r.fy===a.fy);
  assert.equal(qs.length,4);
  for(const k of ["revenue","ocf","capex","fcf"])assert.ok(Math.abs(qs.reduce((s,r)=>s+r[k],0)-a[k])<=1,k+" "+a.fy);
}
for(const n of [5,10])assert.ok(Math.abs(m.model(m.cases[1],n,m.cases[1].discount,m.implied(n).growth).fair-m.price)<1e-8);
console.log("ORCL balance sheets, cash flows and reverse DCF verified.");

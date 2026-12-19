import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import ts from "typescript";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
require.extensions[".ts"]=(m,f)=>m._compile(ts.transpileModule(readFileSync(f,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText,f);
const root="../app/research/_company-research/";
const {datasets}=require(root+"data.ts"),{profiles}=require(root+"profiles.ts"),{evaluate,expectations}=require(root+"model.ts");
const expected={
 UBER:[14766,71067,27659,15664,10068,2535],
 CRWV:[3661,91481,4025,46873,4184,-7466],
 NBIS:[980.8,38744.1,12298.2,14190.8,7425.6,-7573.4],
 IREN:[228,20613,5116,9897,3522,-1602],
 CRM:[11630,110706,40963,39295,7326,1466],
 NOW:[4106,31830,13096,7524,6961,748]
};
for(const [ticker,d] of Object.entries(datasets)){
 const p=profiles[ticker],r=d.quarterly.at(-1);
 const actual=[r.revenue,r.assets,r.equity,r.debt,r.liquid,r.fcf];
 expected[ticker].forEach((v,i)=>assert.ok(Math.abs(v-actual[i])<.01,ticker+" latest "+i));
 assert.ok(d.annual.length>=4&&d.quarterly.length>=8);
 assert.equal(new Set(d.quarterly.map(q=>q.end)).size,d.quarterly.length);
 assert.equal(d.price.date,"2026-12-18");
 for(const row of [...d.annual,...d.quarterly]){
   if(row.fcf!=null)assert.ok(Math.abs(row.fcf-(row.ocf-row.capex))<.001);
   if(row.netDebt!=null)assert.ok(Math.abs(row.netDebt-(row.debt-row.liquid))<.001);
   if(row.debtCurrent!=null&&row.debtLong!=null)assert.ok(Math.abs(row.debt-(row.debtCurrent+row.debtLong))<.001);
 }
 for(const n of [5,10]){
   const x=expectations(p,d.price.close,n);
   if(x.growth!=null)assert.ok(Math.abs(evaluate(p,p.cases[1],d.price.close,n,p.cases[1].discount,x.growth).rawValue-d.price.close)<1e-5);
   for(const c of p.cases){
     const m=evaluate(p,c,d.price.close,n);
     if(m.irr!=null){
       const v=-d.price.close+m.rows.reduce((sum,_,i)=>sum+(c.dividend-m.contributions[i]+(i===n-1?m.exit:0))/(1+m.irr)**(i+1),0);
       assert.ok(Math.abs(v)<1e-5);
     }
   }
 }
 console.log(ticker,d.annual.length,d.quarterly.length,"pass");
}

import {mkdir,writeFile} from "node:fs/promises";
const cutoff="2026-12-18";
const defs=[["UBER","1543151",12,2016],["CRWV","1769628",12,2022],["NBIS","1513845",12,2022],["IREN","1878848",6,2021],["CRM","1108524",1,2012],["NOW","1373715",12,2012]];
const headers={"User-Agent":"Hobite Research contact@hobite.vercel.app"};
async function fetchText(url){const r=await fetch(url,{headers});if(!r.ok)throw Error(r.status+" "+url);return r.text();}
const json=async url=>JSON.parse(await fetchText(url));
const tags={
 revenue:["RevenueFromContractWithCustomerExcludingAssessedTax","Revenues","SalesRevenueNet","Revenue"],op:["OperatingIncomeLoss","ProfitLossFromOperatingActivities"],net:["NetIncomeLoss","ProfitLoss"],eps:["EarningsPerShareDiluted","DilutedEarningsLossPerShare"],
 ocf:["NetCashProvidedByUsedInOperatingActivities","NetCashProvidedByUsedInOperatingActivitiesContinuingOperations","CashFlowsFromUsedInOperatingActivities"],capex:["PaymentsToAcquirePropertyPlantAndEquipment","PaymentsToAcquirePropertyPlantAndEquipmentAndIntangibleAssets","PurchaseOfPropertyPlantAndEquipmentClassifiedAsInvestingActivities"],sbc:["ShareBasedCompensation","SharebasedPaymentExpense"],
 assets:["Assets"],equity:["StockholdersEquity","EquityAttributableToOwnersOfParent","Equity"],shares:["CommonStockSharesOutstanding","NumberOfSharesOutstanding"],cash:["CashAndCashEquivalentsAtCarryingValue","CashAndCashEquivalents"],
 investmentCurrent:["MarketableSecuritiesCurrent","AvailableForSaleSecuritiesDebtSecuritiesCurrent","AvailableForSaleSecuritiesCurrent","ShortTermInvestments","CurrentInvestments"],
 investmentLong:["AvailableForSaleSecuritiesDebtSecuritiesNoncurrent","MarketableSecuritiesNoncurrent","AvailableForSaleSecuritiesNoncurrent"],
 strategic:["OtherLongTermInvestments","EquitySecuritiesFVNINoncurrent","EquitySecuritiesWithoutReadilyDeterminableFairValueAmount"],
 debtCurrent:["NotesPayableCurrent","DebtCurrent","ShortTermBorrowings","LongTermDebtCurrent","CurrentBorrowings","ConvertibleDebtCurrent","ConvertibleNotesPayableCurrent"],debtLong:["LongTermDebtNoncurrent","LongTermNotesAndLoans","LongTermNotesPayable","NoncurrentBorrowings","ConvertibleLongTermNotesPayable"],
 debtCombined:["DebtLongtermAndShorttermCombinedAmount","DebtAndCapitalLeaseObligations","LongTermDebt","ConvertibleNotesPayable"],
 lease:["OperatingLeaseLiability"],leaseC:["OperatingLeaseLiabilityCurrent"],leaseL:["OperatingLeaseLiabilityNoncurrent"],financeLease:["FinanceLeaseLiability"],preferred:["PreferredStockValue"],interest:["InterestExpense","InterestAndDebtExpense","FinanceCosts"]
};
const flow=new Set(["revenue","op","net","eps","ocf","capex","sbc","interest"]);
const ytd=new Set(["ocf","capex","sbc"]);
const forms=new Set(["10-K","10-Q","20-F","6-K","S-1","S-1/A","424B4","F-1","F-1/A"]);
const sum=(a,b)=>a==null||b==null?null:a+b;
const diff=(a,b)=>a==null||b==null?null:a-b;
const endFor=(fy,fm,q)=>new Date(Date.UTC(fy,fm-(4-q)*3,0)).toISOString().slice(0,10);
const root=new URL("../app/research/_company-research/",import.meta.url);
await mkdir(root,{recursive:true});
function derived(r){
 r.fcf=diff(r.ocf,r.capex);
 r.debt=sum(r.debtCurrent,r.debtLong)??r.debtCombined;
 r.liquid=r.cash==null||r.investmentCurrent==null?null:r.cash+r.investmentCurrent+(r.investmentLong??0);
 r.netDebt=diff(r.debt,r.liquid);
 r.lease=r.lease??sum(r.leaseC,r.leaseL);
 return r;
}
const sec="https://data.sec.gov";
async function company([ticker,id,fm,start]){
 const cik=id.padStart(10,"0");
 const [sub,raw]=await Promise.all([json(sec+"/submissions/CIK"+cik+".json"),json(sec+"/api/xbrl/companyfacts/CIK"+cik+".json")]);
 const inventory=[];
 function collect(f){f.accessionNumber.forEach((a,i)=>{if(f.filingDate[i]<=cutoff&&forms.has(f.form[i]))inventory.push({accession:a,form:f.form[i],end:f.reportDate[i],filed:f.filingDate[i],url:"https://www.sec.gov/Archives/edgar/data/"+id+"/"+a.replaceAll("-","")+"/"+f.primaryDocument[i]});});}
 collect(sub.filings.recent);for(const f of sub.filings.files)collect(await json(sec+"/submissions/"+f.name));
 const annual=[],quarterly=[];
 const last=Object.values(raw.facts["us-gaap"]?.Assets?.units??{}).flat().filter(x=>x.filed<=cutoff&&!x.start).sort((a,b)=>b.end.localeCompare(a.end))[0]?.end;
 function fact(key,end,days,annualOnly=false){
  const unit=key==="eps"?"USD/shares":key==="shares"?"shares":"USD";
  for(const ns of ["us-gaap","ifrs-full"]){
   const g=raw.facts[ns]??{};
   const hits=tags[key].flatMap((tag,priority)=>(g[tag]?.units[unit]??[]).filter(r=>r.end===end&&r.filed<=cutoff&&forms.has(r.form)&&(!annualOnly||["10-K","20-F","S-1","S-1/A","424B4","F-1","F-1/A"].includes(r.form))&&(days? r.start&&Math.abs((Date.parse(r.end)-Date.parse(r.start))/86400000-days)<=8:!r.start)).map(r=>({...r,tag,priority})));
   // Use post-reorganization continuing operations for Nebius and GAAP restatements for IREN where available.
   hits.sort((a,b)=>ticker==="NBIS"?b.filed.localeCompare(a.filed)||a.priority-b.priority:a.filed.localeCompare(b.filed)||a.priority-b.priority);
   const r=hits[0];
   if(r){let v=r.val/(key==="eps"?1:1e6);if(ticker==="NOW"&&r.filed<"2025-12-17")v*=key==="eps"?.2:key==="shares"?5:1;return {v,tag:r.tag,accession:r.accn,filed:r.filed,ns};}
  }return null;
 }
 function row(fy,q,end,prev){
  const facts={};const annual=q===0;
  for(const key of Object.keys(tags)){
   const d=flow.has(key)?annual?365:ytd.has(key)?q*91:91:0;
   let x=fact(key,end,d,annual);
   if(!x&&annual)x=fact(key,end,d);
   if(!annual&&q>1&&ytd.has(key)){const before=fact(key,prev,(q-1)*91);x=x&&before?{...x,v:x.v-before.v,previous:before}:null;}
   if(q===4&&flow.has(key)&&key!=="eps"){
    const a=annualRows(fy,key),prior=quarterly.filter(r=>r.fy===fy&&r.q<4).map(r=>r.facts[key]);
    if(a&&prior.length===3&&prior.every(Boolean))x={...a,v:a.v-prior.reduce((s,p)=>s+p.v,0),components:prior};
   }
   facts[key]=x;
  }
  const v=Object.fromEntries(Object.keys(tags).map(k=>[k,facts[k]?.v??null]));
   if(ticker==="NOW"&&v.debtLong==null&&v.debtCombined!=null&&v.debtCurrent!=null){v.debtLong=v.debtCombined;facts.debtLong=facts.debtCombined;}
  const source=inventory.find(f=>f.accession===facts.assets?.accession)?.url??"https://www.sec.gov/edgar/browse/?CIK="+id;
  return derived({fy,q,end,...v,source,facts,basis:facts.assets?.ns??"us-gaap"});
 }
 function annualRows(fy,key){return annual.find(r=>r.fy===fy)?.facts[key];}
 for(let fy=start;fy<=2027;fy++){
  const end=endFor(fy,fm,4);if(end<=cutoff&&fact("revenue",end,365)&&fact("assets",end,0))annual.push(row(fy,0,end));
 }
 for(let fy=Math.max(start,2020);fy<=2027;fy++){
  for(let q=1;q<=4;q++){const end=endFor(fy,fm,q);if(end<=cutoff&&fact("assets",end,0)&& (fact("revenue",end,91)||q===4&&annual.some(r=>r.fy===fy)))quarterly.push(row(fy,q,end,endFor(fy,fm,q-1)));}
 }
 // CRWV tags split recourse and nonrecourse debt; source directly from inline filings.
  if(ticker==="CRWV"){
  const urls=[...new Set([...annual,...quarterly].map(r=>r.source))];
  for(const url of urls.filter(u=>u.includes("/Archives/"))){
   const s=await fetchText(url);
   const contexts=new Map([...s.matchAll(/<xbrli:context\b[^>]*id=["']([^"']+)["'][^>]*>([\s\S]*?)<\/xbrli:context>/gi)].filter(m=>!m[2].includes("explicitMember")&&!m[2].includes("typedMember")).map(m=>[m[1],m[2].match(/<xbrli:instant>([^<]+)/i)?.[1]]));
   const parsed=new Map();
   for(const m of s.matchAll(/<ix:nonfraction\b([^>]*)>([\s\S]*?)<\/ix:nonfraction>/gi)){
    const name=m[1].match(/\bname=["']([^"']+)/i)?.[1],ctx=m[1].match(/\bcontextref=["']([^"']+)/i)?.[1],end=contexts.get(ctx);
    const val=Number(m[2].replace(/<[^>]+>/g,"").replace(/,/g,"").trim());const scale=Number(m[1].match(/\bscale=["']([^"']+)/i)?.[1]??0);
    if(end&&Number.isFinite(val)&&name)parsed.set(end+"|"+name.toLowerCase(),val*10**scale/1e6);
   }
   for(const r of [...annual,...quarterly].filter(x=>x.source===url)){
    const get=k=>parsed.get(r.end+"|crwv:"+k);
    for(const [key,k1,k2] of [["debtCurrent","recoursedebtcurrent","nonrecoursedebtcurrent"],["debtLong","recoursedebtnoncurrent","nonrecoursedebtnoncurrent"]]){
     const a=get(k1),b=get(k2);if(a!=null&&b!=null){r[key]=a+b;r.facts[key]={v:a+b,tag:k1+" + "+k2,url};}
    }
    derived(r);
   }
  }
 }
 const set=(r,patch,url)=>{if(!r)return;for(const [k,v] of Object.entries(patch)){r[k]=v;r.facts[k]={v,tag:"Reported financial statement",url};}derived(r);};
 if(ticker==="UBER"){
   const url="https://www.sec.gov/Archives/edgar/data/1543151/000154315121000014/uber-20201231.htm";
   const prior=[[2016,3338,-3023,-370,-.90,128,15713,-4596,6241,3087],[2017,7402,-4080,-4033,-9.46,137,15426,-8557,4393,3048]];
   for(const [fy,revenue,op,net,eps,sbc,assets,equity,cash,debtLong] of prior){
     const r={...Object.fromEntries(Object.keys(tags).map(k=>[k,null])),fy,q:0,end:fy+"-12-31",source:url,facts:{},basis:"us-gaap (unaudited selected data)"};
     set(r,{revenue,op,net,eps,sbc,assets,equity,cash,debtLong,investmentCurrent:0},url);
     annual.push(r);
   }
   annual.sort((a,b)=>a.fy-b.fy);
   const q4=quarterly.find(r=>r.end==="2025-12-31"&&r.q===4);
   set(q4,{eps:.14},"https://investor.uber.com/news-events/news/press-release-details/2026/Uber-Announces-Results-for-Fourth-Quarter-and-Full-Year-2025/");
   set(quarterly.find(r=>r.end==="2026-03-31"),{debtCombined:10514},"https://www.sec.gov/Archives/edgar/data/1543151/000154315126000022/uber-20260331.htm");
 }
 if(ticker==="CRWV"){
  const old=(await import("../app/research/coreweave-complete-fundamental-analysis/secData.ts")).ANNUAL;
  for(const a of old.filter(r=>r.fy<2024)){
   const r={...Object.fromEntries(Object.keys(tags).map(k=>[k,null])),fy:a.fy,q:0,end:a.end,source:a.source,facts:{},basis:"us-gaap"};
   const map={revenue:"revenue",op:"operatingIncome",net:"netIncome",eps:"eps",ocf:"ocf",capex:"capex",sbc:"sbc",assets:"assets",equity:"equity",cash:"cash"};
   for(const [k,v] of Object.entries(map))if(a.p[v]?.value!=null)set(r,{[k]:a.p[v].value},a.p[v].source??a.source);
   annual.push(derived(r));
  }
  annual.sort((a,b)=>a.fy-b.fy);
  set(annual.find(r=>r.fy===2023),{assets:4976.975,cash:217.147,investmentCurrent:0,debtCurrent:171.865,debtLong:1351.389},"https://www.sec.gov/Archives/edgar/data/1769628/000119312525067651/d899798d424b4.htm");
  set(quarterly.at(-1),{shares:554.415098},"https://www.sec.gov/Archives/edgar/data/1769628/000162828026077548/coreweave-finalprosupp.htm");
  const q4Source="https://www.sec.gov/Archives/edgar/data/1769628/000176962826000094/coreweave4q25earningspress.htm";
  set(quarterly.find(r=>r.end==="2024-12-31"),{revenue:747,net:-51,eps:-.34},q4Source);
  set(quarterly.find(r=>r.end==="2025-12-31"),{eps:-.89},q4Source);
 }
 if(ticker==="IREN"){
  const url="https://www.sec.gov/Archives/edgar/data/1878848/000187884826000066/iren-20260930.htm";
  set(quarterly.at(-1),{revenue:228,shares:406.865943,investmentCurrent:0},url);
  for(const r of [...annual,...quarterly].filter(r=>r.end==="2026-06-30"))set(r,{shares:380.193608,investmentCurrent:0},url);
 }
 if(ticker==="NBIS"){
  const base="https://www.sec.gov/Archives/edgar/data/1513845/";
  const supplemental=[
   ["2024-12-31","000110465926013946/tm266173d1_ex99-1.htm",3548.6,3253.7,2434.7,6.1,0,90.7,35.2,-136.5,-133.2,null,-74.6,417.5,40.5,235.7536],
   ["2025-03-31","000110465925050975/tm2515580d1_ex99-1.htm",3436.5,3161.3,1447,6.2,0,90.7,50.9,-120.3,-113.5,-.44,-197.5,543.9,17.5,null],
   ["2025-06-30","000110465925075028/tm2522866d1_ex99-1.htm",5096.6,3775.5,1679.3,8,978.2,835.1,105.1,-111.2,584.4,2.05,-171.6,510.6,14.7,null],
   ["2025-09-30","000110465925109806/tm2530882d1_ex99-1.htm",10102.2,4810.8,4794.8,16,4090.8,835.1,146.1,-130.2,-119.6,-.50,-80.6,955.5,26.1,null],
   ["2025-12-31","000110465926013946/tm266173d1_ex99-1.htm",12430.6,4594,3678.1,24.5,4103.2,836.6,227.7,-234.5,-249.6,null,834.3,2056,24.9,253.016971],
   ["2026-03-31","000110465926059872/tm2614392d1_ex99-1.htm",22303.3,7240.9,9298.2,18.4,8432,1614.1,399,-128,621.2,2.11,2258,2472.9,35.3,null],
   ["2026-06-30","000110465926094568/tm2622968d1_ex99-1.htm",27961.5,10339.5,8042.1,46.7,8499,1606.7,582.3,-175.9,-190.4,-.68,2246.1,5657.4,102.5,null],
   ["2026-09-30","000110465926126008/tm2629571d1_ex99-1.htm",38744.1,12298.2,7425.6,187.5,14003.3,1603.9,980.8,50.4,-37.5,-.13,-273,7300.4,58.7,292.902405]
  ];
  for(const [end,file,assets,equity,cash,debtCurrent,debtLong,strategic,revenue,op,net,eps,ocf,capex,sbc,shares] of supplemental){
   const fy=Number(end.slice(0,4)),q=Number(end.slice(5,7))/3,url=base+file;
   let r=quarterly.find(x=>x.end===end);
   if(!r){r={...Object.fromEntries(Object.keys(tags).map(k=>[k,null])),fy,q,end,source:url,facts:{},basis:"us-gaap"};quarterly.push(r);}
   set(r,{assets,equity,cash,debtCurrent,debtLong,strategic,revenue,op,net,eps,ocf,capex,sbc,shares,investmentCurrent:0},url);
   r.source=url;
   if(end==="2025-03-31"){const revised=base+"000110465926059872/tm2614392d1_ex99-1.htm";set(r,{revenue,op,net,eps,ocf,capex,sbc},revised);}
  }
  quarterly.sort((a,b)=>a.end.localeCompare(b.end));
  // No pre-reorganization balance-sheet comparison: historical Yandex assets are not Nebius AI assets.
  for(const r of annual.filter(r=>r.fy<2024)){
   for(const k of ["assets","equity","cash","investmentCurrent","investmentLong","strategic","debtCurrent","debtLong","debtCombined","shares","lease","financeLease"])r[k]=null;
   for(const k of ["ocf","capex","sbc","net","eps"])r[k]=null;
   derived(r);
  }
  for(let i=quarterly.length-1;i>=0;i--)if(quarterly[i].fy<2024)quarterly.splice(i,1);
  set(annual.find(r=>r.fy===2024),{debtCurrent:6.1,debtLong:0},base+"000110465925075028/tm2522866d1_ex99-1.htm");
  for(const r of annual.filter(r=>r.fy>=2024))set(r,{investmentCurrent:0},r.source);
 }
 const priceSource="https://query1.finance.yahoo.com/v8/finance/chart/"+ticker+"?period1=1325376000&period2="+(Date.parse(cutoff)/1000+86400)+"&interval=1d";
 const chart=(await json(priceSource)).chart.result[0];
 const prices=chart.timestamp.map((ts,i)=>({date:new Date(ts*1000).toISOString().slice(0,10),close:chart.indicators.quote[0].close[i]})).filter(p=>p.close>0&&p.date<=cutoff);
 const history=annual.map(r=>{const p=prices.filter(p=>p.date<=r.end).at(-1);return {fy:r.fy,date:p?.date??null,close:p?.close??null,marketCap:p&&r.shares?p.close*r.shares:null};});
 const out={ticker,cutoff,annual,quarterly,filings:inventory.filter(f=>["10-K","10-Q","20-F","6-K","S-1","F-1","424B4"].includes(f.form)).sort((a,b)=>b.filed.localeCompare(a.filed)),priceSource,price:prices.at(-1),history};
 await writeFile(new URL(ticker+".json",root),JSON.stringify(out,null,2)+"\n");
 console.log(ticker,annual.length,quarterly.length,last,prices.at(-1));
}
for(const def of defs)await company(def);

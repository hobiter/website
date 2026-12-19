import { writeFile } from "node:fs/promises";
const cutoff = "2026-12-18";
const root = new URL("../app/research/oracle-15-year-fundamental-analysis/", import.meta.url);
const headers = {"User-Agent":"Hobite Research contact@hobite.vercel.app"};
async function json(url){const r=await fetch(url,{headers});if(!r.ok)throw Error(r.status+" "+url);return r.json();}
const cik="0001341439";
const sec="https://data.sec.gov";
const sub=await json(sec+"/submissions/CIK"+cik+".json");
const inventory=[];
function collect(f){f.accessionNumber.forEach((a,i)=>{if(f.filingDate[i]<=cutoff&&["10-K","10-Q","8-K"].includes(f.form[i]))inventory.push({accession:a,form:f.form[i],end:f.reportDate[i],filed:f.filingDate[i],url:"https://www.sec.gov/Archives/edgar/data/1341439/"+a.replaceAll("-","")+"/"+f.primaryDocument[i]});});}
collect(sub.filings.recent);
for(const f of sub.filings.files)collect(await json(sec+"/submissions/"+f.name));
const gaap=(await json(sec+"/api/xbrl/companyfacts/CIK"+cik+".json")).facts["us-gaap"];
const tags={
 revenue:["RevenueFromContractWithCustomerExcludingAssessedTax","SalesRevenueNet","Revenues"],
 op:["OperatingIncomeLoss"], net:["NetIncomeLoss"], eps:["EarningsPerShareDiluted"],
 ocf:["NetCashProvidedByUsedInOperatingActivities","NetCashProvidedByUsedInOperatingActivitiesContinuingOperations"], capex:["PaymentsToAcquirePropertyPlantAndEquipment"],
 sbc:["ShareBasedCompensation"], assets:["Assets"], equity:["StockholdersEquity"],
 shares:["CommonStockSharesOutstanding"], cash:["CashAndCashEquivalentsAtCarryingValue"],
 investments:["AvailableForSaleSecuritiesDebtSecuritiesCurrent","AvailableForSaleSecuritiesCurrent","ShortTermInvestments","MarketableSecuritiesCurrent"],
 debtCurrent:["NotesPayableCurrent","DebtCurrent","LongTermDebtCurrent"],
 debtLong:["LongTermNotesAndLoans","LongTermNotesPayable","LongTermDebtNoncurrent"],
 debtCombined:["DebtLongtermAndShorttermCombinedAmount","DebtAndCapitalLeaseObligations"],
 operatingLease:["OperatingLeaseLiability"], financeLease:["FinanceLeaseLiability"],
 liabilities:["Liabilities"], interest:["InterestExpense","InterestAndDebtExpense"],
 preferred:["PreferredStockValue"],
 dividends:["PaymentsOfDividendsCommonStock","PaymentsOfDividends"]
};
const flows=["revenue","op","net","eps","ocf","capex","sbc","interest","dividends"];
const q4EPS={
 2020:[.99,"https://www.oracle.com/corporate/pressrelease/q4fy20-061620.html"],
 2021:[1.37,"https://www.oracle.com/news/announcement/q4fy21-earnings-release-2021-06-15/"],
 2022:[1.16,"https://www.oracle.com/news/announcement/q4fy22-earnings-release-2022-06-13/"],
 2023:[1.19,"https://www.oracle.com/news/announcement/q4fy23-earnings-release-2023-06-12/"],
 2024:[1.11,"https://www.oracle.com/news/announcement/q4fy24-earnings-release-2024-06-11/"],
 2025:[1.19,"https://investor.oracle.com/investor-news/news-details/2025/Oracle-Announces-Fiscal-2025-Fourth-Quarter-and-Fiscal-Full-Year-Financial-Results/default.aspx"],
 2026:[1.45,"https://investor.oracle.com/investor-news/news-details/2026/Oracle-Announces-Record-Q4-and-FY-2026-Results-Driven-by-Cloud-Infrastructure--Cloud-Applications/default.aspx"]
};
const sum=(a,b)=>a==null||b==null?null:a+b;
const diff=(a,b)=>a==null||b==null?null:a-b;
function fact(key,end,days,form){
 const unit=key==="eps"?"USD/shares":key==="shares"?"shares":"USD";
 const matches=tags[key].flatMap((tag,priority)=>(gaap[tag]?.units[unit]??[]).filter(r=>r.end===end&&r.filed<=cutoff&&["10-K","10-Q"].includes(r.form)&&(!form||r.form===form)&&(days? r.start&&Math.abs((Date.parse(r.end)-Date.parse(r.start))/86400000-days)<=12:!r.start)).map(r=>({...r,tag,priority})));
 // Prefer the original filing to avoid mixing subsequent comparative revisions.
 matches.sort((a,b)=>a.filed.localeCompare(b.filed)||a.priority-b.priority);
 const r=matches[0];return r?{v:r.val/(key==="eps"?1:1e6),tag:r.tag,accession:r.accn,filed:r.filed}:null;
}
function row(fy,q,end,previous){
 const annual=q===0, days=annual?365:91, form=annual?"10-K":q===4?undefined:"10-Q";
 const facts={};
 for(const key of Object.keys(tags)){
  const isFlow=flows.includes(key);
  const ytd=["ocf","capex","sbc","dividends"].includes(key);
  let v=fact(key,end,isFlow?(ytd&&!annual?q*91:days):0,form);
  if(!v&&form)v=fact(key,end,isFlow?(ytd&&!annual?q*91:days):0);
  if(ytd&&!annual&&q>1){const prior=fact(key,previous,(q-1)*91);v=v&&prior?{...v,v:v.v-prior.v,previous:prior}:null;}
  if(q===4&&isFlow&&key!=="eps"){
   const full=fact(key,end,365,"10-K");
   const prior=quarterly.filter(r=>r.fy===fy&&r.q<4).map(r=>r.facts[key]);
   v=full&&prior.length===3&&prior.every(Boolean)?{...full,v:full.v-prior.reduce((s,r)=>s+r.v,0),components:prior}:null;
  }
  if(q===4&&key==="eps"&&q4EPS[fy])v={v:q4EPS[fy][0],tag:"GAAP diluted EPS, company release",url:q4EPS[fy][1]};
  facts[key]=v;
 }
 const get=k=>facts[k]?.v??null;
 const data=Object.fromEntries(Object.keys(tags).map(k=>[k,get(k)]));
 const debt=sum(data.debtCurrent,data.debtLong)??data.debtCombined;
 const liquid=sum(data.cash,data.investments);
 const source=inventory.find(f=>f.accession===facts.assets?.accession)?.url??"https://www.sec.gov/edgar/browse/?CIK=1341439";
 return {fy,q,end,...data,debt,liquid,netDebt:diff(debt,liquid),fcf:diff(data.ocf,data.capex),source,facts};
}
const annual=[],quarterly=[];
for(let fy=2012;fy<=2026;fy++)annual.push(row(fy,0,fy+"-05-31"));
for(let fy=2020;fy<=2027;fy++){
 const ends=[(fy-1)+"-08-31",(fy-1)+"-11-30",fy+"-02-"+(new Date(Date.UTC(fy,2,0)).getUTCDate()),fy+"-05-31"];
 ends.forEach((end,i)=>{if(end<=cutoff&&fact("assets",end,0))quarterly.push(row(fy,i+1,end,ends[i-1]));});
}
const priceSource="https://query1.finance.yahoo.com/v8/finance/chart/ORCL?period1=1325376000&period2="+(Date.parse(cutoff)/1000+86400)+"&interval=1d";
const chart=(await json(priceSource)).chart.result[0];
const prices=chart.timestamp.map((ts,i)=>({date:new Date(ts*1000).toISOString().slice(0,10),close:chart.indicators.quote[0].close[i]})).filter(p=>p.close>0&&p.date<=cutoff);
const history=annual.map(r=>{const p=prices.filter(p=>p.date<=r.end).at(-1);return {fy:r.fy,...p,marketCap:p&&r.shares?p.close*r.shares:null};});
const filings=inventory.filter(f=>["10-K","10-Q"].includes(f.form)).sort((a,b)=>b.filed.localeCompare(a.filed));
await writeFile(new URL("financials.json",root),JSON.stringify({cutoff,annual,quarterly,filings,priceSource,price:prices.at(-1),history},null,2)+"\n");
console.log({annual:annual.length,quarterly:quarterly.length,latest:quarterly.at(-1)?.end,price:prices.at(-1)});

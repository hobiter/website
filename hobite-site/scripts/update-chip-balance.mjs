import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('../app/research/_chip-trends/',import.meta.url);
const read=async name=>JSON.parse(await readFile(new URL(name,root),'utf8'));
const history=await read('history.json'),quarters=await read('quarters.json'),issuer=await read('issuerBalance.json');
const ids={NVDA:'1045810',TSM:'1046179',AMD:'2488',AVGO:'1730168',ASML:'937966',AMAT:'6951',LRCX:'707549',ARM:'1973239'};
const tags={assets:['Assets'],equity:['StockholdersEquity','EquityAttributableToOwnersOfParent','StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest','Equity'],cash:['CashAndCashEquivalentsAtCarryingValue','CashAndCashEquivalents'],investments:['ShortTermInvestments','MarketableSecuritiesCurrent','DebtSecuritiesCurrent','AvailableForSaleSecuritiesDebtSecuritiesCurrent','AvailableForSaleSecuritiesCurrent','CurrentInvestments'],longInvestments:['LongTermInvestments','AvailableForSaleSecuritiesDebtSecuritiesNoncurrent','MarketableSecuritiesNoncurrent'],currentDebt:['DebtCurrent','LongTermDebtCurrent','ShortTermBorrowings','CurrentBorrowings','LongTermDebtAndCapitalLeaseObligationsCurrent'],longDebt:['LongTermDebtNoncurrent','NoncurrentBorrowings','LongTermDebtAndCapitalLeaseObligations'],combinedDebt:['LongTermDebt','DebtLongtermAndShorttermCombinedAmount','DebtAndCapitalLeaseObligations'],leases:['OperatingLeaseLiability'],sbc:['ShareBasedCompensation','SharebasedPaymentExpense']};
const cutoff='2026-12-18';
const out={};
for(const [ticker,id] of Object.entries(ids)){
 const currency=history[ticker][0].currency;
 const load=async cik=>{const r=await fetch('https://data.sec.gov/api/xbrl/companyfacts/CIK'+cik.padStart(10,'0')+'.json',{headers:{'User-Agent':'Hobite Research contact@hobite.vercel.app'}});if(!r.ok)throw Error(r.status);return (await r.json()).facts;};
 const raw=await load(id),old=ticker==='AVGO'?await load('1649338'):null;
 function fact(key,end,annual){
  for(const [cid,group] of [[id,raw],['1649338',old]]){if(!group)continue;for(const tag of tags[key]){
   const hits=Object.values(group).flatMap(ns=>ns[tag]?.units[currency]??[]).filter(x=>x.end===end&&x.filed<=cutoff&&(key==='sbc'?annual&&x.start&&Math.abs((Date.parse(end)-Date.parse(x.start))/86400000-365)<9:!x.start)).sort((a,b)=>a.filed.localeCompare(b.filed));
   const x=hits[0];if(x)return {value:x.val/1e9,tag,source:`https://www.sec.gov/Archives/edgar/data/${cid}/${x.accn.replaceAll('-','')}/${x.accn}-index.htm`};
  }}return null;
 }
 function row(end,fy,q){
  const evidence=Object.fromEntries(Object.keys(tags).map(k=>[k,fact(k,end,q===0)]));
  if(ticker==='TSM'){
   function combine(key,groups){
    const facts=groups.map(group=>{for(const tag of group){const hit=raw['ifrs-full']?.[tag]?.units.TWD?.filter(x=>x.end===end&&!x.start&&x.filed<=cutoff).sort((a,b)=>a.filed.localeCompare(b.filed))[0];if(hit)return {value:hit.val/1e9,tag,source:`https://www.sec.gov/Archives/edgar/data/${id}/${hit.accn.replaceAll('-','')}/${hit.accn}-index.htm`};}return null;});
    if(facts.every(Boolean))evidence[key]={value:facts.reduce((s,f)=>s+f.value,0),tag:facts.map(f=>f.tag).join(' + '),source:facts[0].source};
   }
   combine('investments',[['CurrentFinancialAssetsAtAmortisedCost'],['CurrentFinancialAssetsAtFairValueThroughOtherComprehensiveIncome','CurrentFinancialAssetsMeasuredAtFairValueThroughOtherComprehensiveIncome'],['CurrentFinancialAssetsAtFairValueThroughProfitOrLoss','CurrentFinancialAssetsAtFairValueThroughProfitOrLossMandatorilyMeasuredAtFairValue']]);
   combine('longInvestments',[['NoncurrentFinancialAssetsAtAmortisedCost'],['NoncurrentFinancialAssetsMeasuredAtFairValueThroughOtherComprehensiveIncome'],['NoncurrentFinancialAssetsAtFairValueThroughProfitOrLossMandatorilyMeasuredAtFairValue']]);
   combine('currentDebt',[['CurrentBondsIssuedAndCurrentPortionOfNoncurrentBondsIssued'],['CurrentPortionOfLongtermBorrowings']]);
   combine('longDebt',[['NoncurrentPortionOfNoncurrentBondsIssued'],['LongtermBorrowings']]);
  }
  Object.assign(evidence,issuer[ticker]?.[end]??{});
  if(ticker==='TSM'&&end==='2015-12-31')for(const [key,value] of Object.entries({assets:1657.3974,equity:1194.0077,investments:23.4719,longInvestments:10.9018,currentDebt:62.9916,longDebt:191.9976}))evidence[key]={value,tag:'2015 audited IFRS consolidated balance sheet; current investments FVPL + AFS + HTM; noncurrent AFS + HTM; debt short loans + current portion and bonds + bank loans',source:'https://investor.tsmc.com/sites/ir/sec-filings/20F-2015.pdf'};
  if(ticker==='ASML'){
   const h1={
    '2022-07-03':[.0256,4.3853,'https://www.sec.gov/Archives/edgar/data/937966/000093796622000019/statutoryinterimreport2022.htm'],
    '2023-07-02':[.7479,4.5178,'https://www.sec.gov/Archives/edgar/data/937966/000093796623000026/asmlstatutoryinterimrepo.htm'],
    '2024-06-30':[.0001,4.6082,'https://www.sec.gov/Archives/edgar/data/937966/000093796624000019/asmlstatutoryinterimrepo.htm'],
    '2025-06-29':[1.0069,3.6989,'https://www.sec.gov/Archives/edgar/data/937966/000162828025034992/statutoryinterimreport20.htm'],
    '2026-06-28':[1.7353,1.9844,'https://www.sec.gov/Archives/edgar/data/937966/000162828026048235/statutoryinterimreport20.htm']
   }[end];
   if(h1){evidence.currentDebt={value:h1[0],tag:'IFRS statutory interim carrying value: current debt',source:h1[2]};evidence.longDebt={value:h1[1],tag:'IFRS statutory interim carrying value: noncurrent debt',source:h1[2]};}
  }
  if(ticker==='AMAT'&&end==='2026-10-25')evidence.currentDebt={value:1.299,tag:'Balance-sheet short-term debt (carrying value)',source:'https://www.sec.gov/Archives/edgar/data/6951/000162828026078645/amat-20261025.htm'};
  if(ticker==='NVDA'&&['2026-10-25','2026-01-25'].includes(end)){
   const current=end==='2026-10-25';const source='https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm';
   evidence.investments={value:current?68.642:51.951,tag:'Balance-sheet marketable debt and equity securities',source};
   evidence.longInvestments={value:current?65.528:22.251,tag:'Non-marketable securities; not assumed liquid',source};
  }
  if(ticker==='LRCX'&&['2026-09-27','2026-06-28'].includes(end))evidence.investments={value:0,tag:'No separate current investments in balance sheet',source:'https://www.sec.gov/Archives/edgar/data/707549/000070754926000054/lrcx-20260927.htm'};
  const v=Object.fromEntries(Object.entries(evidence).map(([k,x])=>[k,x?.value??null]));
  const debt=v.currentDebt!=null&&v.longDebt!=null?v.currentDebt+v.longDebt:v.combinedDebt;
  const liquid=v.cash!=null&&v.investments!=null?v.cash+v.investments:null;
  const cashAndInvestments=liquid!=null&&v.longInvestments!=null?liquid+v.longInvestments:null;
  return {end,fy,q,...v,debt,liquid,cashAndInvestments,netDebt:debt!=null&&liquid!=null?debt-liquid:null,evidence};
 }
 out[ticker]={currency,annual:history[ticker].map(r=>row(r.end,r.year,0)),quarterly:quarters[ticker].map(r=>row(r.end,r.fiscalYear,r.quarter))};
 console.log(ticker,out[ticker].annual.length,out[ticker].quarterly.length,JSON.stringify(out[ticker].quarterly.at(-1), (k,v)=>k==='evidence'?undefined:v));
}
await writeFile(new URL('balance.json',root),JSON.stringify(out,null,2)+'\n');

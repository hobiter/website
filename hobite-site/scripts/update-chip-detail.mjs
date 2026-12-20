import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('../app/research/_chip-trends/',import.meta.url);
const read=async n=>JSON.parse(await readFile(new URL(n,root),'utf8'));
const history=await read('history.json'),quarters=await read('quarters.json'),issuer=await read('issuerDetail.json'),q4Detail=await read('q4Detail.json');
const ids={NVDA:'1045810',TSM:'1046179',AMD:'2488',AVGO:'1730168',ASML:'937966',AMAT:'6951',LRCX:'707549',ARM:'1973239'};
const cutoff='2026-12-18';
const ua={'User-Agent':'Hobite Research research@hobite.capital'};
async function json(url){const r=await fetch(url,{headers:ua});if(!r.ok)throw Error(`${r.status} ${url}`);return r.json();}
const tags={gross:['GrossProfit'],op:['OperatingIncomeLoss','ProfitLossFromOperatingActivities'],net:['NetIncomeLoss','ProfitLossAttributableToOwnersOfParent','ProfitLoss'],rd:['ResearchAndDevelopmentExpense','ResearchAndDevelopmentExpenseExcludingAcquiredInProcessCost'],sbc:['ShareBasedCompensation','AdjustmentsForSharebasedPayments'],buyback:['PaymentsForRepurchaseOfCommonStock','PaymentsForRepurchaseOfEquity'],dividends:['PaymentsOfDividendsCommonStock','PaymentsOfDividends','DividendsPaidClassifiedAsFinancingActivities'],issuance:['ProceedsFromIssuanceOfCommonStock','ProceedsFromStockOptionsExercised'],outstanding:['CommonStockSharesOutstanding','EntityCommonStockSharesOutstanding','NumberOfSharesOutstanding'],basic:['WeightedAverageNumberOfSharesOutstandingBasic','WeightedAverageNumberOfShareOutstandingBasicAndDiluted','WeightedAverageShares'],diluted:['WeightedAverageNumberOfDilutedSharesOutstanding','WeightedAverageNumberOfShareOutstandingBasicAndDiluted','AdjustedWeightedAverageShares'],float:[]};
const shareKeys=new Set(['outstanding','basic','diluted','float']);
const cumulative=new Set(['sbc','buyback','dividends','issuance']);
const splits={NVDA:[['2021-07-20',4],['2024-06-10',10]],AVGO:[['2024-07-15',10]],LRCX:[['2024-10-03',10]]};
const factor=(ticker,date)=> (splits[ticker]??[]).filter(([d])=>date<d).reduce((s,[,n])=>s*n,1);
const out={};
for(const [ticker,id] of Object.entries(ids)){
 const currency=history[ticker][0].currency, symbol=ticker==='ASML'?'ASML.AS':ticker;
 const fetchFacts=async cik=>(await json('https://data.sec.gov/api/xbrl/companyfacts/CIK'+cik.padStart(10,'0')+'.json')).facts;
 const groups=[[id,await fetchFacts(id)]];if(ticker==='AVGO')groups.push(['1649338',await fetchFacts('1649338')]);
 const quoteUrl=`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?period1=1388534400&period2=${Date.parse(cutoff)/1000+86400}&interval=1d`;
 const chart=(await json(quoteUrl)).chart.result[0];
 const prices=chart.timestamp.map((ts,i)=>({date:new Date(ts*1000).toISOString().slice(0,10),close:chart.indicators.quote[0].close[i]})).filter(p=>p.date<=cutoff&&p.close>0);
 const priceAt=end=>prices.filter(p=>p.date<=end).at(-1)??null;
 let exchange=[];
 if(ticker==='TSM'){
  const fxChart=(await json(quoteUrl.replace('/TSM?','/TWD=X?'))).chart.result[0];
  exchange=fxChart.timestamp.map((ts,i)=>({date:new Date(ts*1000).toISOString().slice(0,10),rate:fxChart.indicators.quote[0].close[i]})).filter(p=>p.date<=cutoff&&p.rate>0);
 }
 function fact(key,end,days=0){
  for(const [cid,g] of groups)for(const tag of tags[key]){
   const candidates=Object.values(g).flatMap(ns=>ns[tag]?.units[shareKeys.has(key)?'shares':currency]??[]).filter(x=>x.end===end&&x.filed<=cutoff&&(days?x.start&&Math.abs((Date.parse(end)-Date.parse(x.start))/864e5-days)<=8:!x.start)).sort((a,b)=>a.filed.localeCompare(b.filed));
   const x=candidates[0];if(x){const f=shareKeys.has(key)?factor(ticker,x.filed):1;return {value:x.val*f/1e9,raw:x.val/1e9,factor:f,tag,source:`https://www.sec.gov/Archives/edgar/data/${cid}/${x.accn.replaceAll('-','')}/${x.accn}-index.htm`,filed:x.filed,date:x.end};}
  }return null;
 }
 function row(end,fy,q,prev){
  const evidence={};
  for(const key of Object.keys(tags)){
   const days=key==='outstanding'||key==='float'?0:q===0?365:cumulative.has(key)?q*91:91;
   let f=fact(key,end,days);
   if(q>1&&cumulative.has(key)){const prior=fact(key,prev,(q-1)*91);f=f&&prior?{...f,value:f.value-prior.value,tag:f.tag+' (YTD difference)',priorSource:prior.source}:null;}
   evidence[key]=f;
  }
  if(ticker==='TSM'&&q===0&&!evidence.outstanding){
   const g=groups[0][1]['ifrs-full'];const f=(g?.IssuedCapital?.units.TWD??[]).find(x=>x.end===end&&!x.start&&x.filed<=cutoff);
   if(f)evidence.outstanding={value:f.val/1e10,tag:'Issued capital / NT$10 par value',source:`https://www.sec.gov/Archives/edgar/data/${id}/${f.accn.replaceAll('-','')}/${f.accn}-index.htm`,date:end};
  }
  if(q>0)Object.assign(evidence,issuer[ticker]?.[end]??{});
  if(ticker==='ASML'&&q===2){
   const h1={
    '2021-07-04':[.4098,'https://www.sec.gov/Archives/edgar/data/937966/000093796622000019/statutoryinterimreport2022.htm'],
    '2022-07-03':[.3972,'https://www.sec.gov/Archives/edgar/data/937966/000093796622000019/statutoryinterimreport2022.htm'],
    '2023-07-02':[.3934,'https://www.sec.gov/Archives/edgar/data/937966/000093796623000026/asmlstatutoryinterimrepo.htm'],
    '2024-06-30':[.3932,'https://www.sec.gov/Archives/edgar/data/937966/000162828025034992/statutoryinterimreport20.htm'],
    '2025-06-29':[.3874,'https://www.sec.gov/Archives/edgar/data/937966/000162828025034992/statutoryinterimreport20.htm'],
    '2026-06-28':[.3841,'https://www.sec.gov/Archives/edgar/data/937966/000162828026048235/statutoryinterimreport20.htm']
   }[end];
   if(h1)evidence.outstanding={value:h1[0],tag:'IFRS statutory interim statement of equity, actual outstanding shares (rounded to 0.1 million)',source:h1[1],date:end};
  }
  if(q===4&&q4Detail[ticker]?.[end])for(const key of ['basic','diluted'])evidence[key]=q4Detail[ticker][end][key];
  if(q===0&&ticker==='TSM'&&issuer.TSM[end]?.outstanding)evidence.outstanding=issuer.TSM[end].outstanding;
  if(ticker==='TSM'&&end==='2015-12-31')evidence.outstanding={value:25.930380458,tag:'Actual outstanding ordinary shares, 2015 annual report',source:'https://investor.tsmc.com/static/annualReports/2015/english/e_4_1.html',date:end};
  if(ticker==='TSM'&&q===4&&end==='2021-12-31')for(const [k,value] of Object.entries({gross:230.755,op:182.772,net:166.232,diluted:25.930}))evidence[k]={value,tag:'Reported Q4 2021 condensed statement',source:'https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2022-02/b59a98158c3db59117bf162d05d7778874715e4b/FS.pdf#page=2'};
  if(ticker==='LRCX'&&q===4&&end==='2021-06-27')for(const [k,value] of Object.entries({gross:1.915201,op:1.315927,net:1.144657}))evidence[k]={value,tag:'Reported Q4 2021 GAAP statement',source:'https://www.sec.gov/Archives/edgar/data/707549/000070754921000124/lrcx_exhibitx991xq4x2021.htm'};
  const values=Object.fromEntries(Object.entries(evidence).map(([k,v])=>[k,v?.value??null]));
  return {end,fy,q,...values,evidence,price:priceAt(end)};
 }
 const a=history[ticker].map(r=>row(r.end,r.year,0));
 if(ticker==='TSM'){
  const {TSM_ANNUAL}=await import('../app/research/tsmc-complete-fundamental-analysis/annualFinancials.ts');
  for(const r of a){const source=TSM_ANNUAL.find(x=>x.year===r.fy);if(!source)continue;for(const [k,original] of Object.entries({gross:'grossProfit',op:'operatingIncome',net:'netIncome',diluted:'dilutedShares',dividends:'dividends'})){const f=source.provenance[original];if(f?.value!=null){r[k]=f.value/1e9;r.evidence[k]={value:r[k],tag:f.tag,source:f.url,date:r.end};}}}
 }
 const q=[];
 for(const r of quarters[ticker]){
  const b=row(r.end,r.fiscalYear,r.quarter,q.at(-1)?.end);
  if(r.quarter===4){const annual=a.find(x=>x.fy===r.fiscalYear),prior=q.filter(x=>x.fy===r.fiscalYear&&x.q<4);if(annual&&prior.length===3){for(const k of ['gross','op','net','rd','sbc','buyback','dividends','issuance'])if(b[k]==null&&annual[k]!=null&&prior.every(x=>x[k]!=null)){b[k]=annual[k]-prior.reduce((s,x)=>s+x[k],0);b.evidence[k]={value:b[k],tag:'FY less Q1–Q3',source:annual.evidence[k].source,components:prior.map(x=>x.evidence[k]?.source)};}}}
  // Fourth quarter weighted shares must come from a reported quarter, never subtraction.
  q.push(b);
 }
 if(ticker==='ASML')for(const r of a){const parts=q.filter(x=>x.fy===r.fy);if(parts.length===4)for(const k of ['dividends','buyback','issuance'])if(r[k]==null&&parts.every(x=>x[k]!=null)){r[k]=parts.reduce((s,x)=>s+x[k],0);r.evidence[k]={value:r[k],tag:'Sum of four issuer workbook quarters',source:parts.at(-1).evidence[k].source,components:parts.map(x=>x.evidence[k].source)};}}
 // When the equity statement reports actual shares but CompanyFacts omits the tag, parse the filing row.
 if(ticker==='NVDA')for(const r of q.filter(x=>x.outstanding==null)){
  const source=r.evidence.net?.source??r.evidence.op?.source;if(!source)continue;
  const url=source.replace(/\d{10}-\d{2}-\d{6}-index\.htm$/,`nvda-${r.end.replaceAll('-','')}.htm`);
  const res=await fetch(url,{headers:ua});if(!res.ok)continue;
  const s=await res.text();const markers=['short','long'].map(month=>new Date(r.end+'T12:00:00Z').toLocaleDateString('en-US',{month,day:'numeric',year:'numeric',timeZone:'UTC'}));
  for(const m of s.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)){
   const cells=[...m[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(x=>x[1].replace(/<[^>]+>/g,'').replace(/&#160;|&nbsp;/g,' ').replace(/\s+/g,' ').trim());
   if(!/^balances?(?: as of|,)/i.test(cells[0]??'')||!markers.some(marker=>cells[0].includes(marker)))continue;
   const v=cells.slice(1).find(x=>/^\d[\d,]*$/.test(x));if(!v)continue;
   const f=factor(ticker,r.evidence.net?.filed??r.end),val=Number(v.replaceAll(',',''))*f/1000;
   if(val>15&&val<40){r.outstanding=val;r.evidence.outstanding={value:val,raw:Number(v.replaceAll(',',''))/1000,factor:f,tag:'Statement of shareholders’ equity, shares outstanding (millions)',source:url,date:r.end};break;}
  }
 }
 let current=null;
 for(const [cid,g] of groups)for(const ns of Object.values(g))for(const tag of ['EntityCommonStockSharesOutstanding','CommonStockSharesOutstanding'])for(const x of ns[tag]?.units.shares??[]){if(x.filed>cutoff||x.end>cutoff||x.start)continue;if(!current||x.end>current.date||x.end===current.date&&tag==='EntityCommonStockSharesOutstanding'){current={value:x.val*factor(ticker,x.filed)/1e9,date:x.end,filed:x.filed,source:`https://www.sec.gov/Archives/edgar/data/${cid}/${x.accn.replaceAll('-','')}/${x.accn}-index.htm`,tag};}}
 for(const r of [...a,...q])if(r.outstanding!=null&&(!current||r.end>current.date))current={...r.evidence.outstanding,value:r.outstanding,date:r.end};
 if(ticker==='ASML'&&current.date<'2026-03-25')current={value:(388147674-3224029)/1e9,date:'2026-03-25',source:'https://www.asml.com/en/company/governance/shareholders/shareholder-meetings/agm-2026',tag:'Issued ordinary shares less treasury shares, AGM record date'};
 const ratio=ticker==='TSM'?5:1;
 for(const r of [...a,...q]){r.marketCap=r.price&&r.outstanding!=null?r.price.close*r.outstanding/ratio:null;r.fx=ticker==='TSM'?exchange.filter(x=>x.date<=(r.price?.date??r.end)).at(-1)??null:{date:r.price?.date??r.end,rate:1};}
 const peak=Math.max(...prices.filter(p=>p.date>='2026-01-01').map(p=>p.close));
 const filingInventory=[];
 for(const [cid] of groups){
  const sub=await json('https://data.sec.gov/submissions/CIK'+cid.padStart(10,'0')+'.json');
  const sets=[sub.filings.recent];for(const f of sub.filings.files)if(f.filingTo>='2015-01-01')sets.push(await json('https://data.sec.gov/submissions/'+f.name));
  for(const s of sets)s.accessionNumber.forEach((acc,i)=>{const filed=s.filingDate[i],form=s.form[i];if(filed>cutoff||filed<'2015-01-01'||!['10-K','10-K/A','10-Q','10-Q/A','20-F','20-F/A','F-1','F-1/A','S-1','S-1/A','424B4'].includes(form))return;filingInventory.push({form,filed,end:s.reportDate[i],source:`https://www.sec.gov/Archives/edgar/data/${cid}/${acc.replaceAll('-','')}/${s.primaryDocument[i]}`});});
 }
 out[ticker]={currency,quoteCurrency:ticker==='ASML'?'EUR':'USD',quoteUrl,price:prices.at(-1),peak,shareRatio:ratio,currentShares:current,currentFx:ticker==='TSM'?exchange.at(-1):{date:cutoff,rate:1},currentMarketCap:current?current.value*prices.at(-1).close/ratio:null,annual:a,quarterly:q,filings:filingInventory.sort((x,y)=>y.filed.localeCompare(x.filed))};
 console.log(ticker,'shares',a.filter(r=>r.outstanding!=null).length,q.filter(r=>r.outstanding!=null).length,'net',a.filter(r=>r.net!=null).length,q.filter(r=>r.net!=null).length,current,prices.at(-1));
}
await writeFile(new URL('detail.json',root),JSON.stringify(out,null,2)+'\n');

import raw from './detail.json' with {type:'json'};
import history from './history.json' with {type:'json'};
import quarters from './quarters.json' with {type:'json'};
import {deepProfiles} from './deepProfiles';
import type {ChipTicker} from './model';

type Evidence={value:number;tag:string;source:string;date?:string;filed?:string;raw?:number;factor?:number};
export type DetailRow={end:string;fy:number;q:number;gross:number|null;op:number|null;net:number|null;rd:number|null;sbc:number|null;buyback:number|null;dividends:number|null;issuance:number|null;outstanding:number|null;basic:number|null;diluted:number|null;float:number|null;systemSales?:number|null;serviceSales?:number|null;price:{date:string;close:number}|null;marketCap:number|null;fx:{date:string;rate:number}|null;evidence:Record<string,Evidence|null>};
type Detail={currency:string;quoteCurrency:string;quoteUrl:string;price:{date:string;close:number};peak:number;shareRatio:number;currentShares:Evidence&{date:string};currentFx:{date:string;rate:number};currentMarketCap:number;annual:DetailRow[];quarterly:DetailRow[];filings:{form:string;filed:string;end:string;source:string}[]};
export const chipDetail:Record<ChipTicker,Detail>=raw;
export function ratio(a:number|null,b:number|null){return a!=null&&b!=null&&b>0?a/b:null;}
export function change(a:number|null,b:number|null){const r=ratio(a,b);return r==null?null:r-1;}
export function growth(a:number|null,b:number|null,n:number){return a!=null&&b!=null&&a>0&&b>0&&n>0?(a/b)**(1/n)-1:null;}
const sum=(v:(number|null)[])=>v.every(x=>x!=null)?v.reduce<number>((s,x)=>s+x!,0):null;
export function financialRows(ticker:ChipTicker,annual:boolean){
 return (annual?chipDetail[ticker].annual:chipDetail[ticker].quarterly).map(r=>{
  const a=history[ticker].find(x=>x.end===r.end),q=quarters[ticker].find(x=>x.end===r.end);
  const revenue=annual?a?.revenue:q?.revenue.value;
  const ocf=annual?a?.cash:q?.cash?.value,capex=annual?a?.capex:q?.capex?.value;
  return {...r,revenue:revenue==null?null:revenue/1e9,ocf:ocf==null?null:ocf/1e9,capex:capex==null?null:capex/1e9,fcf:ocf!=null&&capex!=null?(ocf-capex)/1e9:null,eps:annual?a?.eps??null:q?.eps?.value??null};
 });
}
export function trailing(ticker:ChipTicker){
 const rows=financialRows(ticker,false).slice(-4),a=financialRows(ticker,true).at(-1)!;
 const revenue=sum(rows.map(r=>r.revenue)),net=sum(rows.map(r=>r.net)),cash=sum(rows.map(r=>r.fcf)),sbc=sum(rows.map(r=>r.sbc)),eps=sum(rows.map(r=>r.eps));
 const complete=revenue!=null&&net!=null&&cash!=null;
 const base=complete?{revenue,net,cash,sbc,eps,period:`TTM ${rows.at(-1)!.end}`}:{revenue:a.revenue!,net:a.net!,cash:a.fcf!,sbc:a.sbc,eps:a.eps,period:`FY${a.fy}`};
 return {...base,netMargin:base.net/base.revenue,cashMargin:(base.cash-(base.sbc??0))/base.revenue,sbcAdjusted:base.sbc!=null,ttm:{revenue,net,cash,sbc,eps}};
}
export function evaluateDeep(ticker:ChipTicker,index:number,n:number,override?:{discount?:number;terminal?:number;growth?:number;fx?:number}){
 const p=deepProfiles[ticker],d=chipDetail[ticker],start=trailing(ticker),c=p.cases[index];
 const [g5,g10,m5,m10,f5,f10,shareGrowth,multiple,defaultDiscount]=c;
 const discount=override?.discount??defaultDiscount,terminal=override?.terminal??.025,fx=override?.fx??(ticker==='TSM'?5/31.8:1);
 // Payout is based on the latest completed fiscal year; no payout assumption for undisclosed/nonpaying companies.
 const last=d.annual.at(-1)!;
 const payout=last.net!=null&&last.net>0&&last.dividends!=null?Math.min(.6,last.dividends/last.net):0;
 const actual=financialRows(ticker,true).at(-1)!;
 const observedCapex=ratio(actual.capex,actual.revenue)??0;
 const targetSbc:Record<ChipTicker,number|null>={NVDA:.025,TSM:null,AMD:.03,AVGO:.045,ASML:.006,AMAT:.018,LRCX:.018,ARM:.12};
 const observedSbc=ratio(start.sbc,start.revenue)??ratio(actual.sbc,actual.revenue);
 let sales=p.sales;
 const rows=Array.from({length:n},(_,i)=>{
  const y=i+1,g=override?.growth??(y<=5?g5:g10),weight=y<=5?y/5:(y-5)/5;
  sales*=1+g;
  const netMargin=y<=5?start.netMargin+(m5-start.netMargin)*weight:m5+(m10-m5)*weight;
  const cashMargin=y<=5?start.cashMargin+(f5-start.cashMargin)*weight:f5+(f10-f5)*weight;
  const shares=p.shares*(1+shareGrowth)**y,net=sales*netMargin,cash=sales*cashMargin,eps=net/shares*fx;
  const cashPerShare=cash*fx/d.currentShares.value;
  const sbcMargin=observedSbc==null||targetSbc[ticker]==null?null:observedSbc+(targetSbc[ticker]!-observedSbc)*Math.min(y/5,1);
  const stockComp=sbcMargin==null?null:sales*sbcMargin;
  const fcf=ticker==='TSM'?cash:stockComp==null?null:cash+stockComp;
  const capex=sales*observedCapex;
  const ocf=fcf==null?null:fcf+capex;
  const dividend=Math.min(Math.max(0,net*payout/shares*fx),Math.max(0,cashPerShare));
  return {y,fy:p.fiscal+y,sales,g,net,netMargin,cash,cashMargin,shares,eps,cashPerShare,dividend,contribution:Math.max(0,-cashPerShare),sbcMargin,stockComp,fcf,capex,ocf};
 });
 const lastRow=rows.at(-1)!;
 const pv=rows.reduce((s,r)=>s+r.cashPerShare/(1+discount)**r.y,0);
 const terminalPV=lastRow.cashPerShare*(1+terminal)/(discount-terminal)/(1+discount)**n;
 const fair=pv+terminalPV,price=d.price.close,exit=lastRow.eps*multiple;
 const terminalWealth=exit+rows.reduce((s,r)=>s+r.dividend-r.contribution,0);
 const npv=(rate:number)=>-price+rows.reduce((s,r)=>s+(r.dividend-r.contribution+(r.y===n?exit:0))/(1+rate)**r.y,0);
 let lo=-.99,hi=5,irr:number|null=null;
 if(npv(lo)>0&&npv(hi)<0){for(let i=0;i<90;i++){const m=(lo+hi)/2;if(npv(m)>0)lo=m;else hi=m;}const x=(lo+hi)/2;if(Math.abs(npv(x))<1e-5)irr=x;}
 return {rows,pv,terminalPV,fair,exit,priceCagr:growth(exit,price,n),irr,terminalWealth,totalReturn:terminalWealth/price-1,discount,terminal,payout,multiple,g5,g10,shareGrowth};
}
export function expectationsDeep(ticker:ChipTicker,n:number){
 const d=chipDetail[ticker],p=deepProfiles[ticker],price=d.price.close,v=evaluateDeep(ticker,1,n),start=trailing(ticker),fx=ticker==='TSM'?5/31.8:1;
 const val=(g:number)=>evaluateDeep(ticker,1,n,{growth:g}).fair;
 let lo=-.4,hi=1.5,implied:number|null=null;
 if(val(lo)<=price&&val(hi)>=price){for(let i=0;i<90;i++){const m=(lo+hi)/2;if(val(m)>price)hi=m;else lo=m;}const x=(lo+hi)/2;if(Math.abs(val(x)-price)<1e-5)implied=x;}
 const required=(rate:number)=>(price*(1+rate)**n-v.rows.reduce((s,r)=>s+(r.dividend-r.contribution)*(1+rate)**(n-r.y),0))/v.multiple;
 const eps0=start.eps==null?null:start.eps*fx,eps=required(.15),impliedEps=required(v.discount),baseGrowth=growth(v.rows.at(-1)!.sales,p.sales,n);
 return {implied,baseGrowth,gap:implied==null||baseGrowth==null?null:baseGrowth-implied,eps,epsCagr:growth(eps,eps0,n),impliedEps,impliedEpsCagr:growth(impliedEps,eps0,n)};
}

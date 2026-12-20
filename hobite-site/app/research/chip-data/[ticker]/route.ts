import {chipBalance} from '../../_chip-trends/valuation';
import {chipHistory,type ChipTicker} from '../../_chip-trends/model';
import quarters from '../../_chip-trends/quarters.json';
import {chipDetail,evaluateDeep,expectationsDeep} from '../../_chip-trends/deepModel';
import {deepProfiles} from '../../_chip-trends/deepProfiles';

export function generateStaticParams(){return Object.keys(chipBalance).map(ticker=>({ticker}));}
export async function GET(request:Request,{params}:{params:Promise<{ticker:string}>}){
 const {ticker}=await params;
 if(!Object.hasOwn(chipBalance,ticker))return new Response('Unknown ticker',{status:404});
 const key=ticker as ChipTicker,b=chipBalance[key];
 const csv=new URL(request.url).searchParams.get('format')==='csv';
 const headers={'Content-Disposition':`attachment; filename="${key}-financials.${csv?'csv':'json'}"`};
 const detail=chipDetail[key];
 if(!csv)return Response.json({ticker:key,cutoff:'2026-12-18',balance:b,annual:chipHistory[key],quarterly:quarters[key],detail,forecast:{assumptions:deepProfiles[key],cases:[5,10].flatMap(n=>[0,1,2].map(i=>({n,i,...evaluateDeep(key,i,n)}))),expectations:[5,10].map(n=>({n,...expectationsDeep(key,n)}))}},{headers});
 const cols=['end','fy','q','assets','equity','cash','investments','longInvestments','liquid','cashAndInvestments','debt','netDebt','leases','sbc'] as const;
 const more=['gross','op','net','rd','sbc','buyback','dividends','issuance','outstanding','float','basic','diluted','marketCap'] as const;
 const lines=[['currency',...cols,'revenue (native units)','FCF (native units)','EPS','balance source',...more.map(k=>`${k} (billions)`),'close','close date','quote currency','shares source','income source'].join(',')];
 for(const r of [...b.annual,...b.quarterly]){
  const a=chipHistory[key].find(x=>x.end===r.end),q=quarters[key].find(x=>x.end===r.end);
  const values=r.q?[q?.revenue.value,q?.cash&&q?.capex?q.cash.value-q.capex.value:null,q?.eps?.value]:[a?.revenue,a?.fcf,a?.eps];
  const record=(r.q?detail.quarterly:detail.annual).find(x=>x.end===r.end);
  lines.push([b.currency,...cols.map(k=>r[k]),...values,r.evidence.assets?.source,...more.map(k=>record?.[k]),record?.price?.close,record?.price?.date,detail.quoteCurrency,record?.evidence.outstanding?.source,record?.evidence.net?.source].map(v=>v==null?'':String(v)).join(','));
 }
 return new Response(lines.join('\r\n'),{headers:{...headers,'Content-Type':'text/csv; charset=utf-8'}});
}

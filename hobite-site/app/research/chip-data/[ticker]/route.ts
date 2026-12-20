import {chipBalance} from '../../_chip-trends/valuation';
import {chipHistory,type ChipTicker} from '../../_chip-trends/model';
import quarters from '../../_chip-trends/quarters.json';

export function generateStaticParams(){return Object.keys(chipBalance).map(ticker=>({ticker}));}
export async function GET(request:Request,{params}:{params:Promise<{ticker:string}>}){
 const {ticker}=await params;
 if(!Object.hasOwn(chipBalance,ticker))return new Response('Unknown ticker',{status:404});
 const key=ticker as ChipTicker,b=chipBalance[key];
 const csv=new URL(request.url).searchParams.get('format')==='csv';
 const headers={'Content-Disposition':`attachment; filename="${key}-financials.${csv?'csv':'json'}"`};
 if(!csv)return Response.json({ticker:key,cutoff:'2026-12-18',balance:b,annual:chipHistory[key],quarterly:quarters[key]},{headers});
 const cols=['end','fy','q','assets','equity','cash','investments','longInvestments','liquid','cashAndInvestments','debt','netDebt','leases','sbc'] as const;
 const lines=[['currency',...cols,'revenue (native units)','FCF (native units)','EPS','balance source'].join(',')];
 for(const r of [...b.annual,...b.quarterly]){
  const a=chipHistory[key].find(x=>x.end===r.end),q=quarters[key].find(x=>x.end===r.end);
  const values=r.q?[q?.revenue.value,q?.cash&&q?.capex?q.cash.value-q.capex.value:null,q?.eps?.value]:[a?.revenue,a?.fcf,a?.eps];
  lines.push([b.currency,...cols.map(k=>r[k]),...values,r.evidence.assets?.source].map(v=>v==null?'':String(v)).join(','));
 }
 return new Response(lines.join('\r\n'),{headers:{...headers,'Content-Type':'text/csv; charset=utf-8'}});
}

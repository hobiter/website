import balance from './balance.json' with {type:'json'};
import chipHistory from './history.json' with {type:'json'};
import type {ChipTicker, ForecastInput} from './model';

type Evidence={value:number;tag:string;source:string};
export type BalanceRow={end:string;fy:number;q:number;assets:number|null;equity:number|null;cash:number|null;investments:number|null;longInvestments:number|null;currentDebt:number|null;longDebt:number|null;combinedDebt:number|null;leases:number|null;sbc:number|null;debt:number|null;liquid:number|null;cashAndInvestments:number|null;netDebt:number|null;evidence:Record<string,Evidence|null>};
export const chipBalance:Record<ChipTicker,{currency:string;annual:BalanceRow[];quarterly:BalanceRow[]}>=balance;
export function cashBasis(ticker:ChipTicker){
 const rows=chipHistory[ticker].slice(-3).filter(r=>r.fcf!=null);
 const bs=balance[ticker].annual;
 const adjusted=rows.every(r=>bs.find(b=>b.end===r.end)?.sbc!=null);
 const cash=rows.reduce((s,r)=>s+(r.fcf??0)/1e9-(adjusted?(bs.find(b=>b.end===r.end)?.sbc??0):0),0);
 return {margin:cash/rows.reduce((s,r)=>s+r.revenue/1e9,0),adjusted,first:rows[0].year,last:rows.at(-1)!.year};
}
export function valueChip(ticker:ChipTicker,input:ForecastInput,index:number,years:number,price:number,fx=1,discount=[.12,.10,.09][index],growthOverride?:number,terminal=.025){
 const [growth,net,shares,multiple]=input.scenarios[index];
 const basis=cashBasis(ticker);
 const margin=ticker==='ARM'?[.04,.18,.28][index]:basis.margin+[-.06,0,.06][index];
 const cashflows=Array.from({length:years},(_,i)=>input.salesBillions*(1+(growthOverride??growth))**(i+1)*(basis.margin+(margin-basis.margin)*Math.min((i+1)/5,1))*fx/input.sharesBillions);
 const pv=cashflows.reduce((s,v,i)=>s+v/(1+discount)**(i+1),0);
 const terminalPV=cashflows.at(-1)!*(1+terminal)/(discount-terminal)/(1+discount)**years;
 const eps=input.salesBillions*(1+growth)**years*net/(input.sharesBillions*(1+shares)**years)*fx;
 const exit=eps*multiple, fair=pv+terminalPV;
 const priceCagr=(exit/price)**(1/years)-1;
 // Capital calls cover modeled negative operating cash. No dividends are assumed.
 const npv=(r:number)=>-price+cashflows.reduce((s,v,i)=>s+(Math.min(0,v)+(i===years-1?exit:0))/(1+r)**(i+1),0);
 let lo=-.99,hi=5,irr:number|null=null;
 if(npv(lo)>0&&npv(hi)<0){for(let i=0;i<90;i++){const mid=(lo+hi)/2;if(npv(mid)>0)lo=mid;else hi=mid;}irr=(lo+hi)/2;}
 return {fair,terminalPV,pv,margin,eps,exit,priceCagr,irr,discount,terminal,growth,net,shares,multiple};
}
export function reverseChip(ticker:ChipTicker,input:ForecastInput,years:number,price:number,fx=1){
 const val=(g:number)=>valueChip(ticker,input,1,years,price,fx,.10,g).fair;
 let lo=-.4,hi=1.5,implied:number|null=null;
 if(val(lo)<=price&&val(hi)>=price){for(let i=0;i<90;i++){const mid=(lo+hi)/2;if(val(mid)>price)hi=mid;else lo=mid;}implied=(lo+hi)/2;}
 const latest=chipHistory[ticker].at(-1)!.eps;
 const eps=price*1.15**years/input.scenarios[1][3];
 return {implied,eps,cagr:latest!=null&&latest>0?(eps/(latest*fx))**(1/years)-1:null};
}

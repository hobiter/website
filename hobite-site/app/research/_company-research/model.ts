import type {Profile} from "./profiles";
export type Scenario=Profile["cases"][number];
export function evaluate(p:Profile,c:Scenario,price:number,n:number,discount=c.discount,constantGrowth?:number,shareFactor=1){
 let revenue=p.revenue,pv=0;
 const diluted=p.shares*shareFactor;
 const rows=Array.from({length:n},(_,i)=>{
  revenue*=1+(constantGrowth??c.growth[i<5?0:1]);
  const weight=Math.min(i/4,1);
  const margin=i<5?c.cash[0]+(c.cash[1]-c.cash[0])*weight:c.cash[1]+(c.cash[2]-c.cash[1])*(i-4)/5;
  const cash=revenue*margin;
  const netMargin=c.net*(.5+.5*Math.min((i+1)/5,1));
  const eps=revenue*netMargin/diluted;
  pv+=cash/(1+discount)**(i+1);
  return {year:i+1,revenue,margin,cash,eps};
 });
 const end=rows.at(-1)!;
 const terminalPV=end.cash*(1+c.terminal)/(discount-c.terminal)/(1+discount)**n;
 const rawValue=(pv+terminalPV)/diluted;
 const fair=Math.max(0,rawValue);
 const exit=end.eps*c.multiple;
 const contributions=rows.map(r=>Math.max(0,-r.cash)/diluted);
 const wealth=exit+c.dividend*n-contributions.reduce((sum,v)=>sum+v,0);
 const npv=(r:number)=>-price+rows.reduce((sum,_,i)=>sum+(c.dividend-contributions[i]+(i===n-1?exit:0))/(1+r)**(i+1),0);
 let low=-.99,high=5;
 let irr:number|null=null;
 if(npv(low)>0&&npv(high)<0){
   for(let i=0;i<90;i++){const mid=(low+high)/2;if(npv(mid)>0)low=mid;else high=mid;}
   const v=(low+high)/2;if(Math.abs(npv(v))<1e-5)irr=v;
 }
 return {rows,pv,terminalPV,rawValue,fair,exit,wealth,contributions,irr,cagr:(exit/price)**(1/n)-1};
}
export function expectations(p:Profile,price:number,n:number){
 const c=p.cases[1],out=evaluate(p,c,price,n);let lo=-.4,hi=1.5;
 const val=(g:number)=>evaluate(p,c,price,n,c.discount,g).rawValue;
 let growth:number|null=null;
 // Negative early cash flows can make a valuation nonmonotonic. Only solve a verified bracket.
 if(val(lo)<=price&&val(hi)>=price){
   for(let i=0;i<80;i++){const mid=(lo+hi)/2;if(val(mid)>price)hi=mid;else lo=mid;}
   const x=(lo+hi)/2;if(Math.abs(val(x)-price)<1e-5)growth=x;
 }
 const epsAt=(rate:number)=>(price*(1+rate)**n-Array.from({length:n},(_,i)=>(c.dividend-out.contributions[i])*(1+rate)**(n-1-i)).reduce((a,b)=>a+b,0))/c.multiple;
 const hurdle=epsAt(.15),implied=epsAt(c.discount);
 return {growth,gap:growth==null?null:(out.rows.at(-1)!.revenue/p.revenue)**(1/n)-1-growth,impliedEPS:implied,impliedCagr:p.eps&&implied>0?(implied/p.eps)**(1/n)-1:null,hurdle,hurdleCagr:p.eps&&hurdle>0?(hurdle/p.eps)**(1/n)-1:null};
}

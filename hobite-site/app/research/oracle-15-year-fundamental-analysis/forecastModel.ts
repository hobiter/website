import data from "./financials.json";
export const price=data.price.close;
export const shares=3150; // Q3 FY27 guidance, million diluted shares
export const baseRevenue=90000; // FY27 management revenue floor
export const epsBase=data.quarterly.slice(-4).reduce((sum,row)=>sum+(row.eps??0),0);
export const stub=0.45; // Dec 18 to May 31, approximately
export const cases=[
 {name:["Bear","悲观"],growth:[.18,.06,.04],margin:[-.15,.03,.08,.10,.12],netMargin:.12,discount:.13,terminal:.025,multiple:14,stubCash:-12000,dividend:0},
 {name:["Base","基准"],growth:[.35,.10,.07],margin:[-.05,.13,.17,.19,.20],netMargin:.20,discount:.105,terminal:.03,multiple:20,stubCash:-7250,dividend:2},
 {name:["Bull","乐观"],growth:[.40,.15,.10],margin:[.02,.17,.22,.24,.25],netMargin:.25,discount:.095,terminal:.035,multiple:26,stubCash:-6000,dividend:2.5},
];
export function model(c:typeof cases[number],n:number,discount=c.discount,override?:number){
 let revenue=baseRevenue,pv=c.stubCash/(1+discount)**stub;
 const rows=Array.from({length:n},(_,i)=>{
  revenue*=1+(override??c.growth[i<3?0:i<5?1:2]);
  const margin=c.margin[Math.min(i,4)],cash=revenue*margin;
  const netMargin=.22+(c.netMargin-.22)*Math.min((i+1)/5,1);
  const eps=revenue*netMargin/shares;
  pv+=cash/(1+discount)**(i+1+stub);
  return {year:2028+i,revenue,margin,cash,eps};
 });
 const last=rows.at(-1)!;
 const terminalPV=last.cash*(1+c.terminal)/(discount-c.terminal)/(1+discount)**(n+stub);
 const fair=(pv+terminalPV)/shares,exit=last.eps*c.multiple;
 const wealth=exit+c.dividend*(n+stub);
 return {rows,fair,exit,wealth,cagr:(wealth/price)**(1/(n+stub))-1,terminalPV,pv};
}
export function implied(n:number){
 const c=cases[1];let low=-.35,high=.75;
 for(let i=0;i<90;i++){const mid=(low+high)/2;if(model(c,n,c.discount,mid).fair>price)high=mid;else low=mid;}
 const growth=(low+high)/2, horizon=n+stub;
 const required=(r:number)=>{let div=c.dividend*stub*(1+r)**n;for(let i=1;i<=n;i++)div+=c.dividend*(1+r)**(n-i);return (price*(1+r)**horizon-div)/c.multiple;};
 const base=model(c,n);
 return {growth,gap:(base.rows.at(-1)!.revenue/baseRevenue)**(1/n)-1-growth,impliedEPS:(required(c.discount)/epsBase)**(1/horizon)-1,requiredEPS:required(.15),hurdle:(required(.15)/epsBase)**(1/horizon)-1};
}

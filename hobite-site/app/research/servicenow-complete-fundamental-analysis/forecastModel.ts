import { ANNUAL, QUARTERLY } from "./secData";
import { LATEST_PRICE } from "./valuationHistory";

export const price = LATEST_PRICE.close;
export const baseRevenue = 16280; // FY26 estimate: subscription guidance midpoint plus services estimate
export const shares = 1050; // FY26 diluted share guidance, millions
export const epsBase = 1.39; // TTM GAAP EPS through Q3 2026, split-adjusted
export const startingCashMargin = 0.19; // FY26 guidance: 37% OCF - 3% capex - 15% SBC
export const cases = [
  { name: ["Bear", "悲观"], growth: [0.10, 0.06], margin: 0.16, netMargin: 0.12, multiple: 20, discount: 0.11, terminal: 0.025 },
  { name: ["Base", "基准"], growth: [0.17, 0.10], margin: 0.24, netMargin: 0.22, multiple: 28, discount: 0.095, terminal: 0.03 },
  { name: ["Bull", "乐观"], growth: [0.22, 0.14], margin: 0.30, netMargin: 0.28, multiple: 35, discount: 0.09, terminal: 0.035 },
];
export function model(c: typeof cases[number], n: number, discount = c.discount, override?: number) {
  let revenue = baseRevenue, pv = 0;
  const rows = Array.from({length:n},(_,i)=>{
    revenue *= 1+(override ?? c.growth[i<5?0:1]);
    const margin = startingCashMargin + (c.margin-startingCashMargin)*Math.min((i+1)/5,1);
    const cash = revenue*margin;
    const eps = revenue*(0.10+(c.netMargin-0.10)*Math.min((i+1)/5,1))/shares;
    pv += cash/(1+discount)**(i+1);
    return { year:2027+i, revenue, cash, eps, margin };
  });
  const last = rows[n-1];
  const terminalPV = last.cash*(1+c.terminal)/(discount-c.terminal)/(1+discount)**n;
  const fair = (pv+terminalPV)/shares;
  const exit = last.eps*c.multiple;
  return { rows, fair, exit, cagr:(exit/price)**(1/n)-1, terminalPV, pv };
}
export function implied(n:number) {
  let lo=-0.4, hi=0.8;
  for(let i=0;i<90;i++){const mid=(lo+hi)/2;if(model(cases[1],n,cases[1].discount,mid).fair>price)hi=mid;else lo=mid;}
  const growth=(lo+hi)/2;
  const base=model(cases[1],n);
  return {growth, gap:(base.rows[n-1].revenue/baseRevenue)**(1/n)-1-growth,
    epsGrowth:(price*(1+cases[1].discount)**n/cases[1].multiple/epsBase)**(1/n)-1,
    requiredEPS:price*1.15**n/cases[1].multiple,
    hurdle:(price*1.15**n/cases[1].multiple/epsBase)**(1/n)-1};
}
export const ttm = { revenue: QUARTERLY.slice(-4).reduce((s,r)=>s+(r.p.revenue.value??0),0),
  fcf: QUARTERLY.slice(-4).reduce((s,r)=>s+(r.fcf??0),0),
  sbc: QUARTERLY.slice(-4).reduce((s,r)=>s+(r.p.sbc.value??0),0) };
export const historicalRevenueCagr = (ANNUAL.at(-1)!.p.revenue.value!/ANNUAL[0].p.revenue.value!)**(1/(ANNUAL.at(-1)!.fy-ANNUAL[0].fy))-1;


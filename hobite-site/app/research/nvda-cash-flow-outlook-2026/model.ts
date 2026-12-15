// USD billions except per-share figures. Rates and margins are fractions.
// Sources and definitions appear alongside the model on the report page.
export const close = 123.62;
export const shares = 24.186; // Q3 diluted weighted average, held flat
export const netCash = 29.089 + 24.423 - 32.371;
export const tax = 0.17;
export const stub = 48 / 365; // Dec 14, 2026 to Jan 31, 2027
export const guide = 130;
export const nineMonths = 293.681;
export const startRevenue = nineMonths + guide;
export const startingMix = [151.897 + 67, 119.982 + 54, 21.802 + 9];
export const operatingIncome = 194.791 + guide * 0.715 - 11;
export const normalizedEPS = operatingIncome * (1 - tax) / shares;
export const cashFlow = 122.675 - 8.856 - 0.147;

export type Scenario = {
  name: string;
  hyperscale: number[];
  enterprise: number[]; // includes AI Clouds and Industrial
  edge: number[];
  gross: number[];
  expenses: number[]; // operating expenses as a share of revenue
  conversion: number[]; // after-tax operating profit retained as unlevered FCF
  discount: number;
  perpetual: number;
};

export const scenarios: Scenario[] = [
  {
    name: "Bear",
    hyperscale: [0.04, -0.14, 0.02, 0.05, 0.04],
    enterprise: [0.02, -0.22, 0.03, 0.06, 0.05],
    edge: [0.03, 0, 0.04, 0.04, 0.04],
    gross: [0.66, 0.59, 0.60, 0.61, 0.62],
    expenses: [0.11, 0.14, 0.14, 0.13, 0.13],
    conversion: [0.62, 0.70, 0.77, 0.82, 0.85],
    discount: 0.13, perpetual: 0.02,
  },
  {
    name: "Base",
    hyperscale: [0.20, 0.14, 0.11, 0.08, 0.06],
    enterprise: [0.27, 0.18, 0.13, 0.10, 0.07],
    edge: [0.10, 0.08, 0.07, 0.06, 0.05],
    gross: [0.70, 0.69, 0.68, 0.67, 0.66],
    expenses: [0.095, 0.10, 0.105, 0.11, 0.11],
    conversion: [0.76, 0.80, 0.83, 0.85, 0.86],
    discount: 0.11, perpetual: 0.03,
  },
  {
    name: "Bull",
    hyperscale: [0.32, 0.23, 0.17, 0.13, 0.09],
    enterprise: [0.40, 0.30, 0.22, 0.15, 0.10],
    edge: [0.15, 0.12, 0.10, 0.08, 0.07],
    gross: [0.73, 0.73, 0.72, 0.71, 0.70],
    expenses: [0.09, 0.09, 0.09, 0.095, 0.10],
    conversion: [0.82, 0.84, 0.87, 0.88, 0.89],
    discount: 0.10, perpetual: 0.035,
  },
];

export function value(s: Scenario, uniformGrowth?: number) {
  if (s.discount <= s.perpetual) throw new RangeError("Discount must exceed terminal growth");
  let mix = startingMix;
  let previous = startRevenue;
  const years = s.gross.map((gross, i) => {
    mix = mix.map((sales, j) => sales * (1 + (uniformGrowth ??
      [s.hyperscale[i], s.enterprise[i], s.edge[i]][j])));
    const revenue = mix.reduce((a, b) => a + b, 0);
    const growth = revenue / previous - 1;
    previous = revenue;
    const margin = gross - s.expenses[i];
    const profit = revenue * margin * (1 - tax);
    const fcf = profit * s.conversion[i];
    const factor = (1 + s.discount) ** -(i + 1 + stub);
    return { year: 2028 + i, mix, revenue, growth, gross, margin, profit,
      eps: profit / shares, conversion: s.conversion[i], fcf, factor, pv: fcf * factor };
  });
  const last = years[years.length - 1];
  const explicit = years.reduce((sum, y) => sum + y.pv, 0);
  const terminal = last.pv * (1 + s.perpetual) / (s.discount - s.perpetual);
  const ev = explicit + terminal;
  const equity = ev + netCash;
  const price = equity / shares;
  return { ...s, years, last, explicit, terminal, ev, equity, price,
    gap: price / close - 1, cagr: (last.revenue / startRevenue) ** (1 / years.length) - 1 };
}

export function requiredGrowth(s: Scenario, target = close) {
  let low = -0.50;
  let high = 1;
  if (value(s, low).price > target || value(s, high).price < target)
    throw new RangeError("Target outside growth bounds");
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (value(s, mid).price < target) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

export const results = scenarios.map(s => value(s));
export const base = results[1];
export const hurdle = requiredGrowth(base);

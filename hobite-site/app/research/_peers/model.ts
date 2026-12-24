import data from "./data.json";
import { profiles } from "./profiles";
export type Name = keyof typeof profiles;
export type Period = (typeof data)[Name]["quarters" | "years"][number];
export function model(t: Name, shock = 0, rate = 0.1, override?: number) {
  const d = data[t],
    recent = d.quarters.slice(-4);
  const sum = (key: "rev" | "fcf" | "net") =>
    recent.reduce((a, r) => a + (r[key] ?? 0), 0);
  const [early, late, margin, multiple, dilution] = profiles[t][4];
  const growth = override ?? (early + shock * 6) / 100;
  const normal = (margin + shock * 4) / 100;
  const start = (t === "HOOD" ? sum("net") * 0.75 : sum("fcf")) / sum("rev");
  const exit = multiple + shock * 4;
  let revenue = sum("rev"),
    shares = d.shares,
    pv = 0;
  const path = Array.from({ length: 10 }, (_, i) => {
    const year = i + 1;
    revenue *= 1 + (year <= 5 ? growth : (late + shock * 2) / 100);
    shares *= 1 + dilution / 100;
    const m = start + (normal - start) * Math.min(1, year / 3);
    const cash = revenue * m,
      per = cash / shares,
      price = per * exit;
    pv += per / (1 + rate) ** year;
    return {
      year,
      revenue,
      shares,
      m,
      cash,
      per,
      price,
      cagr: (price / d.price) ** (1 / year) - 1,
    };
  });
  const terminal = (path[9].per * 1.025) / (rate - 0.025) / (1 + rate) ** 10;
  return {
    path,
    pv: pv + terminal,
    terminal,
    growth,
    normal,
    exit,
    start,
    sales: sum("rev"),
    net: sum("net"),
    fcf: sum("fcf"),
  };
}
export function implied(t: Name) {
  let lo = -0.8,
    hi = 2;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (model(t, 0, 0.1, mid).pv < data[t].price) lo = mid;
    else hi = mid;
  }
  return hi;
}

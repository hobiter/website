import data from "./data.json";
import { model, type Name, type Period } from "./model";
export type Company = Exclude<Name, "NVDA">;
type V = number | null | undefined;
export const ratio = (a: V, b: V) =>
  a != null && b != null && b > 0 ? a / b : null;
export const growth = (a: V, b: V, n = 1) => {
  const r = ratio(a, b);
  return r != null && (n === 1 || r > 0) ? r ** (1 / n) - 1 : null;
};
export function history(t: Company, annual: boolean) {
  const rows: Period[] = annual ? data[t].years : data[t].quarters;
  const first = rows.find((r) => r.shares)?.shares;
  return rows.map((r) => {
    const period = (x: Period) =>
      x.fy * 4 + (annual ? 0 : Number(x.label.at(-1)));
    const byLag = (lag: number) =>
      rows.find((x) => period(x) === period(r) - lag);
    const prev = byLag(annual ? 4 : 1),
      year = byLag(4);
    const series = annual
      ? [r]
      : [3, 2, 1, 0].flatMap((lag) => byLag(lag) ?? []);
    const sum = (key: "eps" | "rev" | "fcf") =>
      series.length === (annual ? 1 : 4) && series.every((x) => x[key] != null)
        ? series.reduce((s, x) => s + x[key]!, 0)
        : null;
    const market = r.price && r.shares ? r.price * r.shares : null;
    const liquidity = r.cash == null ? null : r.cash + (r.current ?? 0);
    const netDebt =
      liquidity != null && r.debt != null ? r.debt - liquidity : null;
    const delta = (x: V) => (r.shares && x ? r.shares - x : null);
    return {
      ...r,
      market,
      liquidity,
      netDebt,
      ev: market && netDebt != null ? market + netDebt : null,
      pe: ratio(r.price, sum("eps")),
      ps: ratio(market, sum("rev")),
      pb: ratio(market, r.book),
      yield: ratio(sum("fcf"), market),
      netMargin: ratio(r.net, r.rev),
      grossMargin: ratio(r.gross, r.rev),
      opMargin: ratio(r.op, r.rev),
      yoy: growth(r.shares, year?.shares),
      deltaY: delta(year?.shares),
      deltaQ: annual ? null : delta(prev?.shares),
      qoq: annual ? null : growth(r.shares, prev?.shares),
      dilution: first && r.shares ? 1 - first / r.shares : null,
      revYoY: growth(r.rev, year?.rev),
      epsYoY: growth(r.eps, year?.eps),
      fcfYoY: growth(r.fcf, year?.fcf),
      revQoQ: annual ? null : growth(r.rev, prev?.rev),
      epsQoQ: annual ? null : growth(r.eps, prev?.eps),
      fcfQoQ: annual ? null : growth(r.fcf, prev?.fcf),
    };
  });
}
// Independent earnings exits; retain the original cash-multiple model for comparison.
const assumptions: Partial<Record<Company, number[]>> = {
  ADBE: [0.28, 0.07, 15],
  AAOI: [0.1, 0.035, 16],
  AGNC: [0, 0, 1],
  ARE: [0, 0, 10],
  CRDO: [0.24, 0.06, 26],
  RDDT: [0.28, 0.08, 24],
  MU: [0.24, 0.01, 13],
  MRVL: [0.22, 0.055, 25],
  HOOD: [0.3, 0.05, 22],
  SNDK: [0.19, 0.015, 12],
  VRT: [0.16, 0.01, 22],
};
export function forecast(
  t: Company,
  s: number,
  n: number,
  rate = s === -1 ? 0.12 : s === 1 ? 0.09 : 0.1,
  terminal = 0.025,
  g?: number,
) {
  const d = data[t],
    recent = d.quarters.slice(-4),
    last = recent.at(-1)!,
    a = d.years.at(-1)!;
  const b = model(t, s, rate, g),
    [margin, sbcTarget, pe] = assumptions[t] ?? [0, 0, 1];
  const sbc0 = recent.reduce((x, r) => x + r.sbc!, 0) / b.sales;
  const payout = Math.min(
    0.6,
    recent.reduce((x, r) => x + (r.div ?? 0), 0) / b.net,
  );
  const multiple = pe + s * 4;
  let pv = 0,
    previous = b.sales;
  const path = b.path.slice(0, n).map((r) => {
    if (g != null) {
      r.revenue = previous * (1 + g);
      r.cash = r.revenue * r.m;
    }
    const w = Math.min(1, r.year / 5),
      netMargin = ((1 - w) * b.net) / b.sales + w * (margin + s * 0.04);
    const net = r.revenue * netMargin,
      diluted = (last.dil! * r.shares) / d.shares,
      eps = net / diluted;
    const sbc = r.revenue * (sbc0 * (1 - w) + sbcTarget * w),
      capex = (r.revenue * a.cap!) / a.rev;
    const fcf = t === "HOOD" ? null : r.cash,
      cfo = fcf == null ? null : fcf + capex;
    const economic = fcf == null ? net * 0.75 : fcf - sbc;
    const per = economic / d.shares,
      dividend = Math.max(0, Math.min(eps * payout, per)),
      funding = Math.max(0, -per);
    const growth = r.revenue / previous - 1;
    previous = r.revenue;
    pv += per / (1 + rate) ** r.year;
    return {
      year: r.year,
      revenue: r.revenue,
      growth,
      netMargin,
      net,
      diluted,
      eps,
      capex,
      cfo,
      sbc,
      fcf,
      economic,
      per,
      dividend,
      funding,
    };
  });
  const end = path.at(-1)!,
    exit = end.eps * multiple,
    tv = (end.per * (1 + terminal)) / (rate - terminal) / (1 + rate) ** n;
  const required = (r: number) =>
    (d.price * (1 + r) ** n -
      path.reduce(
        (x, v) => x + (v.dividend - v.funding) * (1 + r) ** (n - v.year),
        0,
      )) /
    multiple;
  const npv = (r: number) =>
    exit / (1 + r) ** n +
    path.reduce(
      (x, v) => x + (v.dividend - v.funding) / (1 + r) ** v.year,
      -d.price,
    );
  let lo = -0.95,
    hi = 5;
  for (let i = 0; i < 65; i++) {
    const mid = (lo + hi) / 2;
    if (npv(mid) > 0) lo = mid;
    else hi = mid;
  }
  const eps0 = recent.reduce((x, r) => x + r.eps!, 0);
  const economic0 = t === "HOOD" ? b.net * 0.75 : b.fcf - sbc0 * b.sales;
  return {
    path,
    s,
    n,
    rate,
    multiple,
    payout,
    pv,
    tv,
    fair: pv + tv,
    exit,
    priceReturn: growth(exit, d.price, n),
    irr: Math.abs(npv(hi)) < 0.0001 ? hi : null,
    total:
      (exit + path.reduce((x, v) => x + v.dividend - v.funding, 0)) / d.price -
      1,
    required: required(0.15),
    needed: growth(required(0.15), eps0, n),
    costEPS: required(rate),
    costGrowth: growth(required(rate), eps0, n),
    salesGrowth: growth(end.revenue, b.sales, n),
    epsGrowth: growth(end.eps, eps0, n),
    netGrowth: growth(end.net, b.net, n),
    cashGrowth: growth(end.economic, economic0, n),
    fcfGrowth: growth(end.fcf, b.fcf, n),
  };
}
export function hurdle(t: Company, n: number) {
  let lo = -0.75,
    hi = 2;
  const diff = (g: number) =>
    forecast(t, 0, n, 0.1, 0.025, g).fair - data[t].price;
  if (diff(lo) > 0 || diff(hi) < 0) return null;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (diff(mid) > 0) hi = mid;
    else lo = mid;
  }
  return hi;
}

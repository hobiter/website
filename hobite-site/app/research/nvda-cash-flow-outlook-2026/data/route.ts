import { results, netCash, shares, tax, close, startRevenue, stub } from "../model";

export const dynamic = "force-static";

export function GET() {
  const rows = [
    ["case", "fiscal_year", "hyperscale_B", "ACIE_B", "edge_B", "revenue_B", "growth",
      "gross_margin", "opex_ratio", "operating_margin", "tax_rate", "NOPAT_B",
      "normalized_EPS_USD", "cash_conversion", "FCFF_B", "FCFF_margin", "discount_rate",
      "terminal_growth", "discount_factor", "PV_FCFF_B", "PV_terminal_B", "EV_B",
      "net_cash_B", "equity_B", "diluted_shares_B", "value_USD", "close_2026_12_14_USD",
      "FY27E_revenue_B", "stub_years"],
    ...results.flatMap(r => r.years.map((y, i) => [
      r.name, y.year, ...y.mix, y.revenue, y.growth, y.gross, r.expenses[i], y.margin,
      tax, y.profit, y.eps, y.conversion, y.fcf, y.fcf / y.revenue, r.discount, r.perpetual,
      y.factor, y.pv, r.terminal, r.ev, netCash, r.equity, shares, r.price, close, startRevenue, stub,
    ])),
  ];
  return new Response(rows.map(row => row.join(",")).join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="hobite-nvda-2026-12-14.csv"',
    },
  });
}

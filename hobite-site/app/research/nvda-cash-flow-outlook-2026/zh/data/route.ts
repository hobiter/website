import { results, netCash, shares, tax, close, startRevenue, stub } from "../../model";
import { caseName } from "../../zh-format";

export const dynamic = "force-static";

export function GET() {
  const rows = [
    ["情景", "财年", "超大规模云厂商营收（十亿美元）", "ACIE营收（十亿美元）", "边缘计算营收（十亿美元）",
      "总营收（十亿美元）", "营收增速", "毛利率", "营业费用率", "营业利润率", "税率",
      "税后营业利润（十亿美元）", "标准化每股收益（美元）", "现金转化率", "企业自由现金流（十亿美元）",
      "企业自由现金流率", "折现率", "永续增长率", "折现系数", "当年现金流现值（十亿美元）",
      "终值现值（十亿美元）", "企业价值（十亿美元）", "净现金（十亿美元）", "股权价值（十亿美元）",
      "稀释股数（十亿股）", "每股估值（美元）", "2026年12月14日收盘价（美元）", "2027财年预计营收（十亿美元）",
      "距2027财年末的年数"],
    ...results.flatMap(r => r.years.map((y, i) => [
      caseName(r.name), y.year, ...y.mix, y.revenue, y.growth, y.gross,
      r.expenses[i], y.margin, tax, y.profit, y.eps, y.conversion, y.fcf,
      y.fcf / y.revenue, r.discount, r.perpetual, y.factor, y.pv, r.terminal,
      r.ev, netCash, r.equity, shares, r.price, close, startRevenue, stub,
    ])),
  ];
  return new Response("\uFEFF" + rows.map(row => row.join(",")).join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="hobite-nvda-2026-12-14-zh.csv"',
    },
  });
}

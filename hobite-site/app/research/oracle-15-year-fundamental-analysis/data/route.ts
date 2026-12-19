import data from "../financials.json";

export const dynamic = "force-static";
export function GET() {
  const columns = ["fy","q","end","revenue","op","net","eps","ocf","capex","fcf","sbc","assets","equity","preferred","shares","cash","investments","liquid","debtCurrent","debtLong","debt","netDebt","operatingLease","financeLease","interest","source"] as const;
  const rows = [columns.join(","), ...[...data.annual,...data.quarterly].map(r=>columns.map(k=>r[k]==null?"":String(r[k])).join(","))];
  return new Response(rows.join("\r\n"),{headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":'attachment; filename="oracle-financials-usd-millions.csv"'}});
}

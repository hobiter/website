import { banks, keys, quarterly, regions, yields } from "../forecasts";

export const dynamic = "force-static";

export function GET() {
  const rows = [["Bank", "Team", "Vintage", "Region", "Series", "Period", "Percent", "Source"]];
  for (const bank of banks) {
    function append(region: string, metric: string, period: string, value: number) {
      rows.push([bank.name[0], bank.desk, bank.vintage, region, metric, period, String(value), bank.url]);
    }

    for (const key of keys) {
      for (const metric of ["gdp", "inflation"] as const) {
        bank[metric]?.[key]?.forEach((value, i) => {
          if (value != null) append(regions[key][0], metric === "gdp" ? "Annual real GDP growth" : "Annual inflation", String(2026 + i), value);
        });
      }
    }

    const series = quarterly.find(row => row.id === bank.id);
    series?.gdp.forEach((v, i) => append("US", "Real GDP growth QoQ annualized", "2027Q" + (i + 1), v));
    series?.inflation.forEach((v, i) => append("US", "Inflation YoY", "2027Q" + (i + 1), v));
    if (bank.id === "rbc") {
      for (const { years, values } of yields) {
        values.forEach((v, i) => append("US", years + "Y Treasury yield period end", "2027Q" + (i + 1), v));
      }
    }
  }

  const csv = rows.map(row => row.map(cell => '"' + cell.replaceAll('"', '""') + '"').join(",")).join("\r\n");
  return new Response(csv, { headers: {
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": 'attachment; filename="hobite-2027-bank-forecasts.csv"',
  } });
}

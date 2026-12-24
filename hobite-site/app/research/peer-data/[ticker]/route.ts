import { history, forecast, type Company } from "../../_peers/complete";
import data from "../../_peers/data.json";
import { profiles } from "../../_peers/profiles";
import { guided, guidedForecast, isGuided } from "../../_peers/guided";
import priceHistory from "../../_peers/priceHistory.json";
import { annualOperatingRows } from "../../_peers/annualOperations";
export async function GET(
  req: Request,
  { params }: { params: Promise<{ ticker: string }> },
) {
  const { ticker } = await params;
  if (!Object.hasOwn(data, ticker) || ticker === "NVDA")
    return new Response(null, { status: 404 });
  const t = ticker as Company,
    annual = history(t, true),
    quarterly = history(t, false);
  const format = new URL(req.url).searchParams.get("format");
  if (format === "annual-operations-csv") {
    const rows = annualOperatingRows(t);
    const escape = (v: unknown) =>
      '"' + String(v ?? "").replaceAll('"', '""') + '"';
    return new Response(
      [
        Object.keys(rows[0]).join(","),
        ...rows.map((r) => Object.values(r).map(escape).join(",")),
      ].join("\r\n"),
      {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition":
            'attachment; filename="' + t + '-annual-operations.csv"',
        },
      },
    );
  }
  const csv = format === "csv";
  const headers = {
    "Content-Disposition":
      'attachment; filename="' + t + (csv ? ".csv" : ".json") + '"',
  };
  if (!csv)
    return Response.json(
      {
        ...data[t],
        years: annual,
        annualOperatingMetrics: annualOperatingRows(t),
        quarters: quarterly,
        profile: profiles[t],
        evidenceSchema:
          "Period end → tag family:duration bucket (days, 0 = instant) → [actual tag, accession, start, filed, raw value]. Q4 overrides use row.release.",
        evidence: (await import(`../../_peers/evidence/${t}.json`)).default,
        priceHistory: priceHistory[t],
        guidance: isGuided(t) ? guided[t] : undefined,
        scenarios: isGuided(t)
          ? [0, 1, 2].map((s) => guidedForecast(t, data[t].price, s))
          : [-1, 0, 1].map((s) => forecast(t, s, 10)),
      },
      { headers },
    );
  const keys = Object.keys(annual[0]) as (keyof (typeof annual)[number])[];
  return new Response(
    [
      keys.join(","),
      ...[...annual, ...quarterly].map((r) =>
        keys.map((k) => r[k] ?? "").join(","),
      ),
    ].join("\r\n"),
    { headers: { ...headers, "Content-Type": "text/csv; charset=utf-8" } },
  );
}

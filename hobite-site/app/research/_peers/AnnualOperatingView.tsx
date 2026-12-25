import { annualOperations } from "./annualOperations";
import type { Company } from "./complete";
import { Plot } from "../_chip-trends/DeepResearch";
import { ResearchTable } from "../_chip-trends/ResearchTable";

export function AnnualOperatingView({
  ticker,
  zh,
}: {
  ticker: Company;
  zh: boolean;
}) {
  const { periods, metrics, note, sources } = annualOperations[ticker];
  const l = (en: string, cn: string) => (zh ? cn : en);
  const n = (v: number | null) =>
    v == null ? "N/A" : v.toLocaleString("en-US", { maximumFractionDigits: 3 });
  const title = periods.every(x=>x.endsWith("snapshot")) ?
    l("Dated operating and treasury metrics","有日期的经营与财库指标") :
    l("Annual operating metrics", "年度经营指标");
  return (
    <section id="annual-operating-metrics" className="space-y-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      {note && <p>{note[zh ? 1 : 0]}</p>}
      <p className="text-sm">
        {l(
          "N/A means the figure is unavailable in the cited comparison; it does not mean zero.",
          "N/A 表示所引资料未提供该对比值，不是零。",
        )}
      </p>
      <ResearchTable
        title={title}
        heads={[l("Metric", "指标"), ...periods, l("Basis", "口径")]}
        rows={metrics.map((m) => [
          m.label[zh ? 1 : 0] + " (" + m.unit + ")",
          ...m.values.map(n),
          m.basis[zh ? 1 : 0],
        ])}
      />
      <details className="research-table-details">
        <summary className="cursor-pointer">
          {l("Annual operating charts", "年度经营图表")}
        </summary>
        <div className="grid gap-5 md:grid-cols-2">
          {metrics
            .filter((m) => m.values.some((v) => v != null))
            .map((m) => (
              <Plot
                key={m.id}
                title={m.label[zh ? 1 : 0]}
                labels={periods}
                series={[{ label: m.unit, color: "#168b78", values: m.values }]}
              />
            ))}
        </div>
      </details>
      <div className="flex flex-wrap gap-4 text-sm underline">
        {sources.map((url, i) => (
          <a key={url} href={url}>
            {l("Annual source", "年度资料")} {i + 1}
          </a>
        ))}
        <a
          href={
            "/research/peer-data/" + ticker + "?format=annual-operations-csv"
          }
        >
          {l("Annual operating CSV", "年度经营数据 CSV")}
        </a>
      </div>
    </section>
  );
}

import prices from "./priceHistory.json";
import { Plot } from "../_chip-trends/DeepResearch";

export function PriceHistory({
  ticker,
  zh,
}: {
  ticker: keyof typeof prices;
  zh: boolean;
}) {
  const rows = prices[ticker];
  return (
    <section id="five-year-price" className="space-y-2">
      <Plot
        mode="line"
        title={zh ? "近五年股价" : "Five-year share price"}
        labels={rows.map(([date]) => String(date).slice(0, 7))}
        series={[
          {
            label: "USD",
            color: "#168b78",
            values: rows.map(([, v]) => Number(v)),
          },
        ]}
      />
      <p className="text-xs">
        {zh
          ? "每月最后一个可用收盘价，按拆股调整，不含股息。"
          : "Last available close each month, split-adjusted, excluding dividends."}{" "}
        <a
          className="underline"
          href={`https://finance.yahoo.com/quote/${ticker}/history/`}
        >
          Yahoo Finance
        </a>
      </p>
    </section>
  );
}

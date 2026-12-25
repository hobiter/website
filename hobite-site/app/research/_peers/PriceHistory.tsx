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
        title={
          rows.length < 59
            ? zh
              ? "上市以来股价"
              : "Share price since listing"
            : zh
              ? "近五年股价"
              : "Five-year share price"
        }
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
        {rows[0][0]} – {rows.at(-1)?.[0]}{" "}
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

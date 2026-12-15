import { base, hurdle, results, startRevenue, value } from "./model";
import styles from "./report.module.css";

import { caseName } from "./zh-format";

export const sources = [
  ["NVIDIA FY2026 Form 10-K", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm", "Business, cash flows and market platform disclosures"],
  ["Q3 FY2027 Form 10-Q · filed December 9", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm", "Financial statements, Notes 8–13, MD&A and Item 4"],
  ["Q3 results and Q4 outlook · November 17", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm", "GAAP results, calendar, guidance and tax assumptions"],
  ["NVIDIA CFO commentary", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27cfocommentary.htm", "Rubin, gross margin, collections and free cash flow definition"],
  ["Microsoft FY2027 Q1 call", "https://www.microsoft.com/en-us/Investor/events/fy-2027/earnings-fy-2027-q1", "Capital spending and lease timing"],
  ["AMD Q3 2026 results", "https://newsroom.amd.com/news/amd-reports-third-quarter-2026-earnings/", "Data Center segment and MI450"],
  ["AWS custom silicon", "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip", "Trainium3SR announcement"],
  ["NVDA price history", "https://stockanalysis.com/stocks/nvda/history/", "December 14, 2026 regular-session close"],
  ["US ten-year yield history", "https://portfolio-terminal.com/markets/10-year-treasury-yield/december-2026", "December 14 yield, rounded"],
];

export const num = (x: number) => x.toFixed(1);
export const pct = (x: number) => num(100 * x) + "%";
export const usd = (x: number) => "$" + x.toFixed(2);
export const delta = (x: number) => (x > 0 ? "+" : "") + pct(x);
export const implied = value(base, hurdle);
export const slowerCash = value({ ...base, conversion: base.conversion.map(c => c - 0.05) });
export const lowerMargin = value({ ...base, gross: base.gross.map(m => m - 0.05) });
export const higherRate = { ...base, discount: 0.12 };
export const baseStart = base.years[0];

export function Cite({ id, zh = false }: { id: number; zh?: boolean }) {
  return <sup><a href={"#source-" + id} aria-label={(zh ? "来源 " : "Source ") + id}>[{id}]</a></sup>;
}

export function Table({ label, cols, rows }: { label: string; cols: string[]; rows: string[][] }) {
  return (
    <div className={styles.scroll} tabIndex={0} role="region" aria-label={label}>
      <table>
        <caption>{label}</caption>
        <thead><tr>{cols.map(c => <th scope="col" key={c}>{c}</th>)}</tr></thead>
        <tbody>{rows.map(([first, ...rest]) => (
          <tr key={first}><th scope="row">{first}</th>
            {rest.map((cell, i) => <td key={cols[i + 1]}>{cell}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export function Paths({ zh = false }: { zh?: boolean }) {
  const max = Math.ceil(Math.max(...results.flatMap(r => r.years.map(y => y.revenue))) / 200) * 200;
  return (
    <figure className={styles.chart}>
      <figcaption>{zh ? "三种情景下的营收预测（十亿美元）" : "Revenue paths · $ billions"}</figcaption>
      {["FY27E", "FY28E", "FY29E", "FY30E", "FY31E", "FY32E"].map((year, i) => (
        <div key={year} className={styles.group}>
          <strong>{year}</strong>
          <div>{results.map(r => {
            const sales = i ? r.years[i - 1].revenue : startRevenue;
            return <div key={r.name} className={styles.line}>
              <span>{zh ? caseName(r.name) : r.name}</span><div><i style={{ width: (sales / max * 100) + "%" }} /></div>
              <b>{num(sales)}</b>
            </div>;
          })}</div>
        </div>
      ))}
      <small>{zh ? "三种情景从同一个 2027 财年估计值出发。各年均以零为起点，采用同一比例尺。" : "All cases start at the same FY27 estimate. A common zero baseline keeps the scale comparable."}</small>
    </figure>
  );
}

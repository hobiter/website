import type { ReactNode } from "react";
import { chips, priceDate as defaultPriceDate, project, requiredGrowth, revenueAnchor, type Chip, type Ticker } from "./data";
import { TsmcStory } from "../tsmc-complete-fundamental-analysis/TsmcStory";
import { FinancialTrends } from "../_chip-trends/FinancialTrends";
import { BalanceValuation } from "../_chip-trends/BalanceValuation";
import { DeepSnapshot, DeepIndustry, DeepHistory, DeepValuation, FilingInventory, QuarterlyGrowth, ForecastCashBridge } from "../_chip-trends/DeepResearch";
import { TechnologyDiagram } from "../_chip-trends/TechnologyDiagram";

const usd = (x: number) => "$" + x.toFixed(2);
const pct = (x: number) => (x * 100).toFixed(1) + "%";
const num = (x: number) => x.toLocaleString("en-US", { maximumFractionDigits: 3 });
const underline = "underline underline-offset-4";
const cell = "px-3 py-2 text-right whitespace-nowrap";

export function ResearchUpdate({
  ticker, zh = false, children,
}: { ticker: Ticker; zh?: boolean; children: ReactNode }) {
  const r: Chip = chips[ticker];
  const priceDate = r.priceDate ?? defaultPriceDate;
  const t = (en: string, cn: string) => zh ? cn : en;
  const lang = zh ? 1 : 0;
  const path = "/research/" + r.slug + "-complete-fundamental-analysis";
  const local = ticker === "TSM" ? "NT$" : "$";
  const epsLabel = t("Diluted EPS","稀释 EPS");
  const metric = [
    [t("Latest quarterly sales","最新季度营收"),local + num(r.revenue) + "B",pct(r.revenue / r.priorRevenue - 1) + t(" YoY"," 同比")],
    [t("Gross margin","毛利率"),r.gross + "%",t("Reported","实际值")],
    [epsLabel,local + r.eps.toFixed(2),t("Prior year: ","上年同期：") + local + r.priorEps.toFixed(2)],
    [t("U.S. reference close","美国市场参考收盘价"),usd(r.close),priceDate],
  ];
  return <div lang={zh ? "zh-CN" : "en"}>
    <section aria-labelledby="chip-update-title" className="chip-research-layout mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-8">
      <header className="space-y-4">
        <nav className="flex flex-wrap gap-5 text-sm" aria-label={t("Research navigation","研究导航")}>
          <a href="/research" className={underline}>{t("Research library","研究目录")}</a>
          <a href={path + (zh ? "" : "/zh")} className={underline}>{t("中文","English")}</a>
          <a href="#previous-edition" className={underline}>{t("Previous edition and financial history","上一版研究与财务历史")}</a>
        </nav>
        <p className="text-sm">{t("Research update","研究更新")} · {priceDate} · {r.period}</p>
        <h1 id="chip-update-title" className="text-3xl font-bold sm:text-4xl">{r.name} ({ticker}) {t("Fundamental Analysis","基本面研究")}</h1>
        <p className="max-w-4xl text-lg">{r.thesis[lang]}</p>
      </header>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metric.map(([label,value,detail])=><div key={label} className="rounded-md border border-zinc-300 p-3 dark:border-zinc-700"><dt className="text-sm">{label}</dt><dd className="text-xl font-semibold tabular-nums">{value}</dd><dd className="text-sm">{detail}</dd></div>)}
      </dl>
      <DeepSnapshot ticker={ticker} zh={zh}/>
      <section>
        <h2 className="mb-3 text-xl font-semibold">{t("Quarterly evidence","季度经营数据")}</h2>
        <dl className="grid gap-x-6 sm:grid-cols-2">
          {r.facts.map(([label,value])=><div key={label[0]} className="flex flex-wrap justify-between gap-2 border-b border-zinc-300 py-2 dark:border-zinc-700"><dt>{label[lang]}</dt><dd className="font-semibold tabular-nums">{value}</dd></div>)}
        </dl>
      </section>
      <DeepHistory ticker={ticker} zh={zh} part="quarterly"/>
      <QuarterlyGrowth ticker={ticker} zh={zh}/>
      <DeepHistory ticker={ticker} zh={zh} part="annual"/>
      <section className="space-y-4">
        <FinancialTrends ticker={ticker} zh={zh} source={r.sources[0][1]} historyOnly
          anchor={ticker==='AVGO'?["FY2026 annual report: actual revenue","2026 财年年报：实际营收"]:["Quarterly report: nine-month actuals plus Q4 guidance midpoint","季度财报：前九个月实际值加第四季指引中点"]}
          input={{fiscalYear:r.fiscal,salesBillions:revenueAnchor(r),sharesBillions:r.shares,scenarios:r.cases}} />
      </section>
      <section id="management-guidance" className="space-y-2"><h2 className="text-2xl font-semibold">{t("Management guidance","管理层指引")}</h2>
        <p className="mt-4"><strong>{t("Management outlook: ","管理层指引：")}</strong>{r.guidance[lang]} <a href={r.sources[0][1]} className={underline}>{r.release}</a></p>
      </section>
      <BalanceValuation ticker={ticker} zh={zh} price={r.close} fx={r.ads?r.ads.ratio/r.ads.twdPerUsd:1} input={{fiscalYear:r.fiscal,salesBillions:revenueAnchor(r),sharesBillions:r.shares,scenarios:r.cases}} historyOnly/>
      <section className="max-w-4xl space-y-2">
        <h2 className="text-xl font-semibold">{t("Products and operating results","产品与经营表现")}</h2><p>{r.drivers[lang]}</p>
        <h3 className="pt-2 font-semibold">{t("Cash flow and risk factors","现金流与经营风险")}</h3><p>{r.risk[lang]}</p>
      </section>
      {ticker === "TSM" && <TsmcStory zh={zh} close={r.close} />}
      <DeepIndustry ticker={ticker} zh={zh}/>
      <TechnologyDiagram ticker={ticker} zh={zh}/>
      <DeepHistory ticker={ticker} zh={zh} part="ownership"/>
      <DeepHistory ticker={ticker} zh={zh} part="valuation"/>
      <DeepValuation ticker={ticker} zh={zh}/>
      <ForecastCashBridge ticker={ticker} zh={zh}/>
      {ticker==='TSM'&&<p className="text-sm">{t('TSMC exception: no separate stock-compensation adjustment is modeled; the cash-flow bridge uses conventional CFO less cash capital expenditure. The stock compensation column remains unavailable.','台积电例外：模型未单独调整股权激励，现金流调节使用常规经营现金流减现金资本支出。股权激励栏保留空值。')}</p>}
      <FilingInventory ticker={ticker} zh={zh}/>
      <details className="space-y-4 rounded-md border p-3">
        <summary className="cursor-pointer font-medium">{t('Prior constant-growth valuation model (reference)','旧版固定增速估值模型（参考）')}</summary>
        <h2 className="text-xl font-semibold">{t("Five- and ten-year valuation scenarios","五年与十年估值情景")}</h2>
        <p>{ticker==='AVGO'?t("Revenue anchor: FY2026 reported full-year sales.","营收起点：2026 财年实际全年营收。"):t("The estimated annual revenue combines nine months of reported sales with the midpoint of Q4 guidance.","全年营收估算采用前九个月实际营收加第四季度指引中值。")} {local}{num(revenueAnchor(r))}B · FY{r.fiscal} · {t("Starting modeled shares","模型起始股数")} {num(r.shares)}B.</p>
        <p className="text-sm">{ticker === "TSM" ? t("Revenue and net income remain in TWD. One ADS represents five ordinary shares; divide TWD per ADS by the modeled NT$31.80/USD. At NT$35/USD, USD values are about 9.1% lower, all else equal.","营收和净利润以新台币计。每 ADS 对应 5 股普通股，每 ADS 新台币价值以 31.80 汇率折为美元。若汇率为每美元 35 新台币，按相同的本币盈利计算，美元价值约低 9.1%。") : t("Revenue, earnings and valuation are in USD.","营收、盈利和估值均以美元计。")}</p>
        <div className="overflow-x-auto" role="region" tabIndex={0} aria-label={t("Valuation scenarios table","估值情景表")}>
          <table className="w-full text-sm tabular-nums">
            <thead><tr className="border-b">{[t("Case / FY","情景／财年"),t("Sales CAGR","营收增速"),t("Net margin","净利率"),t("Share CAGR","股数增速"),t("Exit P/E","退出市盈率"),t("Sales (B)","营收（十亿）"),t("Net income (B)","净利（十亿）"),ticker === "TSM" ? "EPS/ADS ($)" : "EPS ($)",t("Exit price","期末价格"),t("Annualized price return","价格年化回报")].map((v,i)=><th scope="col" key={v} className={i === 0 ? "px-3 py-2 text-left" : cell}>{v}</th>)}</tr></thead>
            <tbody>{r.cases.flatMap((c,i)=>[5,10].map(years=>{
              const v = project(r,c,years);
              return <tr key={i + ":" + years} className="border-b border-zinc-300 dark:border-zinc-700">
                <th scope="row" className="whitespace-nowrap px-3 py-2 text-left">{[t("Bear","悲观"),t("Base","基准"),t("Bull","乐观")][i]} · {r.fiscal + years}</th>
                {[pct(c[0]),pct(c[1]),pct(c[2]),c[3]+"×",num(v.sales),num(v.income),usd(v.eps),usd(v.value),pct(v.annualized)].map((value,j)=><td className={cell} key={j}>{value}</td>)}
              </tr>;
            }))}</tbody>
          </table>
        </div>
        <p><strong>{t("Reverse valuation: ","反推估值：")}</strong>{t("To earn a 10% annualized five-year price return with the base margin, share count trajectory and exit multiple unchanged, sales must grow ","按照基准净利率、股数变化和退出倍数，五年实现 10% 价格年化回报需要营收年增速达到 ")}<strong>{pct(requiredGrowth(r,.10,5))}</strong>.</p>
        <p className="text-sm">{t("Revenue and shares grow at separate rates. The exit price equals forecast EPS times the assumed P/E. This model illustrates price changes alone. Dividends, taxes and trading costs are separate from the calculation. Management guidance appears above.","营收和股数分别按各自的增速复合增长。期末价格等于预测每股收益乘以假设市盈率。模型仅测算股价变化，股息、税费和交易成本另计。管理层指引见上文。")}</p>
      </details>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t("Sources and price context","来源与股价背景")}</h2>
        <p>{t("Regular-session closes (2026-10-30 to ","常规时段收盘价（2026-10-30 至 ")}{priceDate}): {usd(r.october)} → {usd(r.close)} ({pct(r.close/r.october-1)}). {t("This figure measures the change between two closing prices. Peak drawdown uses the highest close, and total return includes dividends.","这里计算两个交易日收盘价之间的涨跌幅。峰值回撤以最高收盘价为起点，总回报还包含股息。")}</p>
        <ul className="list-disc space-y-1 pl-5">
          {r.sources.map(([label,url],i)=><li key={url}><a href={url} className={underline}>{label[lang]}</a>{i===0 ? " · " + r.release : ""}</li>)}
          <li><a href={ticker === "TSM" ? "https://stockanalysis.com/stocks/tsm/history/" : "https://finabase.io/symbol/" + ticker.toLowerCase() + "/history"} className={underline}>{t("Historical market closes","市场历史收盘价")}</a></li>
        </ul>
      </section>
    </section>
    <details id="previous-edition" className="mx-auto mb-10 max-w-6xl rounded-md border border-zinc-300 dark:border-zinc-700">
      <summary className="cursor-pointer px-4 py-4 font-semibold">{t("Previous edition: historical financials, filing inventory and prior DCF","上一版：历史财务、申报文件与旧版 DCF")}</summary>
      <p className="px-4 pb-4 text-sm">{t("The archived report preserves its original date, prices and assumptions. Use the update above for the current snapshot.","归档报告保留原日期、价格与假设。当前研究截点请以上方更新为准。")}</p>
      {children}
    </details>
  </div>;
}

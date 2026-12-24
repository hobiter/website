import data from "./data.json";
import { guided, guidedForecast, type GuidedTicker } from "./guided";
import { Complete } from "./ResearchDetails";
import { PriceHistory } from "./PriceHistory";
import { AnnualOperatingView } from "./AnnualOperatingView";
import { ResearchTable as Table } from "../_chip-trends/ResearchTable";
import { Plot } from "../_chip-trends/DeepResearch";
import { history } from "./complete";

const num = (x?: number | null) =>
  x == null ? "—" : x.toLocaleString("en-US", { maximumFractionDigits: 3 });
const pct = (x: number | null) =>
  x == null ? "—" : (100 * x).toFixed(1) + "%";
export default function GuidedReport({
  t,
  zh,
}: {
  t: GuidedTicker;
  zh: boolean;
}) {
  const l = (en: string, cn: string) => (zh ? cn : en),
    i = zh ? 1 : 0,
    c = guided[t],
    d = data[t],
    q = history(t, false),
    a = history(t, true);
  const price = d.price;
  const cases = [0, 1, 2].map((s) => guidedForecast(t, price, s));
  const names = zh ? ["悲观", "基准", "乐观"] : ["Bear", "Base", "Bull"];
  const sales =
    t === "AGNC"
      ? l("Net interest income", "净利息收入")
      : l("Revenue", "收入");
  const header = (x: string) => (
    <h2 className="pt-4 text-xl font-semibold">{x}</h2>
  );
  const fin = (annual: boolean) => {
    const rows = annual ? a : q,
      title = annual
        ? l("Annual Financials", "年度财报")
        : l("Quarterly Financials", "季度财报");
    return (
      <section className="space-y-4">
        {header(title)}
        <div className="grid gap-4 md:grid-cols-3">
          {(
            [
              ["rev", sales],
              ["fcf", "FCF"],
              ["eps", "EPS"],
            ] as const
          )
            .filter(([k]) => rows.some((r) => r[k] != null))
            .map(([k, label]) => (
              <Plot
                key={k}
                title={label}
                labels={rows.map((r) => r.label)}
                series={[
                  {
                    label: k === "eps" ? "USD" : "USD M",
                    color: "#168b78",
                    values: rows.map((r) => r[k]),
                  },
                ]}
              />
            ))}
        </div>
        <Table
          title={title}
          heads={[
            "FY",
            sales,
            "YoY",
            l("Gross", "毛利"),
            l("Operating", "营业利润"),
            l("Net", "净利润"),
            "EPS",
            "CFO",
            "Capex",
            "FCF",
            "SBC",
          ]}
          rows={rows
            .slice()
            .reverse()
            .map((r) => [
              <a key={r.label} className="underline" href={r.source}>
                {r.label}
              </a>,
              num(r.rev),
              pct(r.revYoY),
              ...[r.gross, r.op, r.net, r.eps, r.cfo, r.cap, r.fcf, r.sbc].map(
                num,
              ),
            ])}
        />
        <Complete t={t} zh={zh} part={annual ? "annual" : "quarter"} />
      </section>
    );
  };
  const last = q.at(-1)!;
  return (
    <article
      className="chip-research-layout mx-auto max-w-6xl space-y-5 px-4 py-10"
      lang={zh ? "zh-CN" : "en"}
    >
      <nav className="flex justify-between underline">
        <a href="/research">{l("Research", "研究库")}</a>
        <a
          href={
            "/research/" +
            c.slug +
            "-complete-fundamental-analysis" +
            (zh ? "" : "/zh")
          }
        >
          {zh ? "English" : "中文"}
        </a>
      </nav>
      <header className="space-y-3">
        <p>
          {t} · {last.label} · {d.date}
        </p>
        <h1 className="text-3xl font-bold">
          {c.name[i]} ({t}) {l("Fundamental Analysis", "基本面研究")}
        </h1>
      </header>
      <Table
        title={l("Market snapshot", "市场数据")}
        heads={[
          l("Price", "股价"),
          l("Market cap · USD M", "市值 · 百万美元"),
          l("Shares · M", "在外股数 · 百万"),
          l("Share count date", "股数日期"),
          l("YTD drawdown", "年内高点回撤"),
          l("Price / base Y1 metric", "股价／首年基准指标"),
        ]}
        rows={[
          [
            num(price),
            num(price * d.shares),
            num(d.shares),
            d.asof,
            pct(price / d.peak - 1),
            num(price / cases[1].rows[0].value),
          ],
        ]}
      />
      <PriceHistory ticker={t} zh={zh} />
      <p>
        {l(
          "Financial figures in USD millions except per share. Dashes indicate unavailable or inapplicable metrics.",
          "除每股数据外，财务数据单位为百万美元。横线表示数据缺失或口径不适用。",
        )}
      </p>
      {t === "AGNC" && (
        <p>
          {l(
            "Historical revenue column uses net interest income. Reported debt is repo financing where available. GAAP EPS includes mark-to-market moves; industrial FCF, P/S and EV are not investment anchors.",
            "历史收入字段采用净利息收入；债务有披露时取回购融资。GAAP EPS 包含按市值计价变动，不使用工业企业 FCF、市销率或 EV 作为投资锚。",
          )}
        </p>
      )}
      {t === "ARE" && (
        <p>
          {l(
            "Historical EPS includes real-estate impairments. Reported capex and FCF below are incomplete where construction or other reinvestment cannot be captured on the same basis. The forecast uses adjusted FFO, not GAAP EPS.",
            "历史 EPS 含房地产减值。建设和其他再投资未能按一致口径取得时，资本开支及自由现金流不完整。预测使用调整后 FFO，不使用 GAAP EPS。",
          )}
        </p>
      )}
      {fin(false)}
      {fin(true)}
      {header(l("Company guidance", "公司指引"))}
      <section id="company-guidance">
        <Table
          title={l("Next quarter and future years", "下一季度及未来年度")}
          heads={[
            l("Period", "期间"),
            l("Company guidance and scope", "公司指引及口径"),
          ]}
          rows={c.guidance.map(([k, v]) => [k[i], v[i]])}
        />
        <a className="underline" href={c.source}>
          {l("Primary disclosure", "公司披露原文")}
        </a>
        {t === "AGNC" && (
          <a
            className="ml-4 underline"
            href="https://ir.agnc.com/stock-information/dividend-history"
          >
            {l("Dividend declarations", "股息公告")}
          </a>
        )}
      </section>
      <Complete t={t} zh={zh} part="balance" />
      <AnnualOperatingView ticker={t} zh={zh} />
      <Complete t={t} zh={zh} part="ownership" />
      <section className="space-y-4" id="guided-forecast">
        {header(l("5- and 10-year valuation", "五年及十年估值"))}
        <p>
          {l(
            "Year 1: FY2027. Beyond disclosed periods, growth and exit multiples are analyst assumptions. Returns include cumulative cash dividends without reinvestment. PV discounts dividends plus the modeled exit; it is not a free-cash-flow DCF.",
            "第一年为 2027 财年。公司未给指引的年份，增速和退出倍数是模型假设。总回报含累计现金股息，不再投资。现值折现股息和期末卖出价，不是自由现金流 DCF。",
          )}
        </p>
        <Table
          title={l("Scenario assumptions", "情景假设")}
          heads={[
            l("Case", "情景"),
            c.metric[i],
            "Y2–5",
            "Y6–10",
            l("Exit ×", "退出倍数"),
          ]}
          rows={cases.map((s, j) => [
            names[j],
            num(s.rows[0].value),
            pct(s.g),
            pct(s.h),
            num(s.multiple),
          ])}
        />
        <Plot
          title={c.metric[i]}
          labels={cases[1].rows.map((r) => "Y" + r.year)}
          series={cases.map((s, j) => ({
            label: names[j],
            color: ["#b54857", "#168b78", "#6475c5"][j],
            values: s.rows.map((r) => r.value),
          }))}
        />
        <Table
          title={l("Annual scenario paths", "三种情景逐年预测")}
          heads={[
            l("Case / year", "情景／年"),
            sales,
            c.metric[i],
            l("Dividend/share", "每股股息"),
            l("Exit price", "期末价"),
            l("Annualized total return", "年化总回报"),
          ]}
          rows={cases.flatMap((s, j) =>
            s.rows.map((r) => [
              names[j] + " Y" + r.year,
              num(r.revenue),
              num(r.value),
              num(r.div),
              num(r.exit),
              pct(r.totalCagr),
            ]),
          )}
        />
        <Table
          title={l("Valuation and 15% hurdle", "估值和 15% 回报门槛")}
          heads={[
            l("Case / horizon", "情景／期限"),
            l("Exit price", "期末价"),
            l("Price CAGR", "股价 CAGR"),
            l("Total CAGR", "总回报 CAGR"),
            "PV @10%",
            l("Required metric for 15% IRR", "15% IRR 所需指标"),
          ]}
          rows={cases.flatMap((s, j) =>
            [s.five, s.ten].map((r) => [
              names[j] + " " + r.year + "Y",
              num(r.exit),
              pct(r.priceCagr),
              pct(r.totalCagr),
              num(r.pv),
              num(r.required15),
            ]),
          )}
        />
        <Table
          title={l("10-year exit PV sensitivity", "十年期退出估值敏感性")}
          heads={[l("Discount rate", "折现率"), ...names]}
          rows={[0.08, 0.09, 0.1, 0.11, 0.12].map((rate) => [
            pct(rate),
            ...[0, 1, 2].map((s) =>
              num(guidedForecast(t, price, s, rate).ten.pv),
            ),
          ])}
        />
      </section>
      {header(
        l(
          "Bear / base / bull · risks and opportunities",
          "悲观／基准／乐观 · 风险与机会",
        ),
      )}
      {c.drivers.map(([k, v]) => (
        <section key={k[0]} className="space-y-1">
          <h3 className="font-semibold">{k[i]}</h3>
          <p>{v[i]}</p>
        </section>
      ))}
      <Complete t={t} zh={zh} part="audit" />
    </article>
  );
}

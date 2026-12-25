import { Plot } from "../_chip-trends/DeepResearch";
import { ResearchTable as Table } from "../_chip-trends/ResearchTable";
import {
  history,
  forecast,
  hurdle,
  growth,
  ratio,
  type Company,
} from "./complete";
import data from "./data.json";

type V = number | null | undefined;
const num = (x: V) =>
  x == null || !Number.isFinite(x)
    ? "—"
    : x.toLocaleString("en-US", { maximumFractionDigits: 3 });
const pct = (x: V) => (x == null ? "—" : (100 * x).toFixed(1) + "%");
type Row = ReturnType<typeof history>[number];
type Field = Exclude<
  keyof Row,
  | "release"
  | "label"
  | "end"
  | "form"
  | "filed"
  | "priceDate"
  | "source"
  | "weightedEstimated"
  | "comparisonDifference"
  | "epsEstimated"
>;
const colors = ["#b54857", "#168b78", "#6475c5"];
export function Complete({
  t,
  zh,
  part,
}: {
  t: Company;
  zh: boolean;
  part:
    | "snapshot"
    | "quarter"
    | "annual"
    | "balance"
    | "ownership"
    | "forecast"
    | "audit";
}) {
  const l = (en: string, cn: string) => (zh ? cn : en),
    d = data[t],
    a = history(t, true),
    q = history(t, false),
    last = q.at(-1)!;
  const title = (name: string) => (
    <h2 className="pt-4 text-xl font-semibold">{name}</h2>
  );
  const chart = (
    rows: Row[],
    name: string,
    fields: [Field, string][],
    percent = false,
  ) => (
    <Plot
      key={name}
      title={name}
      labels={rows.map((r) => r.label)}
      format={percent ? pct : num}
      series={fields.map(([key, label], i) => ({
        label,
        color: colors[i],
        values: rows.map((r) => r[key]),
      }))}
    />
  );
  const grid = "grid gap-5 md:grid-cols-2";
  const both = (fn: (rows: Row[], name: string) => React.ReactNode) =>
    [q, a].map((rows, i) => (
      <section className="space-y-4" key={i}>
        {fn(rows, i ? l("Annual · ", "年度 · ") : l("Quarterly · ", "季度 · "))}
      </section>
    ));
  if (part === "snapshot") {
    const base = forecast(t, 0, 5);
    return (
      <Table
        title={l("Price and ownership", "市价和股权")}
        heads={[
          "TTM P/E",
          l("Model FPE", "模型 FPE"),
          "P/B",
          l("YTD peak", "年内收盘高点"),
          l("Drawdown", "回撤"),
          l("Shares YoY", "股数同比"),
          "5Y IRR",
        ]}
        groupSize={4}
        rows={[
          [
            num(
              ratio(
                d.price,
                q.slice(-4).reduce((s, r) => s + r.eps!, 0),
              ),
            ),
            num(ratio(d.price, base.path[0].eps)),
            num(ratio(d.price * d.shares, last.book)),
            num(d.peak),
            pct(d.price / d.peak - 1),
            pct(last.yoy),
            pct(base.irr),
          ],
        ]}
      />
    );
  }
  if (part === "annual" || part === "quarter") {
    const annual = part === "annual",
      r = annual ? a : q;
    const fields: [Field, string][] = [
      ["rev", l("Sales", "收入")],
      ["gross", l("Gross profit", "毛利")],
      ["op", l("Operating income", "营业利润")],
      ["net", l("Net income", "净利润")],
      ["eps", "EPS"],
      ["cfo", "CFO"],
      ["fcf", "FCF"],
      ["cap", "Capex"],
      ["rd", "R&D"],
      ["sbc", "SBC"],
      ["buy", l("Buybacks", "回购")],
      ["div", l("Dividends", "股息")],
      ["shares", l("Shares", "股数")],
    ];
    return (
      <section className="space-y-4" data-history={part}>
        <Table
          title={l("Profitability and financing", "盈利与融资明细")}
          heads={[
            "FY",
            l("Gross", "毛利"),
            l("Operating", "营业利润"),
            l("Net %", "净利率"),
            "SBC",
            l("Buybacks", "回购"),
            l("Issue proceeds", "发行或行权所得"),
            l("Dividends", "股息"),
            l("Shares", "在外股数"),
            "EPS*",
          ]}
          rows={r
            .map((x) => [
              x.label,
              num(x.gross),
              num(x.op),
              pct(x.netMargin),
              num(x.sbc),
              num(x.buy),
              num(x.issuance),
              num(x.div),
              num(x.shares),
              x.release && !x.epsEstimated ? (
                <a key={x.label} className="underline" href={x.release}>
                  {num(x.eps)}
                </a>
              ) : (
                num(x.eps) + (x.epsEstimated ? "*" : "")
              ),
            ])
            .reverse()}
        />
        {annual ? (
          <Table
            title={l("Annual growth checkpoints", "年度复合增速")}
            heads={["FY", r.at(-1)!.label, "1Y", "3Y", "5Y", "10Y"]}
            rows={fields.map(([key, label]) => [
              label,
              num(r.at(-1)![key]),
              ...[1, 3, 5, 10].map((n) =>
                pct(growth(r.at(-1)![key], r.at(-1 - n)?.[key], n)),
              ),
            ])}
          />
        ) : (
          <Table
            title={l("Sequential and year-over-year change", "环比和同比")}
            heads={[
              "FY",
              "Rev QoQ",
              "Rev YoY",
              "FCF QoQ",
              "FCF YoY",
              "EPS QoQ",
              "EPS YoY",
            ]}
            rows={r
              .map((x) => [
                x.label,
                ...[
                  x.revQoQ,
                  x.revYoY,
                  x.fcfQoQ,
                  x.fcfYoY,
                  x.epsQoQ,
                  x.epsYoY,
                ].map(pct),
              ])
              .reverse()}
          />
        )}
        {annual && (
          <Table
            title={l("Year-over-year change by fiscal year", "逐财年同比")}
            heads={["FY", "Revenue YoY", "FCF YoY", "EPS YoY"]}
            rows={r
              .map((x) => [
                x.label,
                pct(x.revYoY),
                pct(x.fcfYoY),
                pct(x.epsYoY),
              ])
              .reverse()}
          />
        )}
        <div className={grid}>
          {chart(
            r,
            l("Margins", "利润率"),
            [
              ["grossMargin", l("Gross", "毛利率")],
              ["opMargin", l("Operating", "营业利润率")],
              ["netMargin", l("Net", "净利率")],
            ],
            true,
          )}
          {chart(r, l("Cash and investment", "现金流与投资"), [
            ["cfo", "CFO"],
            ["cap", "Capex"],
            ["fcf", "FCF"],
          ])}
          {chart(r, l("Capital allocation", "资本配置"), [
            ["buy", l("Buybacks", "回购")],
            ["div", l("Dividends", "股息")],
            ["sbc", "SBC"],
          ])}
          {chart(
            r,
            l("Earnings and R&D", "利润与研发"),
            fields.slice(2, 4).concat([fields[8]]),
          )}
          {(["rev", "fcf", "eps"] as const).map((k) =>
            chart(
              r,
              k.toUpperCase() + (annual ? " · YoY" : " · YoY / QoQ"),
              annual
                ? [[`${k}YoY`, "YoY"]]
                : [
                    [`${k}YoY`, "YoY"],
                    [`${k}QoQ`, "QoQ"],
                  ],
              true,
            ),
          )}
        </div>
      </section>
    );
  }
  if (part === "balance")
    return both((r, name) => (
      <>
        <Table
          title={name + l("Debt and liquidity", "负债与流动性")}
          heads={[
            "FY",
            l("Assets", "总资产"),
            l("Book equity", "账面权益"),
            l("Book/share", "每股账面权益"),
            l("Cash", "现金"),
            l("Short investments", "短期投资"),
            l("Long investments", "长期投资"),
            l("Current liquidity", "流动资金"),
            l("All liquidity", "含长期投资"),
            l("Debt", "有息债务"),
            l("Net debt", "净债务"),
            l("Operating leases", "经营租赁负债"),
          ]}
          rows={r
            .map((x) => [
              x.label,
              ...[
                x.assets,
                x.book,
                ratio(x.book, x.shares),
                x.cash,
                x.current,
                x.long,
                x.liquidity,
                x.liquid,
                x.debt,
                x.netDebt,
                x.lease,
              ].map(num),
            ])
            .reverse()}
        />
        <div className={grid}>
          {chart(r, name + l("Assets and equity", "资产与权益"), [
            ["assets", l("Assets", "资产")],
            ["book", l("Equity", "权益")],
          ])}
          {chart(r, name + l("Liquidity", "流动性"), [
            ["liquid", l("Cash + investments", "现金与投资")],
            ["debt", l("Debt", "债务")],
            ["lease", l("Leases", "租赁")],
          ])}
        </div>
      </>
    ));
  if (part === "ownership")
    return (
      <>
        {both((r, name) => (
          <>
            <Table
              title={name + l("Ownership dilution", "持股稀释")}
              heads={[
                "FY",
                l("Shares", "股数"),
                l("Public float", "公众流通股"),
                l("Basic average", "基本加权股数"),
                l("Diluted average", "摊薄加权股数"),
                "Δ YoY",
                "YoY",
                "Δ QoQ",
                "QoQ",
                l("Cumulative", "累计稀释"),
              ]}
              rows={r
                .map((x) => [
                  x.label,
                  num(x.shares),
                  num(x.float),
                  num(x.basic),
                  num(x.dil),
                  num(x.deltaY),
                  pct(x.yoy),
                  num(x.deltaQ),
                  pct(x.qoq),
                  pct(x.dilution),
                ])
                .reverse()}
            />
            <div className={grid}>
              {chart(r, name + l("Ownership", "股数"), [
                ["shares", l("Outstanding", "在外")],
                ["dil", l("Diluted average", "摊薄均股")],
              ])}
              {chart(
                r,
                name + l("Cumulative dilution", "累计稀释"),
                [["dilution", "%"]],
                true,
              )}
            </div>
          </>
        ))}
        {title(l("Historical valuation", "历史估值"))}
        <p>
          {l(
            "Quarterly multiples use four quarters. EV = market cap + funded debt − current liquidity. Public float in shares is not inferred from dollar values.",
            "季度倍数用最近四季。企业价值等于市值加有息债务减流动资金。公众流通股数不从流通市值反推。",
          )}
        </p>
        {both((r, name) => (
          <>
            <Table
              title={name + l("Valuation", "估值")}
              heads={[
                "FY",
                l("Price date", "行情日"),
                l("Close", "收盘价"),
                l("Market cap", "市值"),
                "P/E",
                "P/S",
                "P/B",
                "FCF %",
                "EV",
              ]}
              rows={r
                .map((x) => [
                  x.label,
                  x.priceDate,
                  num(x.price),
                  num(x.market),
                  num(x.pe),
                  num(x.ps),
                  num(x.pb),
                  pct(x.yield),
                  num(x.ev),
                ])
                .reverse()}
            />
            {/* Market cap remains a table field; price history is shown separately. */}
          </>
        ))}
      </>
    );
  if (part === "audit") {
    const keys = Object.keys(last).filter(
      (k) => !["label", "end", "form", "filed", "source"].includes(k),
    ) as (keyof Row)[];
    return (
      <section className="space-y-4" id="filing-inventory">
        {title(l("Filing inventory and coverage", "申报文件与覆盖率"))}
        <p>
          {l(
            "Pre-IPO common shares exclude convertible preferred. Conversion changes share counts without corresponding cash issuance. * EPS calculated from income and estimated diluted averages where separately reported figures are missing. No data is represented by a dash.",
            "上市前普通股不含可转换优先股。上市时转股会增加股数，跨上市期的变化不能全算作增发稀释。* 为缺少单季披露时按利润和估算摊薄均股计算的 EPS。缺项用横线表示。",
          )}
        </p>
        <Table
          title={l("Field coverage", "各字段覆盖")}
          heads={[l("Field", "字段"), "FY", "Q"]}
          rows={keys.map((k) => [
            k,
            ...[a, q].map(
              (r) => r.filter((x) => x[k] != null).length + "/" + r.length,
            ),
          ])}
        />
        <Table
          title={l("SEC filings", "SEC 申报清单")}
          heads={["FY", l("End", "期末"), l("Filed", "提交日"), "SEC"]}
          rows={[...q, ...a]
            .sort((x, y) => y.end.localeCompare(x.end))
            .map((x) => [
              x.label,
              x.end,
              x.filed,
              <a key={x.label} className="underline" href={x.source}>
                {x.form}
              </a>,
            ])}
        />
        {["csv", "json"].map((f) => (
          <a
            className="mr-6 underline"
            key={f}
            href={"/research/peer-data/" + t + "?format=" + f}
          >
            {l("Download ", "下载 ") + f.toUpperCase()}
          </a>
        ))}
      </section>
    );
  }
  const base = forecast(t, 0, 5);
  const cases = [-1, 0, 1].map((s) => forecast(t, s, 10)),
    all = [...[-1, 0, 1].map((s) => forecast(t, s, 5)), ...cases];
  const label = (s: number) =>
    (zh ? ["悲观", "基准", "乐观"] : ["Bear", "Base", "Bull"])[s + 1];
  const name = (v: typeof base) => label(v.s) + " " + v.n + "Y";
  const fields = [
    "revenue",
    "net",
    "eps",
    "economic",
    "fcf",
    "diluted",
  ] as const;
  const labels = [
    l("Sales", "收入"),
    l("Net", "净利润"),
    "EPS",
    l("Economic cash", "经济现金流"),
    "FCF",
    l("Diluted", "摊薄股数"),
  ];
  return (
    <section className="space-y-5" id="deep-valuation">
      {title(l("Earnings exits and economic cash", "盈利估值与经济现金流"))}
      <p>
        {l(
          "Y1 starts after the trailing four quarters. Sales follow the preceding scenarios. Net and SBC margins converge in five years. Capex follows last fiscal year’s sales ratio. EPS uses diluted shares; economic DCF uses current shares and subtracts SBC once. These are separate from the cash-multiple exits above.",
          "以近四季为基期，收入沿用前表。净利率和股权薪酬占比用五年过渡到假设值，资本开支占比沿用上财年。EPS 按摊薄股数计算，经济现金流 DCF 按当前股数计算并扣一次股权薪酬。此处按市盈率退出，独立于前面的现金流倍数法。",
        )}
      </p>
      {t === "HOOD" && (
        <p>
          {l(
            "Brokerage distributable earnings use 75% of net income after compensation. Settlement cash flows are not forecast.",
            "券商按扣薪酬后净利润的 75% 估算可分配利润，不预测客户结算现金流。",
          )}
        </p>
      )}
      <div className={grid}>
        {fields.map((k, i) =>
          t === "HOOD" && k === "fcf" ? null : (
            <Plot
              key={k}
              title={labels[i]}
              labels={cases[1].path.map((_, j) => "Y" + (j + 1))}
              series={cases.map((v, j) => ({
                label: label(v.s),
                color: colors[j],
                values: v.path.map((r) => r[k]),
              }))}
            />
          ),
        )}
      </div>
      <Table
        title={l("Annual forecasts · three scenarios", "三种情景逐年预测")}
        heads={[
          "Y",
          labels[0],
          l("Growth", "增速"),
          labels[1],
          l("Net %", "净利率"),
          labels[5],
          "EPS",
          "CFO",
          "Capex",
          "FCF",
          "SBC",
          labels[3],
          l("Dividend/share", "每股股息"),
          l("Funding/share", "每股补资"),
        ]}
        rows={cases.flatMap((v) =>
          v.path.map((r) => [
            label(v.s) + r.year,
            num(r.revenue),
            pct(r.growth),
            num(r.net),
            pct(r.netMargin),
            ...[
              r.diluted,
              r.eps,
              r.cfo,
              r.capex,
              r.fcf,
              r.sbc,
              r.economic,
              r.dividend,
              r.funding,
            ].map(num),
          ]),
        )}
      />
      <Table
        title={l("Growth checkpoints", "复合增速")}
        heads={["CAGR", ...labels.slice(0, 5)]}
        rows={all.map((v) => [
          name(v),
          ...[
            v.salesGrowth,
            v.netGrowth,
            v.epsGrowth,
            v.cashGrowth,
            v.fcfGrowth,
          ].map(pct),
        ])}
      />
      <Table
        title={l("DCF and shareholder returns", "DCF 与股东回报")}
        heads={[
          "Y",
          "P/E",
          l("Rate", "折现率"),
          "PV",
          "TV",
          "TV %",
          "DCF",
          l("Upside", "空间"),
          l("Exit", "期末价"),
          "CAGR",
          "IRR",
          l("Total", "累计回报"),
        ]}
        rows={all.map((v) => [
          name(v),
          v.multiple,
          pct(v.rate),
          num(v.pv),
          num(v.tv),
          pct(v.tv / v.fair),
          num(v.fair),
          pct(v.fair / d.price - 1),
          num(v.exit),
          pct(v.priceReturn),
          pct(v.irr),
          pct(v.total),
        ])}
      />
      <Table
        title={l("Reverse DCF and 15% hurdle", "反向 DCF 与 15% 回报门槛")}
        heads={[
          "Y",
          l("Implied", "隐含增速"),
          l("Base", "基准"),
          l("Gap", "差距"),
          "EPS 10%",
          "CAGR 10%",
          "EPS 15%",
          "CAGR 15%",
          l("Bear", "悲观"),
          l("Bull", "乐观"),
          l("Reward/risk", "收益风险比"),
        ]}
        rows={[5, 10].map((n) => {
          const v = forecast(t, 0, n),
            g = hurdle(t, n),
            bear = forecast(t, -1, n).total,
            bull = forecast(t, 1, n).total;
          return [
            n,
            pct(g),
            pct(v.salesGrowth),
            pct(g == null ? null : v.salesGrowth! - g),
            num(v.costEPS),
            pct(v.costGrowth),
            num(v.required),
            pct(v.needed),
            pct(bear),
            pct(bull),
            num(bear < 0 && bull > 0 ? -bull / bear : null),
          ];
        })}
      />
      <Table
        title={l(
          "10Y DCF · discount / terminal growth",
          "十年 DCF · 折现率与永续增速",
        )}
        heads={["%", "1.5%", "2.5%", "3.5%"]}
        rows={[0.09, 0.095, 0.1, 0.105, 0.11].map((r) => [
          pct(r),
          ...[0.015, 0.025, 0.035].map((g) =>
            num(forecast(t, 0, 10, r, g).fair),
          ),
        ])}
      />
    </section>
  );
}

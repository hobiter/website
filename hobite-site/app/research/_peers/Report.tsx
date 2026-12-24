import { Complete } from "./ResearchDetails";
import { AnnualOperatingView } from "./AnnualOperatingView";
import { PriceHistory } from "./PriceHistory";
import data from "./data.json";
import { profiles } from "./profiles";
import { model, implied, type Name, type Period } from "./model";
import { ResearchTable as Table } from "../_chip-trends/ResearchTable";
import { Plot } from "../_chip-trends/DeepResearch";

const num = (v?: number | null) =>
  v == null || !Number.isFinite(v)
    ? "—"
    : v.toLocaleString("en-US", { maximumFractionDigits: 3 });
const pct = (v?: number | null) =>
  v == null || !Number.isFinite(v) ? "—" : (100 * v).toFixed(1) + "%";
const url = (t: Name, zh: boolean) =>
  t === "RDDT"
    ? (zh ? "/zh" : "") + "/research/rddt-deep-fundamental-analysis"
    : "/research/" +
      profiles[t][0] +
      "-complete-fundamental-analysis" +
      (zh ? "/zh" : "");
const candidates: Name[] = ["NVDA", "MU", "SNDK", "VRT", "MRVL"];
export default function Report({
  ticker: t,
  zh,
}: {
  ticker: Exclude<Name, "NVDA">;
  zh: boolean;
}) {
  const l = (en: string, cn: string) => (zh ? cn : en);
  const compare = t !== "HOOD" && t !== "RDDT";
  const peers: Name[] = t === "CRDO" ? ["NVDA", "MRVL", "CRDO"] : candidates;
  const d = data[t],
    p = profiles[t],
    m = model(t),
    cap = d.price * d.shares;
  const q: Period[] = d.quarters,
    a: Period[] = d.years;
  const last = q[q.length - 1];
  const title = (s: string) => <h2 className="pt-5 text-xl font-bold">{s}</h2>;
  const bar = (
    title: string,
    rows: Period[],
    key: "rev" | "eps" | "fcf" | "dil" | "book",
  ) => (
    <Plot
      key={key}
      title={title}
      labels={rows.map((r) => r.label)}
      series={[
        {
          label:
            key === "eps"
              ? "USD"
              : key === "dil"
                ? l("Million shares", "百万股")
                : "USD M",
          values: rows.map((r) => r[key]),
          color: "#178877",
        },
      ]}
      format={(v) => num(v == null ? null : +v.toFixed(2))}
    />
  );
  const period = (r: Period) => (
    <a className="underline" href={r.source}>
      {r.label}
    </a>
  );
  const history = (rows: Period[], annual: boolean) => {
    const name = annual ? l("Annual", "年度") : l("Quarterly", "季度");
    const first = rows[0],
      end = rows[rows.length - 1],
      n = (rows.length - 1) / (annual ? 1 : 4);
    const metrics = ["rev", "fcf", "eps"] as const;
    const labels = {
      rev: l("Revenue", "收入"),
      fcf: l("Free cash flow", "自由现金流"),
      eps: "EPS",
    };
    return (
      <section className="space-y-4">
        {title(name + l(" results", "财报"))}
        <div className="grid gap-4 lg:grid-cols-3">
          {metrics.map((k) => bar(labels[k], rows, k))}
        </div>
        <Table
          title={first.label + " → " + end.label}
          heads={[name, l("Start", "起点"), l("End", "终点"), "CAGR"]}
          rows={metrics.map((k) => {
            const x = first[k],
              y = end[k];
            return [
              labels[k],
              num(x),
              num(y),
              pct(x && x > 0 && y && y > 0 ? (y / x) ** (1 / n) - 1 : null),
            ];
          })}
        />
        <Table
          title={name + l(" results and growth", "财务与增速")}
          heads={[
            "FY",
            labels.rev,
            "YoY",
            l("Gross %", "毛利率"),
            l("Op %", "营业利润率"),
            l("Net", "净利润"),
            "EPS",
            "YoY EPS",
            "R&D",
            "CFO",
            "Capex",
            "FCF",
            "YoY FCF",
            "FCF %",
          ]}
          rows={rows
            .map((r, i) => {
              const prev = rows[i - (annual ? 1 : 4)];
              const change = (k: (typeof metrics)[number]) => {
                const x = prev?.[k],
                  y = r[k];
                return pct(x && x > 0 && y != null ? y / x - 1 : null);
              };
              return [
                period(r),
                num(r.rev),
                change("rev"),
                pct(r.gross == null ? null : r.gross / r.rev),
                pct(r.op == null ? null : r.op / r.rev),
                num(r.net),
                num(r.eps),
                change("eps"),
                num(r.rd),
                num(r.cfo),
                num(r.cap),
                num(r.fcf),
                change("fcf"),
                pct(r.fcf == null ? null : r.fcf / r.rev),
              ];
            })
            .reverse()}
        />
      </section>
    );
  };
  const balance = (rows: Period[], name: string) => (
    <section className="space-y-3">
      {title(name)}
      <div className="grid gap-5 md:grid-cols-2">
        {bar(l("Book value", "账面权益"), rows, "book")}
        {bar(l("Diluted average", "摊薄加权平均股数"), rows, "dil")}
      </div>
      <Table
        title={name}
        heads={[
          "FY",
          l("Assets", "资产"),
          l("Book", "权益"),
          l("Debt", "债务"),
          l("Cash", "现金及等价物"),
          l("Cash + securities", "现金及证券"),
          l("Book/share¹", "每股权益¹"),
          l("Close", "收盘价"),
          "P/B¹",
        ]}
        rows={rows
          .map((r) => {
            const bv = r.book && r.shares ? r.book / r.shares : null;
            return [
              period(r),
              num(r.assets),
              num(r.book),
              num(r.debt),
              num(r.cash),
              num(r.liquid),
              num(bv),
              num(r.price),
              num(r.price && bv && bv > 0 ? r.price / bv : null),
            ];
          })
          .reverse()}
      />
    </section>
  );
  const ownership = (rows: Period[], name: string) => (
    <Table
      title={name}
      heads={[
        "FY",
        l("Outstanding¹", "在外股数¹"),
        "YoY",
        l("Basic avg", "基本均股"),
        l("Diluted avg", "摊薄均股"),
        "SBC",
        l("Buybacks", "回购"),
        l("Dividends", "股息"),
      ]}
      rows={rows
        .map((r, i) => {
          const prev = rows[i - (rows === a ? 1 : 4)]?.shares;
          return [
            period(r),
            num(r.shares),
            pct(prev && r.shares ? r.shares / prev - 1 : null),
            num(r.basic),
            num(r.dil),
            num(r.sbc),
            num(r.buy),
            num(r.div),
          ];
        })
        .reverse()}
    />
  );
  const scenarios = [-1, 0, 1].map((s) => model(t, s));
  const cases = zh ? ["低", "中", "高"] : ["Low", "Base", "High"];
  return (
    <article
      lang={zh ? "zh-CN" : "en"}
      className="chip-research-layout mx-auto max-w-6xl space-y-5 px-4 py-10 leading-7 text-zinc-900 dark:text-zinc-100"
    >
      <nav className="flex justify-between text-sm underline">
        <a href="/research">{l("Research", "研究库")}</a>
        <a href={url(t, !zh)}>{zh ? "English" : "中文"}</a>
      </nav>
      <header className="space-y-3 border-b pb-6">
        <div className="text-sm font-semibold text-teal-700 dark:text-teal-300">
          HOBITE / {t} · FY{last.label} · {d.date}
        </div>
        <h1 className="text-3xl font-bold">
          {p[zh ? 2 : 1]} ({t}) {l("Fundamental Analysis", "基本面研究")}
        </h1>
        <p>{p[zh ? 8 : 7]}</p>
      </header>
      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          [l("Close", "收盘价"), "$" + num(d.price)],
          [l("Market cap ($bn)", "市值（十亿美元）"), num(cap / 1000)],
          ["P/S TTM", num(cap / m.sales)],
          ["P/E TTM", num(cap / m.net)],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs">{k}</dt>
            <dd className="text-xl font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      <Complete t={t} zh={zh} part="snapshot" />
      <PriceHistory ticker={t} zh={zh} />
      <p className="text-sm">
        {l(
          "USD millions except per share; shares in millions. Market cap uses",
          "金额为百万美元，每股数据除外；股数为百万股。市值采用",
        )}{" "}
        {num(d.shares)} × ${num(d.price)} ({l("share reference", "股数参考日")}{" "}
        {d.asof}).{" "}
        {l("TTM sales / earnings / FCF", "近四季收入 / 净利润 / 自由现金流")}{" "}
        {num(m.sales)} / {num(m.net)} / {num(m.fcf)}.
      </p>
      {history(q, false)}
      <Complete t={t} zh={zh} part="quarter" />
      {history(a, true)}
      <Complete t={t} zh={zh} part="annual" />
      <AnnualOperatingView ticker={t} zh={zh} />
      {title(l("Company guidance", "公司指引"))}
      <a className="block underline" href={p[3]}>
        {p[zh ? 6 : 5]}
      </a>
      {balance(q, l("Quarterly balance sheet", "季度资产负债表"))}
      {balance(a, l("Annual balance sheet", "年度资产负债表"))}
      <Complete t={t} zh={zh} part="balance" />
      {title(l("Operating economics", "经营与现金流"))}
      {t === "RDDT" && (
        <Table
          title={l(
            "Q3 2025 → Q3 2026 · audience and pricing",
            "2025 至 2026 年第三季度 · 用户和变现",
          )}
          heads={[
            l("Market", "市场"),
            "DAUq 25 (M)",
            "DAUq 26 (M)",
            "ARPU 25 ($)",
            "ARPU 26 ($)",
            l("Sales 26 ($M)", "本季收入（百万美元）"),
          ]}
          rows={[
            [l("US", "美国"), 51.6, 50.7, 9.04, 13.82, 718.9],
            [l("International", "海外"), 64.4, 79.6, 1.84, 2.43, 176.1],
            [l("Global", "全球"), 116, 130.3, 5.04, 6.87, 895],
          ]}
        />
      )}
      {t === "CRDO" && (
        <Table
          title={l("Working capital · USD M", "营运资金 · 百万美元")}
          heads={[l("Item", "项目"), "FY26 Q4", "FY27 Q2", l("Change", "变动")]}
          rows={[
            [l("Receivables", "应收款"), 233.377, 385.877, 152.5],
            [l("Inventory", "存货"), 250.831, 397.249, 146.418],
          ]}
        />
      )}
      <p>{p[zh ? 10 : 9]}</p>
      {t === "CRDO" && (
        <>
          <Table
            title={l("Revenue by contracting party", "签约客户收入占比")}
            heads={[
              l("Customer", "客户"),
              "FY26 Q2",
              "FY27 Q2",
              "Δ pp",
              "FY26 H1",
              "FY27 H1",
            ]}
            rows={[
              ["A", "16%", "51%", "+35", "25%", "40%"],
              ["D", "42%", "12%", "−30", "38%", "22%"],
              ["E", "24%", "12%", "−12", "22%", "13%"],
            ]}
          />
          <p>
            {l(
              "A contract manufacturer can place orders for several end customers. A’s 51% is not a single cloud operator’s share. Unconditional purchases total $332.5m. If sales miss $645m while inventory rises above $397m, reassess the working-capital assumption. These are review thresholds, not forecasts.",
              "代工厂可能替多家终端客户下单，A 的 51% 不能直接算到某一家云厂商名下。无条件采购承诺为 3.33 亿美元。若下季收入低于指引下限 6.45 亿、库存同时超过 3.97 亿，需要重新估算备货占用的现金。这是模型复核条件。",
            )}
          </p>
          <a
            className="underline"
            href="https://www.sec.gov/Archives/edgar/data/1807794/000162828026076748/crdo-20261031.htm"
          >
            Credo · 10-Q
          </a>
        </>
      )}
      {t === "RDDT" && (
        <>
          <Table
            title={l("Geographic revenue · USD M", "分地区收入 · 百万美元")}
            heads={[
              l("Market", "市场"),
              "2025 Q3",
              "2026 Q3",
              "YoY",
              "2025 9M",
              "2026 9M",
            ]}
            rows={[
              [l("US", "美国"), 479.6, 718.9, "50%", 1202.3, 1882.6],
              [l("International", "海外"), 105.3, 176.1, "67%", 274.6, 480.7],
            ]}
          />
          <p>
            {l(
              "At 79.6m international daily users, another $0.25 of quarterly ARPU adds $19.9m before costs. At 50.7m US users, a $0.40 US ARPU decline would offset that gain. Watch ad prices and conversions alongside logged-in traffic. A quarter below $1bn sales or $480m adjusted EBITDA would miss guidance. Class A and B counts measure economic ownership, not voting power.",
              "按 7960 万海外日活算，每用户季度收入提高 0.25 美元，季度收入增加 1990 万美元。美国区只要每用户少收 0.40 美元，这部分增量就会被抵消。跟踪登录用户时，还要看广告单价和转化率。下季收入低于 10 亿美元或调整后 EBITDA 低于 4.8 亿，就低于公司指引。A、B 股合计反映经济权益，不能据此推算投票权。",
            )}
          </p>
        </>
      )}
      {(t === "CRDO" || t === "RDDT") && (
        <p>
          {l(
            "The base case assumes slower growth than the latest year and 2% annual net dilution. Every 1% of additional annual dilution reduces year-five cash per share by roughly 5% at unchanged cash flow. No funded debt is shown on the latest balance sheet; untagged historical debt is left blank.",
            "基准情景假设增速低于最近一年，每年净增发 2%。现金流不变时，年稀释率每增加 1 个百分点，第五年每股现金流就会少约 5%。最新资产负债表未单列有息借款，历史数据缺项留空。",
          )}
        </p>
      )}
      {title(l("Ownership and capital returns", "股权与资本回报"))}
      {ownership(q, l("Quarterly shares", "季度股数"))}
      {ownership(a, l("Annual shares", "年度股数"))}
      <Complete t={t} zh={zh} part="ownership" />
      <p className="text-sm">
        {l(
          "¹ Outstanding, not free float. HOOD and RDDT (A+B), and MRVL use filing cover counts near each period end. Other issuers use balance dates. EPS uses diluted averages. Historical prices are period-end closes, not prices on filing dates.",
          "¹ 在外股数不等于自由流通股。HOOD、RDDT（A+B）和 MRVL 取各期申报封面股数，其余取资产负债表日。EPS 用摊薄均股。历史价格为财期末收盘价，并非公告日价格。",
        )}
      </p>
      {title(
        l(
          "Five and ten years · model assumptions",
          "五年和十年预测 · 模型假设",
        ),
      )}
      <p>
        {l(
          "Start with trailing sales. Cash margin moves from",
          "从近四季收入起算。现金利润率从",
        )}{" "}
        {pct(m.start)}{" "}
        {l(
          "to the scenario margin over three years. Annual share change:",
          "用三年线性过渡到情景值。股数每年变化",
        )}{" "}
        {pct(p[4][4] / 100)}.{" "}
        {t === "HOOD"
          ? l(
              "Starting distributable profit = 75% of net income.",
              "起点取净利润的 75% 作为可分配利润。",
            )
          : l(
              "Starting cash = CFO less gross cash capex.",
              "起点为经营现金流扣除现金资本支出。",
            )}
      </p>
      <Plot
        title={l("Cash per share · USD", "每股现金流 · 美元")}
        labels={m.path.map((r) => "Y" + r.year)}
        series={scenarios.map((s, i) => ({
          label: cases[i],
          values: s.path.map((r) => r.per),
          color: ["#d45c60", "#168b78", "#6475c5"][i],
        }))}
      />
      <Table
        title={l(
          "Price return scenarios · no dividends",
          "股价回报情景 · 不含股息",
        )}
        heads={[
          l("Case", "情景"),
          "CAGR 1–5",
          "CAGR 6–10",
          l("Margin", "现金率"),
          l("Exit ×", "退出倍数"),
          "Y5 $",
          "CAGR 5Y",
          "Y10 $",
          "CAGR 10Y",
          "DCF $",
        ]}
        rows={scenarios.map((s, i) => [
          cases[i],
          pct(s.growth),
          pct((p[4][1] + (i - 1) * 2) / 100),
          pct(s.normal),
          s.exit,
          num(s.path[4].price),
          pct(s.path[4].cagr),
          num(s.path[9].price),
          pct(s.path[9].cagr),
          num(s.pv),
        ])}
      />
      <Table
        title={l("Base case · annual bridge", "基准逐年预测")}
        heads={[
          "Y",
          l("Revenue", "收入"),
          l("Margin", "现金率"),
          l("Cash flow", "现金流"),
          l("Shares", "股数"),
          "$/" + l("share", "股"),
          l("Exit price", "退出价"),
        ]}
        rows={m.path.map((r) => [
          r.year,
          num(r.revenue),
          pct(r.m),
          num(r.cash),
          num(r.shares),
          num(r.per),
          num(r.price),
        ])}
      />
      <p>
        {l(
          "Equity DCF discounts ten annual per-share cash proxies plus a 2.5% perpetuity. No separate cash or debt adjustment. At 10%, terminal value contributes",
          "股权 DCF 折现十年每股现金流，永续增速 2.5%，不另加现金或扣债务。折现率 10% 时终值占",
        )}{" "}
        {pct(m.terminal / m.pv)}.{" "}
        {l(
          "First five years’ sales CAGR required at the close, holding other base inputs fixed:",
          "其余假设不变，收盘价隐含前五年收入复合增速为",
        )}{" "}
        {pct(implied(t))}.
      </p>
      <Table
        title={l("DCF per share · discount rate", "每股 DCF · 折现率敏感性")}
        heads={["%", ...cases]}
        rows={[0.09, 0.1, 0.11].map((r) => [
          pct(r),
          ...[-1, 0, 1].map((s) => num(model(t, s, r).pv)),
        ])}
      />
      <Complete t={t} zh={zh} part="forecast" />
      {compare && (
        <section className="space-y-4">
          {title(l("Return hurdle versus NVIDIA", "跑赢英伟达的条件"))}
          <p>
            {l(
              t === "CRDO"
                ? "The alternative holds trailing cash margins constant. Credo and Marvell sell interconnect products; NVIDIA also captures accelerator and system revenue. Compare per-share returns, not revenue growth alone."
                : "All four trail NVIDIA in the base case. Vertiv comes closest. The memory comparison turns on margins: the model assumes a reversal of recent pricing gains. Holding today's trailing cash margin through year five instead gives the alternative below, with no change to sales growth or the exit multiple.",
              t === "CRDO"
                ? "下表假设近四季现金利润率维持五年。Credo 和迈威尔都卖互连产品，英伟达还销售加速卡和整机。这里比较每股回报。"
                : "基准情景下，四家公司都落后于英伟达，维谛最接近。美光和闪迪的差距主要来自模型假设存储涨价效应回落。下表把近四季现金利润率维持到第五年，收入增速和退出倍数保持不变。",
            )}
          </p>
          <Table
            title={l("Margin sensitivity · year five", "第五年利润率敏感性")}
            heads={[
              "Ticker",
              l("TTM margin", "近四季现金率"),
              l("Base CAGR", "基准年化"),
              l("Flat margin CAGR", "现金率不变时年化"),
            ]}
            rows={peers.map((k) => {
              const b = model(k),
                r = b.path[4];
              return [
                k,
                pct(b.start),
                pct(r.cagr),
                pct(
                  ((r.price * b.start) / b.normal / data[k].price) ** 0.2 - 1,
                ),
              ];
            })}
          />
          <p>
            {l(
              "Same closing date. Last column: year-five cash margin needed to match NVIDIA’s base price return at each company’s own exit multiple. Growth, dilution and multiples are assumptions, not consensus.",
              "采用同一天收盘价。末列为按各自退出倍数追平英伟达基准回报所需的第五年现金利润率。增速、稀释率与倍数均为模型假设，不代表市场共识。",
            )}
          </p>
          <Table
            title={l("Base comparison", "基准对照")}
            heads={[
              "Ticker",
              "USD",
              "CAGR 1–5",
              "CAGR 6–10",
              l("Shares Δ", "股数年变动"),
              l("Margin", "现金率"),
              "×",
              "5Y CAGR",
              "10Y CAGR",
              l("Required", "所需现金率"),
            ]}
            rows={peers.map((k) => {
              const b = model(k),
                r = b.path[4];
              return [
                <a key={k} href={url(k, zh)} className="underline">
                  {k}
                </a>,
                num(data[k].price),
                pct(b.growth),
                pct(profiles[k][4][1] / 100),
                pct(profiles[k][4][4] / 100),
                pct(b.normal),
                b.exit,
                pct(r.cagr),
                pct(b.path[9].cagr),
                pct(
                  (b.normal *
                    data[k].price *
                    (1 + model("NVDA").path[4].cagr) ** 5) /
                    r.price,
                ),
              ];
            })}
          />
          <a className="underline" href={profiles.NVDA[3]}>
            NVIDIA FY27 Q3
          </a>
        </section>
      )}
      {title(l("Sources and limits", "来源和口径"))}
      <Complete t={t} zh={zh} part="audit" />
      <p className="text-sm">
        {l(
          "Fiscal labels link to SEC filings. History begins with available filings under this issuer. Missing values are not zeros. Q4 flows use annual less nine months where needed; Q4 EPS may use net income over estimated diluted shares. Securities include identified marketable holdings only. Debt excludes operating leases. No growth rate on nonpositive bases.",
          "点击财期查看 SEC 文件。历史从当前申报主体可取期间开始，缺项不等于零。第四季度流量缺失时用全年减前三季，EPS 缺失时按净利润和估算摊薄均股计算。证券只计已识别的可交易投资。债务不含经营租赁。基数非正不计算增速。",
        )}
      </p>
      <div className="flex flex-wrap gap-4 text-sm underline">
        {(compare ? peers : [t]).map((k) => (
          <a
            key={k}
            href={"https://finance.yahoo.com/quote/" + k + "/history/"}
          >
            {k} · Yahoo Finance
          </a>
        ))}
      </div>
    </article>
  );
}

import Link from "next/link";
import { banks, globalChanges, keys, median, path, quarterly, regions, us, yields, type Pair } from "./forecasts";
import s from "./report.module.css";

const pct = (n: number) => n.toFixed(1) + "%";
const signed = (n: number) => (n > 0 ? "+" : "") + n.toFixed(1);

export default function ReportView({ lang }: { lang: "en" | "zh" }) {
  const zh = lang === "zh";
  const t = (en: string, cn: string) => zh ? cn : en;
  const text = (pair: Pair) => pair[zh ? 1 : 0];
  const source = (id: string) => <a href={"#" + id}>{text(banks.find(b => b.id === id)!.name)}</a>;
  const download = <a href={path + "/data"} download>{t("Download forecast data (CSV)", "下载预测数据（CSV）")}</a>;
  const sections = [
    ["growth", t("US GDP", "美国 GDP")], ["global", t("World GDP", "全球 GDP")],
    ["regions", t("Regional forecasts", "地区预测")], ["quarters", t("US quarterly data", "美国季度数据")],
    ["rates", t("Treasury yields", "美债收益率")], ["other", t("Other forecasts", "其他预测")],
    ["sources", t("Sources", "数据来源")],
  ];
  const differences = yields[2].values.map((v, i) => Math.round((v - yields[0].values[i]) * 100));

  function matrix(metric: "gdp" | "inflation", year: number) {
    return <div className={s.scroll} tabIndex={0}>
      <table>
        <caption>{year} · {metric === "gdp" ? t("Real GDP growth (%)", "实际 GDP 增速（%）") : t("Annual inflation (%)", "全年通胀率（%）")}</caption>
        <thead><tr><th scope="col">{t("Bank", "银行")}</th>{keys.map(k => <th scope="col" key={k}>{text(regions[k])}</th>)}</tr></thead>
        <tbody>{banks.filter(b => keys.some(k => b[metric]?.[k]?.[year - 2026] != null)).map(b =>
          <tr key={b.id}><th scope="row">{source(b.id)}</th>{keys.map(k => {
            const value = b[metric]?.[k]?.[year - 2026];
            return <td key={k} style={value == null ? undefined : { background: "color-mix(in srgb, var(--desk-accent) " + value * 5 + "%, transparent)" }}>
              {value?.toFixed(1) ?? "–"}
            </td>;
          })}</tr>
        )}</tbody>
      </table>
    </div>;
  }

  return <main className="research-desk" lang={lang}>
    <article className={s.paper}>
      <header>
        <div className={s.top}>
          <Link href="/research">{t("Hobite Research", "Hobite 研究")}</Link>
          <time dateTime="2026-12-13">{t("13 Dec 2026", "2026 年 12 月 13 日")}</time>
          <a href={path + (zh ? "" : "/zh")} hrefLang={zh ? "en" : "zh"}>{zh ? "English" : "简体中文"}</a>
        </div>
        <h1>{t("2027 Economic Forecasts from 10 Banks", "2027 年经济预测：十家银行数据汇总")}</h1>
        <dl className={s.stats}>
          {[
            [t("US median · 7 forecasts", "美国增速中位数 · 7 家"), pct(median)],
            [t("US forecast range", "美国增速区间"), us.at(-1)!.value.toFixed(1) + "–" + pct(us[0].value)],
            [t("World growth above 2026", "全球增速高于 2026 年"), globalChanges.filter(b => b.delta > 0).length + " / " + globalChanges.length],
            [t("RBC · US 10Y, end-2027", "RBC · 年末十年期美债"), yields[2].values[3].toFixed(2) + "%"],
          ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <nav>{sections.map(([id, title]) => <a key={id} href={"#" + id}>{title}</a>)}{download}</nav>
      </header>

      <section id="growth">
        <h2>{t("US real GDP growth", "美国实际 GDP 增速")}</h2>
        <figure>
          <figcaption>{t("01   US real GDP growth · full year 2027", "01   2027 年美国实际 GDP 增速 · 全年")}</figcaption>
          {us.map(({ bank, value }) => <div key={bank.id} className={s.row}>
            {source(bank.id)}<span className={s.track}><i style={{ width: value / 3 * 100 + "%" }} /></span><b>{pct(value)}</b>
          </div>)}
          <small>{t("Scale: 0–3%. Median of seven annual point forecasts. Excluded: J.P. Morgan (approx. 2.0%) and HSBC (unlabeled bars).",
            "横轴 0–3%。中位数按七家银行的全年预测值计算。摩根大通（约 2.0%）和汇丰（原图未标数值）未计入。")}</small>
        </figure>
      </section>

      <section id="global">
        <h2>{t("World real GDP growth", "全球实际 GDP 增速")}</h2>
        <figure>
          <figcaption>{t("02   World GDP · 2026 estimate to 2027 forecast", "02   全球 GDP 增速 · 2026 年估计值与 2027 年预测值")}</figcaption>
          {globalChanges.map(({ bank, start, end, delta }) => <div key={bank.id} className={s.change}>
            {source(bank.id)}<span>{pct(start)} → {pct(end)}</span>
            <span className={s.axis}><i style={{ width: Math.abs(delta) * 120 + "%", left: (50 + Math.min(0, delta) * 120) + "%", background: delta < 0 ? "var(--second)" : undefined }} /></span>
            <b>{signed(delta)}</b>
          </div>)}
          <small>{t("Change in percentage points = 2027 growth minus 2026 growth, by bank.",
            "增速变化（百分点）= 同一家银行的 2027 年预测增速减去 2026 年估计增速。")}</small>
        </figure>
      </section>

      <section id="regions">
        <h2>{t("GDP growth and inflation by region", "各地区 GDP 增速与通胀率")}</h2>
        {matrix("gdp", 2027)}
        {matrix("inflation", 2027)}
        <small>{t("A dash indicates no comparable entry. Inflation definitions follow each bank.",
          "短横线表示未收录可比数据。通胀率沿用各行口径。")}</small>
        <details><summary>{t("Compare 2026 estimates and 2028 projections", "展开对照 2026 年估计值与 2028 年预测值")}</summary>
          {[2026, 2028].map(year => <div key={year}>{matrix("gdp", year)}{matrix("inflation", year)}</div>)}
        </details>
      </section>

      <section id="quarters">
        <h2>{t("US quarterly forecasts · 2027", "2027 年美国季度预测")}</h2>
        <div className={s.twins}>
          {(["gdp", "inflation"] as const).map((metric, index) => <figure key={metric}>
            <figcaption>{index === 0 ? t("03   US real GDP · annualized QoQ", "03   美国实际 GDP · 环比折年率") : t("04   US inflation · YoY", "04   美国通胀 · 同比")}</figcaption>
            <div className={s.legend}>{quarterly.map(q => <span key={q.id}>{q.id.toUpperCase()}</span>)}</div>
            <div className={s.columns}>{[0, 1, 2, 3].map(i => <div key={i}>
              <div className={s.bars}>{quarterly.map(q => <span key={q.id} style={{ height: q[metric][i] * 25 + "%" }}>
                <b>{q[metric][i].toFixed(1)}</b>
              </span>)}</div>Q{i + 1}
            </div>)}</div>
            <small>{t("2027 · 0–4% · ING (Nov), RBC (Dec)", "2027 年 · 0–4% · ING 11 月版、RBC 12 月版")}</small>
          </figure>)}
        </div>
      </section>

      <section id="rates">
        <h2>{t("US Treasury yields · 2027", "2027 年美国国债收益率")}</h2>
        <div className={s.scroll} tabIndex={0}><table>
          <caption>{t("05   RBC · US Treasury yields at quarter-end (%)", "05   加拿大皇家银行 · 美国国债季末收益率（%）")}</caption>
          <thead><tr><th>{t("Maturity", "期限")}</th>{[1,2,3,4].map(q => <th key={q}>2027 Q{q}</th>)}</tr></thead>
          <tbody>{yields.map(row => <tr key={row.years}><th scope="row">{row.years}{t(" years", " 年")}</th>
            {row.values.map((v, i) => <td key={i}>{v.toFixed(2)}</td>)}</tr>)}
            <tr><th scope="row">{t("10Y less 2Y (bp)", "10 年减 2 年（基点）")}</th>
              {differences.map((v, i) => <td key={i}><div className={s.strip} style={{ width: v * 2 + "%" }} />{v}</td>)}</tr>
          </tbody>
        </table></div>
        <small>{t("RBC Economics · 11 Dec 2026 · p. 4 · 100 basis points = 1 percentage point",
          "加拿大皇家银行 · 2026 年 12 月 11 日 · 第 4 页 · 100 个基点 = 1 个百分点")}</small>
      </section>

      <section id="other">
        <h2>{t("Other forecasts · 2027", "2027 年其他预测")}</h2>
        <div className={s.scroll} tabIndex={0}><table>
          <thead><tr><th>{t("Bank", "银行")}</th><th>{t("US indicator", "美国指标")}</th><th>{t("Period", "时间")}</th><th>{t("Forecast", "预测值")}</th></tr></thead>
          <tbody>{[
            ["ms", t("Fed funds target range", "联邦基金利率目标区间"), t("Q1 peak", "一季度峰值"), "4.25–4.50%"],
            ["jpm", t("Fed funds target range", "联邦基金利率目标区间"), t("March", "3 月"), "4.50–4.75%"],
            ["rbc", t("Fed rate hikes", "美联储加息次数"), "Q1", "2"],
            ["gs", t("Core PCE inflation", "核心 PCE 通胀率"), t("Year-end", "年末"), "2.4%"],
            ["db", t("Real GDP growth", "实际 GDP 增速"), t("Q4 year over year", "四季度同比"), "2.0%"],
            ["db", t("Unemployment rate", "失业率"), t("Full year", "全年"), "4.3%"],
            ["db", t("Fiscal deficit / GDP", "财政赤字占 GDP 比例"), t("Full year", "全年"), "6.4%"],
            ["jpm", t("Real business investment growth", "企业实际资本开支增速"), t("Full year", "全年"), "8.0%"],
            ["jpm", t("Real consumption growth", "实际消费增速"), t("Full year", "全年"), "1.7%"],
          ].map(([id, metric, period, value]) => <tr key={id + metric}>
            <th scope="row">{source(id)}</th><td>{metric}</td><td>{period}</td><td>{value}</td>
          </tr>)}</tbody>
        </table></div>
        <small>{t("RBC: policy forecast from the text on p. 3. Supplementary figures are not included in the CSV.",
          "加拿大皇家银行加息次数取自报告第 3 页正文。本表数据不计入 CSV。")}</small>
      </section>

      <section id="sources">
        <h2>{t("Sources and dates", "数据来源及日期")}</h2>
        {download}
        {banks.map(b => <div className={s.entry} key={b.id} id={b.id}>
          <div><h3>{text(b.name)}</h3><small>{b.desk} · {b.vintage}</small></div>
          <a href={b.url} lang="en">{b.source}</a>
        </div>)}
      </section>
    </article>
  </main>;
}

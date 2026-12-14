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
    ["growth", t("US growth", "美国增长")], ["global", t("Global momentum", "全球趋势")],
    ["regions", t("Regional data", "地区数据")], ["quarters", t("Quarterly paths", "季度走势")],
    ["rates", t("Interest rates", "利率")], ["investors", t("Investor tests", "投资判断")],
    ["sources", t("Bank reports", "银行原文")],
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
        <h1>{t("2027 economic outlook: where 10 major banks disagree", "2027 年经济展望：十家大行的分歧在哪？")}</h1>
        <p className={s.lead}>{t(
          "Morgan Stanley and Standard Chartered both expect the US to grow 2.5%. One sees the world slowing, the other sees a rebound. For an investor, the difference matters most outside the US and in the price paid for future earnings.",
          "大摩和渣打都预计美国经济增长 2.5%。可一谈到全球，大摩说会放缓，渣打说会回升。对投资者来说，分歧落在两个具体问题上：美国以外的订单能不能跟上？今天该花多少钱买未来的利润？"
        )}</p>
        <dl className={s.stats}>
          {[
            [t("US median · 7 forecasts", "美国增速中位数 · 7 家"), pct(median)],
            [t("US forecast range", "美国增速区间"), us.at(-1)!.value.toFixed(1) + "–" + pct(us[0].value)],
            [t("See faster world growth", "预计全球加速"), globalChanges.filter(b => b.delta > 0).length + " / " + globalChanges.length],
            [t("RBC · US 10Y, end-2027", "RBC · 年末十年期美债"), yields[2].values[3].toFixed(2) + "%"],
          ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <nav>{sections.map(([id, title]) => <a key={id} href={"#" + id}>{title}</a>)}{download}</nav>
      </header>

      <section id="growth">
        <h2>{t("How much of US growth depends on AI?", "美国增长有多少靠 AI？")}</h2>
        <p>{t(
          "Morgan Stanley attributes over one percentage point of its 2.5% forecast to AI spending and productivity. That is more than 40% of the expected increase in output, not 40% of GDP. The estimate includes benefits to firms using AI, so adding another productivity dividend would double count it.",
          "大摩预计，AI 投资和生产率提升合计贡献超过 1 个百分点。用它给出的 2.5% 增速做分母，AI 占预期经济增量的四成以上。这里说的是增量，不是 GDP 总量。企业用 AI 节省的成本已经算在内，不能再加一次。"
        )}</p>
        <figure>
          <figcaption>{t("01   US real GDP growth · full year 2027", "01   2027 年美国实际 GDP 增速 · 全年")}</figcaption>
          {us.map(({ bank, value }) => <div key={bank.id} className={s.row}>
            {source(bank.id)}<span className={s.track}><i style={{ width: value / 3 * 100 + "%" }} /></span><b>{pct(value)}</b>
          </div>)}
          <small>{t("Scale: 0–3%. Equal weight per published point estimate. J.P. Morgan’s approximate 2.0% is outside this sample; including it as exact would give a 2.35% median. HSBC’s bars were not digitized.",
            "横轴从 0 到 3%。每家取一个明确的全年预测值，等权计算。摩根大通的“约 2.0%”单列；把它当精确值纳入，中位数会变成 2.35%。汇丰原图未标数，未按柱高估读。")}</small>
        </figure>
        <p>{t(
          "The seven estimates span 0.4 percentage points. If the AI contribution fell short by 0.5 points with everything else unchanged, Morgan Stanley’s 2.5% would become 2.0%, below all seven. That is our sensitivity test, not a bank forecast or a recession call.",
          "七家最高和最低只差 0.4 个百分点。假设其他条件不变，AI 的贡献比大摩预期少 0.5 个百分点，全年增长就从 2.5% 降到 2.0%，低于这七家的预测。这是我们做的敏感性测算，不能当作银行下调了预测。"
        )}</p>
      </section>

      <section id="global">
        <h2>{t("A rebound depends on the starting point", "为什么同看 3% 以上，方向却相反？")}</h2>
        <p>{t(
          "Morgan Stanley starts from a relatively strong 2026. Its 3.3% for 2027 is a slowdown. Deutsche Bank Private Bank starts half a point lower and reaches 3.4%, a sizeable recovery. The two end just 0.1 point apart. Country weights and currency conventions may differ, so we compare each bank with its own baseline.",
          "大摩把 2026 年全球增速估在 3.5%，所以 2027 年的 3.3% 代表放缓。德银私人银行的起点低了半个百分点，明年增长 3.4% 就是明显复苏。两家对明年的预测其实只差 0.1 个百分点。各行给不同经济体的权重和汇率换算方式可能不同，图里只比较同一家银行前后两年的变化。"
        )}</p>
        <figure>
          <figcaption>{t("02   World GDP · 2026 estimate to 2027 forecast", "02   全球 GDP 增速 · 2026 年估计值与 2027 年预测值")}</figcaption>
          {globalChanges.map(({ bank, start, end, delta }) => <div key={bank.id} className={s.change}>
            {source(bank.id)}<span>{pct(start)} → {pct(end)}</span>
            <span className={s.axis}><i style={{ width: Math.abs(delta) * 120 + "%", left: (50 + Math.min(0, delta) * 120) + "%", background: delta < 0 ? "var(--second)" : undefined }} /></span>
            <b>{signed(delta)}</b>
          </div>)}
          <small>{t("Change in percentage points, centered on zero. These are year-to-year changes, not forecast revisions. No cross-bank world average.",
            "右侧为增速变化，单位为百分点，中线为零。这里比较两个年份，不代表银行上调或下调预测。全球增速不做跨行平均。")}</small>
        </figure>
        <p>{t(
          "Energy is the most direct test. Goldman assumes $78 Brent by December 2027. Citi’s decline in global inflation from 3.4% to 3.0% also needs cheaper oil. If crude falls but diesel stays expensive, the gains reach freight customers more slowly. Track refined fuel alongside crude before raising margin estimates for transport or retail.",
          "先看油价。高盛假设到 2027 年底布伦特油价降至每桶 78 美元。花旗预计全球通胀从 3.4% 回落至 3.0%，前提也是油价降下来。如果原油跌了，柴油却没跌，物流成本就很难同步下降。这时上调运输和零售企业的利润率可能还早。"
        )}</p>
      </section>

      <section id="regions">
        <h2>{t("A stronger US does not imply a stronger Europe", "美国需求强，欧洲订单未必跟得上")}</h2>
        <p>{t(
          "Goldman has the widest US–euro area growth gap in the matched sample: 1.5 points, against 0.8 at Deutsche Bank Private Bank. For an industrial supplier, split bookings by customer location. A US data-center order can conceal weakness in European factories.",
          "在同时给出美欧预测的银行中，高盛预计美国增速领先欧元区 1.5 个百分点，差距最大。德银私人银行给出的差距只有 0.8 个百分点。看工业设备商的订单，要按客户所在地拆开。一笔美国数据中心的大单，可能掩盖欧洲工厂需求疲软。"
        )}</p>
        {matrix("gdp", 2027)}
        {matrix("inflation", 2027)}
        <small>{t("Darker cells indicate higher readings, not better outcomes. A dash means no comparable figure was entered. Inflation measures follow each publisher; no pooled inflation estimate.",
          "颜色越深代表数值越高，不代表表现越好。短横线表示本表未收录可比数字。通胀沿用各行口径，不计算合并均值。")}</small>
        <details><summary>{t("Compare 2026 estimates and 2028 projections", "展开对照 2026 年估计值与 2028 年预测值")}</summary>
          {[2026, 2028].map(year => <div key={year}>{matrix("gdp", year)}{matrix("inflation", year)}</div>)}
        </details>
        <p>{t(
          "UBS and Deutsche Bank Private Bank put Chinese growth at 4.6% and 4.3%, yet both see inflation below 1%. The business question is whether volume gains survive discounting. Compare unit shipments with revenue per unit, then check how much of the sales increase remains tied up in receivables. Consumer inflation is not a GDP deflator.",
          "瑞银和德银私人银行预计中国经济分别增长 4.6% 和 4.3%，两家给的通胀率却都不到 1%。看企业财报时，可以先算销量增长抵不抵得过降价，再看新增收入里还有多少没收到现金。不能直接拿消费物价涨幅加上实际增速去推算名义 GDP。"
        )}</p>
      </section>

      <section id="quarters">
        <h2>{t("The second quarter is the cleanest test", "二季度最容易看出分歧")}</h2>
        <p>{t(
          "ING and RBC both see US inflation at 1.8% in the fourth quarter, but their second-quarter growth calls differ by 0.3 points. If inflation falls while real spending holds up, households regain purchasing power. If inflation falls alongside weaker hours worked, lower prices may simply reflect weak demand.",
          "ING 和加拿大皇家银行都预计美国四季度通胀降到 1.8%，但它们对二季度经济增速的判断差了 0.3 个百分点。通胀降、实际消费稳，说明家庭购买力在恢复。要是工时也跟着缩短，就得考虑需求转弱的可能。"
        )}</p>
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
        <p>{t(
          "A common trap: the four quarterly growth rates cannot simply be averaged to recover full-year growth. The annual figure compares two years of output levels. A strong finish to 2026 can lift 2027’s annual average even without acceleration during 2027.",
          "把四个季度的环比折年率取平均，算不出全年增速。全年比较的是两年的经济总量。只要 2026 年底的产出水平足够高，哪怕 2027 年内没有提速，全年增速也可能不低。"
        )}</p>
      </section>

      <section id="rates">
        <h2>{t("Lower inflation can coexist with a 5% Treasury yield", "通胀降了，十年期美债收益率还在 5% 附近")}</h2>
        <p>{t(
          "Standard Chartered expected no Fed moves during 2027. Morgan Stanley saw a first-quarter peak of 4.25–4.50%. J.P. Morgan saw a move to 4.50–4.75% by March. These are dated policy calls. None fixes the return investors will demand to lend for a decade.",
          "渣打预计美联储 2027 年全年按兵不动。大摩预计一季度利率区间最高到 4.25% 至 4.50%，摩根大通则看到 3 月升至 4.50% 至 4.75%。这些判断来自不同日期的报告。即使猜对了政策利率，也不能据此确定十年期美债收益率。"
        )}</p>
        <div className={s.scroll} tabIndex={0}><table>
          <caption>{t("05   RBC · US Treasury yields at quarter-end (%)", "05   加拿大皇家银行 · 美国国债季末收益率（%）")}</caption>
          <thead><tr><th>{t("Maturity", "期限")}</th>{[1,2,3,4].map(q => <th key={q}>2027 Q{q}</th>)}</tr></thead>
          <tbody>{yields.map(row => <tr key={row.years}><th scope="row">{row.years}{t(" years", " 年")}</th>
            {row.values.map((v, i) => <td key={i}>{v.toFixed(2)}</td>)}</tr>)}
            <tr><th scope="row">{t("10Y less 2Y (bp)", "10 年减 2 年（基点）")}</th>
              {differences.map((v, i) => <td key={i}><div className={s.strip} style={{ width: v * 2 + "%" }} />{v}</td>)}</tr>
          </tbody>
        </table></div>
        <small>{t("RBC Economics, 11 December, p. 4. Spread = (10-year yield − 2-year yield) × 100. We use the security yields, not the Fed midpoint row.",
          "来源：加拿大皇家银行 12 月 11 日报告第 4 页。利差按两项收益率的百分点差乘 100 计算。这里取国债收益率，不取政策利率中点。")}</small>
        <p>{t(
          "RBC puts the 10-year yield at 5.15% in December even as fourth-quarter inflation reaches 1.8%. Subtracting the latter from the former does not give a ten-year real yield: that requires expected inflation over the same decade.",
          "按这份预测，年底十年期收益率为 5.15%，同期四季度通胀只有 1.8%。这两个数不能直接相减来算十年期实际利率。后者需要的是未来十年的通胀预期。"
        )}</p>
      </section>

      <section id="investors">
        <h2>{t("What would change an investment decision?", "什么变化会影响估值？")}</h2>
        <p>{t(
          "Consider a single $100 payment due in ten years. At an 8% discount rate it is worth $46.32 today. At 9% it is worth $42.24. To preserve the same value, the final payment must rise to about $109.65. A higher sales forecast only helps if enough of it converts into cash.",
          "假设一家公司十年后能给股东带来 100 美元现金。按 8% 折现，今天值 46.32 美元；折现率升到 9%，就只值 42.24 美元。要维持原来的估值，十年后的现金得提高到约 109.65 美元。上调营收预期有没有用，要看最后能多留下多少钱。"
        )}</p>
        <figure>
          <figcaption>{t("06   Present value of $100 in year ten", "06   十年后 100 美元的现值")}</figcaption>
          {[6, 7, 8, 9, 10].map(rate => {
            const pv = 100 / (1 + rate / 100) ** 10;
            return <div key={rate} className={s.row}><span>{rate}%</span>
              <span className={s.track}><i style={{ width: pv + "%" }} /></span><b>${pv.toFixed(2)}</b></div>;
          })}
          <small>{t("Hobite illustration · $100 ÷ (1 + discount rate)¹⁰. Bars run from $0 to $100. No interim payouts. The rate includes risk and is not a Treasury forecast.",
            "Hobite 测算 · 现值 = 100 美元 ÷（1 + 折现率）¹⁰。横轴 0 至 100 美元，期间无分红。折现率包含风险补偿，不能用国债收益率直接代替。")}</small>
        </figure>
        <h3>{t("AI hardware: test delivery against cash collection", "AI 硬件：交付后，钱收回来了吗？")}</h3>
        <p>{t("Compare cloud providers’ cash capital spending with suppliers’ inventory and receivable days. If construction spending keeps rising while suppliers wait longer to collect, lower the assumed cash conversion before raising terminal growth.",
          "把云厂商实际支付的资本开支和设备商的库存、应收周转天数放在一起看。机房还在建，设备商回款却越来越慢，这时应该先下调现金转化率，再考虑要不要提高长期增速。")}</p>
        <h3>{t("Consumers: separate cheaper fuel from job losses", "消费：油费省下来了，工资单有没有缩水？")}</h3>
        <p>{t("Watch real consumption alongside aggregate hours worked. Falling inflation with steady hours supports discretionary spending. Falling hours and rising loan delinquencies would instead call for a higher credit-loss assumption.",
          "跟踪实际消费和总工时。通胀下降、工时稳定，可选消费才有改善的空间。若工时下降、贷款逾期率抬头，就该把信用损失估高一些。")}</p>
        <h3>{t("Refinancing: start with the maturity schedule", "再融资：先翻债务到期表")}</h3>
        <p>{t("An extra 100 basis points on $1 billion refinanced at par costs $10 million a year before tax. Apply the shock to debt that resets, not all outstanding fixed-rate bonds. Compare the result with operating cash after maintenance investment.",
          "10 亿美元债务按面值再融资，利率高 1 个百分点，每年税前利息就多 1,000 万美元。只对到期续借和利率重定价的部分做测算。再从经营现金流里扣掉维持经营所需的投入，看余下的钱能否覆盖新增利息。")}</p>
      </section>

      <section id="sources">
        <h2>{t("The ten reports and their assumptions", "十家银行的原文与关键假设")}</h2>
        <p>{t("We selected public outlooks from large international banks available by 13 December 2026, not a ranking by assets or forecasting skill. Each entry identifies one team and its report or table date. Earlier calls are preserved, not restated as current policy. The CSV contains the numeric series used in the annual matrices, quarterly charts and yield table.",
          "选取截至 2026 年 12 月 13 日可公开查阅的十家国际银行报告，不按资产规模或预测准确率排名。每家只取一个团队，日期为报告发布日或数据截止日。早期报告保留当时的判断。CSV 收录年度表格、季度图和美债收益率表使用的数值。")}</p>
        {download}
        {banks.map(b => <div className={s.entry} key={b.id} id={b.id}>
          <div><h3>{text(b.name)}</h3><small>{b.desk} · {b.vintage}</small></div>
          <div><p>{text(b.note)}</p><a href={b.url} lang="en">{b.source}</a></div>
        </div>)}
        <small>{t("Deutsche Bank’s 2.1% is annual growth; its Q4/Q4 estimate is 2.0%. RBC’s December discussion and policy midpoint table differ, so the policy discussion uses the prose. Bank opinions and our scenario calculations may prove wrong. Research only, not individual investment advice.",
          "德银私人银行的 2.1% 是全年增速，四季度同比为 2.0%。加拿大皇家银行 12 月报告中的政策利率中点表与正文有出入，加息次数按正文引用。银行预测和本文情景测算都可能有误，内容仅供研究，不构成个人投资建议。")}</small>
      </section>
    </article>
  </main>;
}

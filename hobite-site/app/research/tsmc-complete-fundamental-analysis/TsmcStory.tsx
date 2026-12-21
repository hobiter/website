const ir = "https://investor.tsmc.com/english/quarterly-results/2026/q3";
const monthly = "https://investor.tsmc.com/english/monthly-revenue/2026";
const annual = "https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm";
const foundry = "https://www.trendforce.com/presscenter/news/20261210-13349.html";
const blackwell = "https://nvidianews.nvidia.com/news/nvidia-blackwell-platform-arrives-to-power-a-new-era-of-computing/";
const amd = "https://www.sec.gov/Archives/edgar/data/2488/000000248826000018/amd-20251227.htm";

export function TsmcStory({ zh, close }: { zh: boolean; close: number }) {
  const t = (en: string, cn: string) => zh ? cn : en;
  const requiredPrice = close * 1.1 ** 5;
  const money = (value: number) => "$" + value.toFixed(2);
  const link = "underline underline-offset-4";
  const cashRows = [
    [t("Operating cash flow", "经营现金流"), "783.36", "919.77", "+136.41"],
    [t("Cash capex (outflow)", "现金资本支出（流出）"), "496.00", "443.21", "−52.79"],
    [t("Free cash flow (operating cash less capex)", "自由现金流（经营现金流减资本支出）"), "287.36", "476.56", "+189.20"],
  ];
  return <section aria-labelledby="tsmc-story-title" className="space-y-6 border-t border-zinc-300 pt-6 dark:border-zinc-700">
    <header className="space-y-2">
      <h2 id="tsmc-story-title" className="text-xl font-semibold">{t("How orders from AMD and NVIDIA reach TSMC","AMD 和英伟达的订单如何影响台积电收入")}</h2>
      <p>{t("When customers switch chip designers, both designs may still use the same foundry. Die area, process node and packaging requirements affect the revenue TSMC earns on each order.","客户换一家芯片供应商，两款芯片仍可能由台积电代工。晶粒面积、制程和封装要求都会影响台积电从每笔订单中获得的收入。")}</p>
    </header>
    <div className="space-y-2">
      <h3 className="font-semibold">{t("TSMC holds 74% of foundry revenue and earns 78% of sales from ten customers", "台积电占代工市场约 74%，前十大客户贡献公司收入的 78%")}</h3>
      <p>{t("TrendForce estimates TSMC had about 74% of foundry revenue in Q3 2026, versus Samsung at 5.4%. TSMC's 2025 filing puts its two largest customers at 19% and 17% of net revenue without naming them. The figures use different denominators and periods.", "TrendForce 估算，2026 年 Q3 台积电占代工收入约 74%，三星占 5.4%。台积电 2025 年报披露，前两大客户分别贡献 19% 和 17%，客户名称保密。前者按当季行业营收计算，后者按公司全年净营收计算。")}</p>
      <p>{t("NVIDIA uses TSMC’s custom 4NP process for Blackwell. AMD reports that TSMC makes all its microprocessor and GPU wafers at 7 nm and below. Revenue attributable to a particular chip or end customer would also require unit volumes and pricing.","英伟达披露 Blackwell 使用台积电定制的 4NP 工艺。AMD 年报称，7 纳米及更先进制程的微处理器和 GPU 晶圆全部由台积电代工。计算单款芯片或某个终端客户贡献的收入，还需要出货量和价格数据。")}</p>
      <p className="flex flex-wrap gap-x-4 text-sm"><a className={link} href={foundry}>TrendForce</a><a className={link} href={annual}>TSMC 20-F</a><a className={link} href={blackwell}>NVIDIA Blackwell</a><a className={link} href={amd}>AMD 10-K</a></p>
    </div>
    <div className="space-y-2">
      <h3 className="font-semibold">{t("What limits the number of systems customers can accept?", "哪一步卡住了交付？")}</h3>
      <p>{t("After cleanroom construction, fabs install equipment, qualify the process and run pilot samples. Volume shipments require good dies, packaging capacity and qualified HBM. Customer acceptance records document the number of finished packages delivered.","洁净室建好后，晶圆厂要安装设备、验证工艺并试产样品。批量交付还需要合格晶粒、封装产能和通过认证的 HBM。客户验收记录反映最终交付的成品数量。")}</p>
      <p>{t("In the video’s hypothetical example, 120 dies at 90% yield give 108 good dies. A second wafer yields 126 good dies from 180 at 70%. With wafer cost alone, the second wafer could cost 16.7% more for the same cost per good die. Performance, packaging and testing are separate variables.","视频用两组假设良率演示晶圆成本。第一片切出 120 颗，良率 90%，合格 108 颗。第二片切出 180 颗，良率 70%，合格 126 颗。仅计算晶圆成本，第二片价格高约 16.7% 时，两者每颗合格晶粒的成本相同。性能、封装和测试另计。")}</p>
    </div>
    <div className="space-y-3">
      <h3 className="font-semibold">{t("Why free cash flow rose by NT$189.20B", "自由现金流多了 1,892 亿新台币，钱从哪来？")}</h3>
      <table className="w-full text-sm tabular-nums">
        <caption className="pb-2 text-left">{t("Quarterly cash flow (NT$ billions)", "季度现金流（十亿新台币）")}</caption>
        <thead><tr>{[t("Metric", "项目"), "Q2 2026", "Q3 2026", t("Change", "变化")].map((label, i) => <th className={i ? "px-1 text-right" : "text-left"} scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{cashRows.map(([label, ...values]) => <tr className="border-b border-zinc-300 dark:border-zinc-700" key={label}><th className="py-2 text-left font-medium" scope="row">{label}</th>{values.map(value => <td className="px-1 text-right" key={value}>{value}</td>)}</tr>)}</tbody>
      </table>
      <p>{t("Lower capital spending accounted for about 28% of the quarterly increase in free cash flow. Equipment payments can shift into later quarters, so multiplying this quarter by four assumes the same payment schedule all year.","自由现金流环比增量中，约 28% 来自当季资本开支减少。设备款可能延后到其他季度支付。将单季数值乘以四，相当于假设全年各季的付款节奏相同。")} <a className={link} href={ir}>{t("Q3 management report", "Q3 管理报告")}</a></p>
      <p>{t("November revenue was NT$561.907B, up 63.5% year over year and down 4.3% from October. January–November revenue was NT$5,047.524B, up 45.3%. The December 10 release covered unaudited monthly sales.", "11 月营收为 5,619.07 亿新台币，同比增 63.5%，较 10 月降 4.3%。前 11 个月营收为 50,475.24 亿新台币，同比增 45.3%。12 月 10 日披露的是未经审计的月度营收，覆盖截至 11 月的销售情况。")} <a className={link} href={monthly}>{t("Monthly revenue", "月度营收公告")}</a></p>
    </div>
    <div className="space-y-2">
      <h3 className="font-semibold">{t("What would a 10% annual price return require?", "从现在的股价出发，五年年化 10% 需要赚多少？")}</h3>
      <p>{t(
        `From ${money(close)} per ADS, a 10% annual price return requires ${money(requiredPrice)} after five years. At 15× exit earnings, the company would need ${money(requiredPrice / 15)} EPS per ADS; at 20×, it would need ${money(requiredPrice / 20)}. These implied earnings use price appreciation alone.`,
        `每 ADS 从 ${money(close)} 涨到 ${money(requiredPrice)}，五年股价年化涨幅为 10%。若期末市盈率为 15 倍市盈率，每份 ADS 对应的盈利为 ${money(requiredPrice / 15)}。按 20 倍计算，则需要 ${money(requiredPrice / 20)}。这组隐含盈利仅按股价涨幅倒算，股息另计。`,
      )}</p>
    </div>
    <p className="text-sm text-zinc-600 dark:text-zinc-400">{t("Research adapted from Hobite’s TSMStory video deck. Company figures and the industry estimate are linked above; the wafer and return examples are illustrative.", "本节取材自 Hobite 的 TSMStory 视频 PPT。财报和行业估算见上方来源。晶圆成本与回报是用来说明问题的算例。")}</p>
  </section>;
}

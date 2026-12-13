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
      <h2 id="tsmc-story-title" className="text-xl font-semibold">{t("If AMD wins the order, does TSMC still get paid?", "AMD 抢走英伟达的订单，台积电还赚不赚钱？")}</h2>
      <p>{t("A chip order can change hands without changing foundries. The mix still matters: die size, process node and packaging can all change what TSMC earns on the order.", "芯片订单换了赢家，代工厂不一定换。台积电能赚多少，还得看晶粒面积、用什么制程、要不要做先进封装。")}</p>
    </header>
    <div className="space-y-2">
      <h3 className="font-semibold">{t("74% of foundry revenue; 78% of TSMC sales from ten customers", "代工收入份额约 74%，但台积电 78% 的收入来自前十大客户")}</h3>
      <p>{t("TrendForce estimates TSMC had about 74% of foundry revenue in Q3 2026, versus Samsung at 5.4%. TSMC's 2025 filing puts its two largest customers at 19% and 17% of net revenue without naming them. The figures use different denominators and periods.", "TrendForce 估算，2026 年 Q3 台积电占代工收入约 74%，三星占 5.4%。台积电 2025 年报披露，前两大客户分别贡献 19% 和 17%，但没公布客户姓名。行业份额和客户收入占比的分母、时间都不同。")}</p>
      <p>{t("NVIDIA identifies TSMC's custom 4NP process for Blackwell. AMD says it relies on TSMC for all microprocessor and GPU wafers at 7nm and smaller. These disclosures establish a manufacturing relationship, not the dollars TSMC collects from a specific chip or end customer.", "英伟达披露 Blackwell 使用台积电定制 4NP 工艺。AMD 年报称，7 纳米及更先进制程的微处理器和 GPU 晶圆全部依赖台积电。这能确认生产关系，不能据此推算单颗芯片或某个终端客户给台积电贡献了多少钱。")}</p>
      <p className="flex flex-wrap gap-x-4 text-sm"><a className={link} href={foundry}>TrendForce</a><a className={link} href={annual}>TSMC 20-F</a><a className={link} href={blackwell}>NVIDIA Blackwell</a><a className={link} href={amd}>AMD 10-K</a></p>
    </div>
    <div className="space-y-2">
      <h3 className="font-semibold">{t("What limits the number of systems customers can accept?", "哪一步卡住了交付？")}</h3>
      <p>{t("A cleanroom needs installed and qualified tools before volume production. A working wafer then needs enough good dies, packaging slots and qualified HBM. Watch accepted packages and qualified customer volume, not just installed tools or pilot samples.", "洁净室盖好，还要装机、验证工艺，才能量产。晶圆做完，也得凑齐合格晶粒、封装产能和通过认证的 HBM。判断瓶颈有没有松动，要看客户验收了多少成品，而不只是装了多少台设备、做出了几片样品。")}</p>
      <p>{t("The video illustrates the wafer cost trade-off: 120 dies at 90% yield give 108 good dies; 180 at 70% give 126. The second wafer can cost about 16.7% more before its wafer cost per good die exceeds the first. These are teaching inputs, not TSMC yields; the calculation excludes performance, packaging and test.", "视频里的算例：一片切 120 颗、良率 90%，有 108 颗合格；另一片切 180 颗、良率 70%，反而有 126 颗。只算晶圆成本，第二片贵约 16.7% 时，每颗合格晶粒的成本才和第一片打平。这不是台积电披露的良率，也没算性能、封装和测试。")}</p>
    </div>
    <div className="space-y-3">
      <h3 className="font-semibold">{t("Why free cash flow rose by NT$189.20B", "自由现金流多了 1,892 亿新台币，钱从哪来？")}</h3>
      <table className="w-full text-sm tabular-nums">
        <caption className="pb-2 text-left">{t("Quarterly cash flow (NT$ billions)", "季度现金流（十亿新台币）")}</caption>
        <thead><tr>{[t("Metric", "项目"), "Q2 2026", "Q3 2026", t("Change", "变化")].map((label, i) => <th className={i ? "px-1 text-right" : "text-left"} scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{cashRows.map(([label, ...values]) => <tr className="border-b border-zinc-300 dark:border-zinc-700" key={label}><th className="py-2 text-left font-medium" scope="row">{label}</th>{values.map(value => <td className="px-1 text-right" key={value}>{value}</td>)}</tr>)}</tbody>
      </table>
      <p>{t("Roughly 28% of the sequential FCF increase came from spending less on capex that quarter. A shift in when equipment gets paid for can reverse; don't annualize one quarter.", "约 28% 的环比增量来自当季少花的资本支出。设备付款推迟，后面还可能补回来，不能把这季度的自由现金流直接乘四。")} <a className={link} href={ir}>{t("Q3 management report", "Q3 管理报告")}</a></p>
      <p>{t("November revenue was NT$561.907B, up 63.5% year over year and down 4.3% from October. January–November revenue was NT$5,047.524B, up 45.3%. The December 10 release was an unaudited sales update, not Q4 earnings.", "11 月营收为 5,619.07 亿新台币，同比增 63.5%，较 10 月降 4.3%。前 11 个月营收为 50,475.24 亿新台币，同比增 45.3%。12 月 10 日披露的是未经审计的月度营收，不是 Q4 财报。")} <a className={link} href={monthly}>{t("Monthly revenue", "月度营收公告")}</a></p>
    </div>
    <div className="space-y-2">
      <h3 className="font-semibold">{t("What would a 10% annual price return require?", "从现在的股价出发，五年年化 10% 需要赚多少？")}</h3>
      <p>{t(
        `From ${money(close)} per ADS, a 10% annual price return requires ${money(requiredPrice)} after five years. At 15× exit earnings, the company would need ${money(requiredPrice / 15)} EPS per ADS; at 20×, it would need ${money(requiredPrice / 20)}. This is price-only math, not an earnings forecast.`,
        `每 ADS 从 ${money(close)} 涨到 ${money(requiredPrice)}，五年价格年化才到 10%。如果届时市场只给 15 倍市盈率，每 ADS 就得赚 ${money(requiredPrice / 15)}；如果给 20 倍，则需要 ${money(requiredPrice / 20)}。这里不计股息，也不是盈利预测。`,
      )}</p>
    </div>
    <p className="text-sm text-zinc-600 dark:text-zinc-400">{t("Research adapted from Hobite’s TSMStory video deck. Company figures and the industry estimate are linked above; the wafer and return examples are illustrative.", "本节取材自 Hobite 的 TSMStory 视频 PPT。财报和行业估算见上方来源；晶圆成本与回报是用来说明问题的算例。")}</p>
  </section>;
}

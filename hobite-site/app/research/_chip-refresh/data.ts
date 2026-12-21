export type Copy = readonly [string, string];
type Scenario = readonly [growth: number, margin: number, shareGrowth: number, multiple: number];
export type Chip = {
  name: string; slug: string; period: string; release: string; close: number; october: number; priceDate?: string;
  revenue: number; priorRevenue: number; gross: number; eps: number; priorEps: number;
  sources: readonly [Copy, string][]; facts: readonly [Copy, string][];
  thesis: Copy; guidance: Copy; drivers: Copy; risk: Copy;
  ytd: number; guidanceInModelCurrency: number; fiscal: number; shares: number;
  cases: readonly [Scenario, Scenario, Scenario];
  ads?: { ratio: number; twdPerUsd: number };
};

export const priceDate = "2026-12-18";
const tsmQ4Fx = 31.8;
export const chips = {
  TSM: {
    name: "TSMC", slug: "tsmc", period: "Q3 2026", release: "2026-10-15", close: 355.06, october: 406.13, priceDate: "2026-12-18",
    revenue: 1494.24, priorRevenue: 989.92, gross: 66.4, eps: 29.43, priorEps: 17.44,
    facts: [[["TIFRS operating margin", "TIFRS 营业利润率"], "58.7%"], [["Diluted earnings per ADS", "每 ADS 稀释盈利"], "$4.60"], [["N2 / N3 / N5 share of wafer revenue", "N2／N3／N5 晶圆营收占比"], "8% / 33% / 28%"], [["Q3 operating cash flow / capex / free cash flow", "Q3 经营现金流／资本支出／自由现金流"], "NT$919.77B / 443.21B / 476.56B"]],
    thesis: ["N2 accounted for 8% of third-quarter wafer revenue. During the ramp, wafer pricing and factory utilization affect how much of the cost of overseas fabs and advanced packaging TSMC can recover.", "第三季度，台积电每 100 元晶圆收入中有 8 元来自 N2。海外建厂和扩充先进封装产能带来新增成本，晶圆售价和工厂开工率影响这些成本能摊回多少。"],
    guidance: ["Q4 revenue of $52.3–54.3B, gross margin of 65–67%, and operating margin of 56.5–58.5%; management assumes NT$31.80 per USD.", "第四季度营收指引为 523–543 亿美元，毛利率 65%–67%，营业利润率 56.5%–58.5%。假设 1 美元兑 31.80 新台币。"],
    drivers: ["Processes at 7 nm and below generated 79% of wafer revenue. As N2 production ramps up, selling prices can rise faster or slower than costs per good wafer. Yield and utilization affect those costs. CoWoS capacity moves from announced plans through qualification to actual customer deliveries.", "7 纳米及更先进的制程贡献了 79% 的晶圆营收。N2 量产初期，售价和每片合格晶圆的成本都在变，良率和产能利用率会影响单片利润。CoWoS 从公布扩产计划到实际交付，中间还要经过产线认证。"],
    risk: ["Operating cash flow totaled NT$2.402 trillion in nine months. Fab construction uses cash up front. Depreciation reduces reported earnings over the life of the equipment. Other exposures include the cost of overseas production, reliance on large customers and production concentrated in Taiwan. For a given amount of local earnings, a weaker Taiwan dollar reduces earnings per ADS in US dollars.", "前九个月经营现金流为 2.402 万亿新台币。建厂时先支付现金，设备折旧则在使用期内逐年计入损益。海外厂成本、大客户集中度和台湾地区的产能分布都会影响经营风险。按相同的新台币盈利计算，新台币贬值会降低每份 ADS 折算成美元的收益。"],
    ytd: 3898.727, guidanceInModelCurrency: 53.3 * tsmQ4Fx, fiscal: 2026, shares: 25.93,
    cases: [[.05,.36,0,15], [.135,.47,0,23], [.20,.52,0,29]],
    ads: { ratio: 5, twdPerUsd: tsmQ4Fx },
    sources: [
      [["Quarterly results, statements and outlook","季度业绩、财务报表及指引"],"https://investor.tsmc.com/english/quarterly-results/2026/q3"],
      [["Monthly sales and year-to-date baseline","月度营收及年初至今数据"],"https://investor.tsmc.com/english/monthly-revenue/2026"],
    ],
  },
  NVDA: {
    name: "NVIDIA", slug: "nvidia", period: "Q3 FY2027", release: "2026-11-17", close: 141.22, october: 204.64,
    revenue: 115.844, priorRevenue: 57.006, gross: 74.8, eps: 2.70, priorEps: 1.30,
    facts: [[["Data Center revenue","数据中心营收"],"$107.6B (+110% YoY)"],[["GAAP operating income","GAAP 营业利润"],"$77.520B"],[["Operating cash / company-defined FCF","经营现金流／公司口径自由现金流"],"$48.253B / $43.777B"],[["Cash returned through buybacks and dividends","回购及股息返还"],"$28.1B"]],
    thesis: ["NVIDIA more than doubled revenue year over year. Data Center accounted for nearly 93% of sales. At a given level of earnings, a lower share price raises the earnings yield. Operating risks include reliance on large cloud customers, component supply and the move to a new platform.", "英伟达营收同比增长超过一倍，数据中心贡献了近 93% 的营收。盈利相同时，股价回落会提高盈利收益率。公司的经营风险包括客户集中在大型云厂商、零部件供应波动和新旧平台切换。"],
    guidance: ["Q4 revenue of $130B ±3%, with 71–72% gross margin and China Data Center compute revenue set to zero.", "第四季度营收指引为 1,300 亿美元、上下浮动 3%，毛利率 71%–72%。指引假设中国数据中心计算收入为零。"],
    drivers: ["NVIDIA has begun shipping Vera Rubin. Reservations and orders precede rack acceptance and deployment. CUDA and its libraries let customers move software between NVIDIA systems. Customers with stable, high-volume workloads can also design their own ASICs. Sequential gross margins show how profitability changes during the transition.", "英伟达已开始交付 Vera Rubin。客户预订、下单后，还要验收机柜并分批部署。CUDA 和配套软件库方便客户在英伟达的各代系统间迁移程序。对规模大、变化少的任务，客户也可以自研 ASIC。相邻季度的毛利率反映了平台换代期间的盈利变化。"],
    risk: ["NVIDIA reported $43.777 billion in free cash flow for the quarter after deducting specified principal payments on equipment and intangible assets. Payment dates affect the quarterly figure and any annual estimate based on it. Investment gains appear separately from operating profit. The company announced Huang’s reinstatement after earnings in a separate governance disclosure. Shipments and demand have their own reporting periods.", "英伟达按公司口径披露的季度自由现金流为 437.77 亿美元，已扣除部分设备和无形资产的本金付款。付款日期会影响单季数字及据此推算的全年金额。投资收益与营业利润分列。财报发布后，公司另行公告黄仁勋复职。该公告涉及公司治理，出货和需求数据按各自报告期披露。"],
    ytd: 293.681, guidanceInModelCurrency: 130, fiscal: 2027, shares: 24.186,
    cases: [[.02,.35,0,14], [.125,.48,-.006,22], [.205,.54,-.01,30]],
    sources: [
      [["Q3 FY2027 disclosure and cash-flow reconciliation","2027 财年 Q3 披露及现金流调节"],"https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/default.aspx"],
      [["Quarterly earnings filing Form 8-K","季度业绩申报 8-K"],"https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/nvda-20261117.htm"],
      [["CEO reinstatement Form 8-K","CEO 复任 8-K"],"https://www.sec.gov/Archives/edgar/data/1045810/000104581026000090/nvda-20261122.htm"],
    ],
  },
  AVGO: {
    name: "Broadcom", slug: "broadcom", period: "Q4 FY2026", release: "2026-12-09", close: 391.05, october: 326.08,
    revenue: 35.442, priorRevenue: 18.015, gross: 67.67, eps: 3.22, priorEps: 1.74,
    facts: [[["AI semiconductor revenue (subset)","AI 半导体营收（子项）"],"$22.3B (+245% YoY)"],[["Semiconductors / infrastructure software","半导体／基础设施软件"],"$26.534B / $8.908B"],[["Operating cash / free cash flow","经营现金流／自由现金流"],"$14.289B / $13.344B"],[["GAAP / adjusted operating margin","GAAP／调整后营业利润率"],"54.8% / 66.4%"]],
    thesis: ["Broadcom reported $22.3 billion in AI semiconductor revenue and $8.908 billion in infrastructure software revenue. Cash receipts depend on follow-on accelerator designs, networking orders, payment terms and software renewals.", "博通的 AI 半导体营收为 223 亿美元，基础设施软件营收为 89.08 亿美元。定制加速器后续订单、配套网络采购、付款条款和软件续约都会影响回款。"],
    guidance: ["FY2027 Q1 guidance: $38.7B total revenue, $26B AI semiconductor revenue and approximately 66% adjusted operating margin. Quarterly dividend raised to $0.72.", "2027 财年 Q1 指引：总营收 387 亿美元，AI 半导体营收 260 亿美元，调整后营业利润率约 66%。季度股息上调至 0.72 美元。"],
    drivers: ["A customer that selects a custom XPU can buy chips and networking equipment for several years. A small number of large deployments account for much of this business. Customers can switch suppliers with each design generation. Revenue varies with chip volume, the share of systems sold with networking and negotiated prices. Broadcom includes AI revenue in Semiconductor Solutions.", "客户选定一款定制 XPU 后，可能连续多年采购芯片和配套网络设备。订单集中在少数大型项目，客户在产品换代时可以重新选择供应商。出货量、网络设备配套比例和客户议价都会影响营收。博通将 AI 半导体收入计入半导体解决方案分部。"],
    risk: ["Infrastructure software includes VMware subscriptions and other licenses. Broadcom may recognize a license in one period and collect payment in another. Comparing software multiples with the group valuation involves reconciling renewals and cash after capital spending with acquisition amortization, stock compensation and debt service.", "基础设施软件收入包括 VMware 订阅和其他授权。授权收入可能在一个季度入账，款项在另一个季度到账。将软件业务估值与集团估值放在一起比较时，涉及的项目包括续约、资本开支后的现金流、收购摊销、股权激励和偿债支出。"],
    ytd: 106.531, guidanceInModelCurrency: 0, fiscal: 2026, shares: 4.884,
    cases: [[.03,.30,.005,16], [.135,.43,0,24], [.20,.49,-.005,32]],
    sources: [
      [["Q4 FY2026 earnings release and guidance","2026 财年 Q4 财报及指引"],"https://www.sec.gov/Archives/edgar/data/1730168/000173016826000089/avgo-11012026x8kxex99.htm"],
      [["FY2026 Form 10-K","2026 财年 10-K"],"https://www.sec.gov/Archives/edgar/data/1730168/000173016826000094/avgo-20261101.htm"],
    ],
  },
  AMD: {
    name: "AMD", slug: "amd", period: "Q3 FY2026", release: "2026-11-03", close: 512.84, october: 504.80,
    revenue: 13.377, priorRevenue: 9.246, gross: 54, eps: 1.46, priorEps: .75,
    facts: [[["Data Center revenue","数据中心营收"],"$8.5B (+97% YoY)"],[["Client & Gaming / Embedded","客户端及游戏／嵌入式"],"$3.7B / $1.1B"],[["Continuing-operations cash flow / FCF","持续经营现金流／自由现金流"],"$1.202B / $0.554B"],[["GAAP / adjusted diluted EPS","GAAP／调整后稀释 EPS"],"$1.46 / $2.09"]],
    thesis: ["AMD’s Data Center revenue rose 97% as shipments of MI450 and EPYC contributed to sales. Repeat rack orders, GAAP margins and cash after investment measure separate effects of deployment. Share issuance affects how much of that cash accrues to each share.", "AMD 数据中心营收同比增长 97%，其中包括 MI450 和 EPYC 的销售收入。机柜交付后的复购情况反映后续订单，GAAP 利润率和投资后的现金流反映盈利与回款。增发还会改变每股分摊的现金流。"],
    guidance: ["Q4 revenue of approximately $17B ±3%, and a non-GAAP gross margin of about 55%.", "第四季度营收约 170 亿美元，上下浮动 3%，按公司调整后口径，毛利率约为 55%。"],
    drivers: ["AMD reports EPYC CPUs and Instinct GPUs together in Data Center. Repeat Helios installations depend in part on ROCm performance and reliability at customer scale. Third-quarter free cash flow was about 4% of sales. The nine-month figure covers a longer stretch of investment and collections.", "AMD 将 EPYC 处理器和 Instinct GPU 合并计入数据中心分部。客户后续部署多少 Helios 机柜，部分取决于 ROCm 在大规模运行时的性能和稳定性。第三季度自由现金流约占营收的 4%。前九个月的数据涵盖了更长的投资和回款周期。"],
    risk: ["AMD disclosed $13.3 billion of payments on data-center leases scheduled to start in future periods. The amount it recovers depends on assignments or subleases. The filing listed the Taalas and World Labs deals as pending. Their terms and customer warrants can change funding needs and dilution. The scenarios assign zero incremental revenue to the pending deals.", "AMD 披露，未来起租的数据中心租约涉及 133 亿美元付款。能收回多少取决于租约转让或转租条款。申报时，Taalas 和 World Labs 两笔交易仍待完成。交易条款和客户权证可能影响资金需求和股本稀释。模型将这两笔待完成交易的新增收入设为零。"],
    ytd: 35.166, guidanceInModelCurrency: 17, fiscal: 2026, shares: 1.66,
    cases: [[.065,.15,.018,19], [.20,.25,.012,29], [.31,.34,.008,40]],
    sources: [
      [["Q3 FY2026 earnings release and FCF bridge","2026 财年 Q3 财报及自由现金流调节"],"https://ir.amd.com/news-events/press-releases/detail/1303/amd-reports-third-quarter-2026-financial-results"],
      [["Quarterly Form 10-Q and commitments","季度 10-Q 与承诺事项"],"https://ir.amd.com/financial-information/sec-filings/content/0000002488-26-000191/amd-20260926.htm"],
    ],
  },
} satisfies Record<string, Chip>;

export type Ticker = keyof typeof chips;
export const revenueAnchor = (chip: Chip) => chip.ytd + chip.guidanceInModelCurrency;
function usdFactor(chip: Chip) {
  return chip.ads ? chip.ads.ratio / chip.ads.twdPerUsd : 1;
}
export function project(chip: Chip, [growth,margin,dilution,multiple]: Scenario, years: number) {
  const sales = revenueAnchor(chip) * (1 + growth) ** years;
  const income = sales * margin;
  const eps = income / (chip.shares * (1 + dilution) ** years) * usdFactor(chip);
  const value = eps * multiple;
  return { sales, income, eps, value, annualized: (value / chip.close) ** (1 / years) - 1 };
}
export function requiredGrowth(chip: Chip, returnRate: number, years: number) {
  const [,margin,dilution,multiple] = chip.cases[1];
  return (chip.close * (1 + returnRate) ** years * chip.shares * (1 + dilution) ** years /
    (revenueAnchor(chip) * margin * multiple * usdFactor(chip))) ** (1 / years) - 1;
}

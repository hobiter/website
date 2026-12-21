type Copy = [string, string];
type Row = [period: string, revenue: number, eps: number, operatingCash?: number, investment?: number];
type Scenario = [growth: number, netMargin: number, annualShareChange: number, multiple: number];
type Report = {
  name: string; ticker: "ASML" | "AMAT" | "LRCX" | "ARM"; slug: string; currency: "EUR" | "USD"; price: number; octoberClose: number; quote: string;
  basis: Copy; annual: Row[]; quarterly: Row[]; annualSource: string; latestSource: string; supplemental?: string;
  release: string; gross: number; guidance: Copy; shares: number; modelRevenue: number; modelStart: number;
  scenarios: [Scenario, Scenario, Scenario]; thesis: Copy; metrics: [Copy, string][]; sections: [Copy, Copy][];
};

export const reports: Report[] = [
  {
    name: "ASML", ticker: "ASML", slug: "asml-complete-fundamental-analysis", currency: "EUR", price: 1322.60, octoberClose: 1412.80,
    quote: "https://makkler.com/labs/markets/symbol/asml-as/history",
    basis: ["US GAAP basic EPS; Amsterdam ordinary share", "美国 GAAP 基本每股盈利。阿姆斯特丹普通股"],
    annual: [["2023", 27.559, 19.91, 5.443, 2.196], ["2024", 28.263, 19.25, 11.166, 2.083], ["2025", 32.667, 24.73, 12.659, 1.631]],
    quarterly: [["Q3 2025", 7.516, 5.49], ["Q2 2026", 9.326, 7.59], ["Q3 2026", 11.662, 12.95]],
    annualSource: "https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm",
    supplemental: "https://www.asml.com/en/investors/annual-report/2025",
    latestSource: "https://www.investor.asml.com/news-releases/news-release-details/asml-reports-eu11.7-billion-total-net-sales-and-eu5.0-billion-net-income-q3-2026",
    release: "2026-10-14", gross: 57.5, guidance: ["FY2026 sales €44–45B and ~56% gross margin; Q4 sales €14.2–15.2B.", "2026 年营收 440–450 亿欧元、毛利率约 56%。第四季度营收 142–152 亿欧元。"],
    shares: .383, modelRevenue: 44.5, modelStart: 2026,
    scenarios: [[.03,.29,0,19],[.095,.35,-.009,29],[.145,.395,-.012,37]],
    thesis: ["ASML reported €3.289 billion in service and field upgrades in Q3. Once customers qualify an EUV scanner, its throughput and yield affect the cost of each good wafer patterned with High-NA optics.", "第三季度，ASML 的服务和现场升级收入为 32.89 亿欧元。EUV 光刻机通过量产认证后，每小时能处理多少晶圆、其中多少合格，都会影响 High-NA 光刻的单片成本。"],
    metrics: [[["Installed base sales","装机基础管理收入"],"€3.289B"],[["New / used lithography systems sold","新／二手光刻系统销量"],"113 / 8"],[["Cash and short-term investments","现金及短期投资"],"€12.735B"]],
    sections: [
      [["EUV equipment and qualification","EUV 设备与量产验证"],["ASML is the sole manufacturer of EUV scanners. Nikon and Canon also sell lithography equipment at other wavelengths. For each layer, fabs compare one High-NA exposure with multiple patterning passes. The comparison covers mask count, overlay, resolution, uptime, throughput and good dies per wafer. Customers also qualify resists, masks and metrology.", "ASML 是目前唯一生产 EUV 光刻整机的厂商。尼康和佳能也供应其他波段的光刻设备。晶圆厂会逐层比较 High-NA 单次曝光和多重图形化的成本，核算掩模数量、套刻步骤、分辨率、开机时间、产出和良率。光刻胶、掩模和量测流程也要通过客户验证。"]],
      [["Service orders and equipment acceptance","服务订单与设备验收"],["Service and upgrades accounted for about 28% of quarterly sales. Upgrade orders vary with customer schedules. Fab readiness, export licenses and acceptance dates affect when systems enter revenue. The base case assumes continued service demand and capacity expansion across several quarters.", "服务与升级约占季度营收的 28%，其中升级订单随客户改造计划变化。厂房准备进度、出口许可和设备验收日期都会影响收入确认时间。基准情景假设服务需求延续，产能持续扩张，设备收入可分季确认。"]],
    ],
  },
  {
    name: "Applied Materials", ticker: "AMAT", slug: "applied-materials-complete-fundamental-analysis", currency: "USD", price: 328.26, octoberClose: 390.09,
    quote: "https://finabase.io/symbol/amat/history", basis: ["US GAAP diluted EPS", "美国 GAAP 稀释每股盈利"],
    annual: [["FY2024",27.176,8.61],["FY2025",28.368,8.66,7.958,2.260],["FY2026",34.446,12.62,8.868,2.672]],
    quarterly: [["Q4 FY2025",6.800,2.38,2.828,.785],["Q4 FY2026",10.409,3.40,3.300,.684]],
    annualSource: "https://www.sec.gov/Archives/edgar/data/6951/000162828025056742/amat-20251026.htm",
    latestSource: "https://ir.appliedmaterials.com/news-releases/news-release-details/applied-materials-announces-fourth-quarter-and-fiscal-year-2026",
    release:"2026-11-12", gross:50.4, guidance:["Q1 FY2027 revenue $11.1B ± $0.5B.", "2027 财年第一季度营收指引 111 亿美元，上下浮动 5 亿。"],
    shares:.79, modelRevenue:34.446, modelStart:2026,
    scenarios:[[.03,.23,-.008,16],[.095,.30,-.018,23],[.145,.34,-.02,30]],
    thesis:["Applied Materials reported $6.196 billion of cash flow after capital spending in FY2026. The company supplies several stages of materials processing. EPIC spending and working capital affect how much cash remains from equipment sales.", "应用材料为多道材料加工工序提供设备。2026 财年，公司扣除资本开支后的现金流为 61.96 亿美元。设备销售带来的现金还要用于 EPIC 项目和日常周转。"],
    metrics:[[[ "Semiconductor Systems revenue","半导体系统收入"],"$7.996B"],[["Applied Global Services revenue","全球服务收入"],"$1.896B"],[["GAAP / adjusted operating margin","GAAP／调整后营业利润率"],"35.1% / 35.3%"]],
    sections:[
      [["Process integration","工艺整合"],["Gate-all-around transistors and backside power delivery add selective deposition and removal steps. Engineers control the interfaces between layers across these steps. Fabs compare defect density and throughput with tools from Tokyo Electron, Lam and other suppliers before choosing production equipment for each step.", "环绕栅极晶体管和背面供电增加了选择性沉积和材料去除步骤，各层之间的界面需要配合控制。晶圆厂逐道工序比较应用材料、东京电子、泛林等供应商设备的缺陷密度和产出效率，再选定量产设备。"]],
      [["Cash conversion and comparability","现金转化与可比性"],["In FY2026, cash after capital spending was $6.196 billion, about 18% of revenue. Operating margin was about 32%. Inventory, receivables, EPIC spending and customer acceptance dates affect cash conversion. Applied moved 200 mm tools from services to systems and reallocated corporate costs. The restated series puts earlier periods on the same basis.", "2026 财年经营现金流减去资本开支后为 61.96 亿美元，约占营收的 18%，同期营业利润率约为 32%。库存、应收款、EPIC 支出和客户验收时间都会影响回款。公司将 200 毫米设备从服务分部转入系统分部，重新分摊总部成本，并按新口径重述历史数据。"]],
    ],
  },
  {
    name:"Lam Research", ticker:"LRCX", slug:"lam-research-complete-fundamental-analysis", currency:"USD", price:197.18, octoberClose:239.11,
    quote:"https://finabase.io/symbol/lrcx/history", basis:["US GAAP diluted EPS, split-adjusted", "美国 GAAP 稀释每股盈利，已按拆股调整"],
    annual:[["FY2024",14.905,2.90,4.652,.397],["FY2025",18.436,4.15,6.173,.759],["FY2026",23.233,5.76,5.858,.966]],
    quarterly:[["Q1 FY2026",5.324,1.24],["Q4 FY2026",6.722,1.81],["Q1 FY2027",8.219,2.19]],
    annualSource:"https://www.sec.gov/Archives/edgar/data/707549/000070754926000037/lrcx-20260628.htm",
    latestSource:"https://www.sec.gov/Archives/edgar/data/707549/000070754926000052/lrcx_exhibitx991xq1x2027.htm",
    supplemental:"https://www.sec.gov/Archives/edgar/data/707549/000070754926000054/lrcx-20260927.htm",
    release:"2026-10-21", gross:52.3, guidance:["December quarter revenue $8.6B ± $0.4B.", "12 月季度营收 86 亿美元，上下浮动 4 亿。"],
    shares:1.255, modelRevenue:23.233, modelStart:2026,
    scenarios:[[.025,.23,-.008,17],[.11,.32,-.016,25],[.17,.355,-.02,32]],
    thesis:["Each additional stack of memory layers increases the etch and deposition work per wafer. As process tolerances tighten, customer acceptance dates and cash collections can move independently of industry spending on wafer fabrication equipment.", "存储芯片堆叠层数增加，每片晶圆需要更多刻蚀和沉积工序。工艺精度要求提高后，客户验收和回款进度可能与全行业晶圆设备支出的变化错开。"],
    metrics:[[[ "Systems revenue","系统收入"],"$5.733B"],[["Support-related and other revenue","客户支持及其他收入"],"$2.487B"],[["China share of total revenue","中国收入占比"],"35%"]],
    sections:[
      [["NAND channel geometry","NAND 通道的形状与尺寸"],["A NAND channel needs a consistent shape and critical dimension from top to bottom. Variations in etch conditions can bow the sidewalls or leave holes at different depths. Extra steps and higher throughput requirements can raise equipment spending per wafer. DRAM and advanced logic use their own process flows, so NAND layer counts describe one part of systems demand.", "NAND 通道从孔口到孔底都要保持规定的形状和尺寸。刻蚀条件出现偏差时，孔壁可能弯曲，孔深也会参差。工序增加、产出要求提高，都会增加单片晶圆的设备投入。DRAM 和先进逻辑各有工艺流程，NAND 层数反映的是其中一部分设备需求。"]],
      [["Working capital and geographic risk","营运资金与地域风险"],["FY2026 sales rose 26%. Receivables increased and operating cash flow fell to $5.86 billion. Support revenue includes service fees, spares, upgrades and Reliant tools. Memory wafer starts affect demand. Shipment and collection dates determine how long cash stays tied up, and customer location affects export licensing.", "2026 财年营收增长 26%，应收款增加，经营现金流降至 58.6 亿美元。客户支持收入包括服务费、备件、升级和 Reliant 设备。存储晶圆投片量影响设备需求，从发货到回款的间隔决定资金占用时间，客户所在地则影响出口许可要求。"]],
    ],
  },
  {
    name:"Arm Holdings", ticker:"ARM", slug:"arm-complete-fundamental-analysis", currency:"USD", price:195.25, octoberClose:205.97,
    quote:"https://finabase.io/symbol/arm/history", basis:["US GAAP diluted EPS; Nasdaq ADS", "美国 GAAP 稀释每股盈利。纳斯达克 ADS"],
    annual:[["FY2024",3.233,.29,1.090,.092],["FY2025",4.007,.75,.397,.219],["FY2026",4.920,.85,1.524,.545]],
    quarterly:[["Q2 FY2026",1.135,.22],["Q4 FY2026",1.490,.29],["Q2 FY2027",1.443,.12]],
    annualSource:"https://www.sec.gov/Archives/edgar/data/1973239/000197323926000097/arm-20260331.htm",
    latestSource:"https://investors.arm.com/static-files/0b5baa2e-fc47-4d05-b724-e49de7bd4356",
    supplemental:"https://investors.arm.com/financials/quarterly-annual-results",
    release:"2026-11-04", gross:97.1, guidance:["Q3 FY2027 revenue $1.54B ± $50M; non-GAAP EPS $0.56 ± $0.04.", "2027 财年第三季度营收 15.4 亿美元，上下浮动 5000 万。调整后每股收益为 0.56 美元，上下浮动 0.04 美元。"],
    shares:1.079, modelRevenue:4.920, modelStart:2026,
    scenarios:[[.09,.16,.025,26],[.23,.27,.014,43],[.34,.37,.01,59]],
    thesis:["Arm earns licensing fees when contract terms are met and royalties when customers ship chips. Data-center designs and the amount of IP in each chip affect royalties. Selling its own processors adds working capital needs and can put Arm in competition with licensees.", "Arm 按合同确认授权收入，在客户出货后收取版税。数据中心客户采用的设计和每颗芯片使用的 IP 数量都会影响版税。自营处理器需要更多周转资金，也可能让 Arm 与授权客户竞争。"],
    metrics:[[[ "License and other revenue","授权及其他收入"],"$773M"],[["Royalty revenue","版税收入"],"$670M"],[["GAAP / adjusted operating margin","GAAP／调整后营业利润率"],"13.9% / 44.2%"],[["Related party revenue","关联方收入"],"$424M"]],
    sections:[
      [["Licensing, royalties and chip sales","授权、版税与芯片销售"],["Licensing revenue varies with contract timing. Royalties depend on shipments, architecture and negotiated rates. CSS bundles more IP into a design. Customers can also choose x86 or RISC-V. In its November letter, Arm scheduled its first commercial AGI CPU deliveries for Q4 FY2027. Orders precede delivery and revenue recognition.", "授权收入随签约和履约时间波动。版税取决于芯片出货量、架构和合同单价。CSS 将更多 IP 组合在一个设计中，客户还可以选择 x86 或 RISC-V。Arm 在 11 月股东信中计划于 2027 财年第四季度首次商业交付 AGI CPU。收到订单后还要交货，再按合同确认收入。"]],
      [["Equity awards and dilution","股权激励与稀释"],["Equity-settled compensation totaled $377 million before employer taxes. Arm adds this noncash expense back to operating cash flow. Issuing shares dilutes existing holdings, and offsetting that dilution with buybacks uses cash. Royalty mix, customer and related-party concentration, and license renewals show how partner relationships evolve as Arm starts selling processors.", "本季以权益结算的股权激励为 3.77 亿美元，相关雇主税另计。计算经营现金流时，公司加回这笔非现金费用。发股会稀释原股东持股比例，用回购抵消稀释则要花现金。Arm 开始销售自有处理器后，版税占比、客户及关联方集中度和续约情况可以反映合作关系的变化。"]],
    ],
  },
];

export const asOf = "2026-12-18";
export function project(report: Report, scenario: Scenario, years: number) {
  const [growth, margin, shareChange, multiple] = scenario;
  const revenue = report.modelRevenue * (1 + growth) ** years;
  const shares = report.shares * (1 + shareChange) ** years;
  const netIncome = revenue * margin;
  const eps = netIncome / shares;
  const value = eps * multiple;
  return { revenue, shares, netIncome, eps, value, cagr: (value / report.price) ** (1 / years) - 1 };
}

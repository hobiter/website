import { reports as semiconductorReports } from "./_semiconductor-fundamentals/data";

const REPORTS = [
  {"title":"Atlassian (TEAM) Fundamental Analysis","href":"/research/atlassian-complete-fundamental-analysis","description":"Financial history, issuer outlook, five-year share price and scenario valuation."},
  {"title":"Atlassian (TEAM) 基本面研究","href":"/research/atlassian-complete-fundamental-analysis/zh","description":"历史财报、公司指引、近五年股价及估值情景。"},
  {"title":"Workday (WDAY) Fundamental Analysis","href":"/research/workday-complete-fundamental-analysis","description":"Financial history, issuer outlook, five-year share price and scenario valuation."},
  {"title":"Workday (WDAY) 基本面研究","href":"/research/workday-complete-fundamental-analysis/zh","description":"历史财报、公司指引、近五年股价及估值情景。"},
  {"title":"monday.com (MNDY) Fundamental Analysis","href":"/research/monday-complete-fundamental-analysis","description":"Financial history, issuer outlook, five-year share price and scenario valuation."},
  {"title":"monday.com (MNDY) 基本面研究","href":"/research/monday-complete-fundamental-analysis/zh","description":"历史财报、公司指引、近五年股价及估值情景。"},
  {"title":"Intuit (INTU) Fundamental Analysis","href":"/research/intuit-complete-fundamental-analysis","description":"Financial history, issuer outlook, five-year share price and scenario valuation."},
  {"title":"Intuit (INTU) 基本面研究","href":"/research/intuit-complete-fundamental-analysis/zh","description":"历史财报、公司指引、近五年股价及估值情景。"},
  {"title":"Lyft (LYFT) Fundamental Analysis","href":"/research/lyft-complete-fundamental-analysis","description":"Financial history, issuer outlook, five-year share price and scenario valuation."},
  {"title":"Lyft (LYFT) 基本面研究","href":"/research/lyft-complete-fundamental-analysis/zh","description":"历史财报、公司指引、近五年股价及估值情景。"},
  {"title":"Circle Internet Group (CRCL) Fundamental Analysis","href":"/research/circle-internet-complete-fundamental-analysis","description":"Financial history, issuer outlook, five-year share price and scenario valuation."},
  {"title":"Circle Internet Group (CRCL) 基本面研究","href":"/research/circle-internet-complete-fundamental-analysis/zh","description":"历史财报、公司指引、近五年股价及估值情景。"},
  {"title":"MARA Holdings (MARA) Fundamental Analysis","href":"/research/mara-holdings-complete-fundamental-analysis","description":"Financial history, issuer outlook, five-year share price and scenario valuation."},
  {"title":"MARA Holdings (MARA) 基本面研究","href":"/research/mara-holdings-complete-fundamental-analysis/zh","description":"历史财报、公司指引、近五年股价及估值情景。"},
  {"title":"Bitmine Immersion Technologies (BMNR) Fundamental Analysis","href":"/research/bitmine-complete-fundamental-analysis","description":"Financial history, issuer outlook, five-year share price and scenario valuation."},
  {"title":"Bitmine Immersion Technologies (BMNR) 基本面研究","href":"/research/bitmine-complete-fundamental-analysis/zh","description":"历史财报、公司指引、近五年股价及估值情景。"},
  {"title":"Strategy (MSTR) Fundamental Analysis","href":"/research/strategy-complete-fundamental-analysis","description":"Financial history, issuer outlook, five-year share price and scenario valuation."},
  {"title":"Strategy (MSTR) 基本面研究","href":"/research/strategy-complete-fundamental-analysis/zh","description":"历史财报、公司指引、近五年股价及估值情景。"},
  {"title":"Adobe (ADBE) Fundamental Analysis","href":"/research/adobe-complete-fundamental-analysis","description":"Financial history, company guidance, five-year share price and 5- and 10-year valuation scenarios."},
  {"title":"Adobe (ADBE) 基本面研究","href":"/research/adobe-complete-fundamental-analysis/zh","description":"历史财报、公司指引、五年股价与五年及十年估值情景。"},
  {"title":"Applied Optoelectronics (AAOI) Fundamental Analysis","href":"/research/applied-optoelectronics-complete-fundamental-analysis","description":"Financial history, company guidance, five-year share price and 5- and 10-year valuation scenarios."},
  {"title":"Applied Optoelectronics (AAOI) 基本面研究","href":"/research/applied-optoelectronics-complete-fundamental-analysis/zh","description":"历史财报、公司指引、五年股价与五年及十年估值情景。"},
  {"title":"AGNC Investment (AGNC) Fundamental Analysis","href":"/research/agnc-investment-complete-fundamental-analysis","description":"Financial history, company guidance, five-year share price and 5- and 10-year valuation scenarios."},
  {"title":"AGNC Investment (AGNC) 基本面研究","href":"/research/agnc-investment-complete-fundamental-analysis/zh","description":"历史财报、公司指引、五年股价与五年及十年估值情景。"},
  {"title":"Alexandria Real Estate Equities (ARE) Fundamental Analysis","href":"/research/alexandria-real-estate-complete-fundamental-analysis","description":"Financial history, company guidance, five-year share price and 5- and 10-year valuation scenarios."},
  {"title":"Alexandria Real Estate Equities (ARE) 基本面研究","href":"/research/alexandria-real-estate-complete-fundamental-analysis/zh","description":"历史财报、公司指引、五年股价与五年及十年估值情景。"},
  {title:"Credo Technology (CRDO) Fundamental Analysis", description:"Active cables, working capital, dilution and the return hurdle versus NVIDIA.",href:"/research/credo-complete-fundamental-analysis"},
  {title:"Credo（CRDO）基本面研究",description:"有源铜缆、营运资金、股权稀释与跑赢英伟达所需的现金利润率。",href:"/research/credo-complete-fundamental-analysis/zh"},
  {title:"Reddit (RDDT) Fundamental Analysis",description:"Audience growth, US and international ARPU, advertising economics and dilution.",href:"/research/rddt-deep-fundamental-analysis"},
  {"title":"Robinhood (HOOD) Complete Fundamental Analysis","description":"Of $1,424m in net revenue, transactions brought in $867m.","href":"/research/robinhood-complete-fundamental-analysis"},
  {"title":"Robinhood (HOOD) 完整基本面研究","description":"14.24 亿美元净收入中，交易贡献 8.67 亿。","href":"/research/robinhood-complete-fundamental-analysis/zh"},
  {"title":"Sandisk (SNDK) Complete Fundamental Analysis","description":"Datacenter sales rose from $2,977m to $4,802m sequentially.","href":"/research/sandisk-complete-fundamental-analysis"},
  {"title":"闪迪 (SNDK) 完整基本面研究","description":"数据中心收入从上季 29.77 亿升到 48.02 亿美元，贡献全公司收入增量的 88%。","href":"/research/sandisk-complete-fundamental-analysis/zh"},
  {"title":"Vertiv (VRT) Complete Fundamental Analysis","description":"Organic orders more than doubled while sales rose 61%.","href":"/research/vertiv-complete-fundamental-analysis"},
  {"title":"维谛技术 (VRT) 完整基本面研究","description":"有机订单同比翻倍以上，收入增长 61%。","href":"/research/vertiv-complete-fundamental-analysis/zh"},
  {"title":"Marvell (MRVL) Complete Fundamental Analysis","description":"Datacenter revenue grew 75% against 52% overall.","href":"/research/marvell-complete-fundamental-analysis"},
  {"title":"迈威尔 (MRVL) 完整基本面研究","description":"数据中心收入同比增长 75%，全公司增长 52%。","href":"/research/marvell-complete-fundamental-analysis/zh"},
  {title:"Uber (UBER) Complete Fundamental Analysis",description:"Latest earnings, annual and quarterly balance sheets, reverse DCF, investment returns and risk.",href:"/research/uber-complete-fundamental-analysis"},
  {title:"优步（UBER）完整基本面研究",description:"最新财报、年度及季度资产负债表、反向DCF、投资回报与风险。",href:"/research/uber-complete-fundamental-analysis/zh"},
  {title:"CoreWeave (CRWV) Complete Fundamental Analysis",description:"Latest earnings, annual and quarterly balance sheets, reverse DCF, investment returns and risk.",href:"/research/coreweave-complete-fundamental-analysis"},
  {title:"CoreWeave（CRWV）完整基本面研究",description:"最新财报、年度及季度资产负债表、反向DCF、投资回报与风险。",href:"/research/coreweave-complete-fundamental-analysis/zh"},
  {title:"Nebius (NBIS) Complete Fundamental Analysis",description:"Latest earnings, annual and quarterly balance sheets, reverse DCF, investment returns and risk.",href:"/research/nebius-complete-fundamental-analysis"},
  {title:"Nebius（NBIS）完整基本面研究",description:"最新财报、年度及季度资产负债表、反向DCF、投资回报与风险。",href:"/research/nebius-complete-fundamental-analysis/zh"},
  {title:"IREN (IREN) Complete Fundamental Analysis",description:"Latest earnings, annual and quarterly balance sheets, reverse DCF, investment returns and risk.",href:"/research/iren-complete-fundamental-analysis"},
  {title:"IREN（IREN）完整基本面研究",description:"最新财报、年度及季度资产负债表、反向DCF、投资回报与风险。",href:"/research/iren-complete-fundamental-analysis/zh"},
  {title:"Salesforce (CRM) Complete Fundamental Analysis",description:"Latest earnings, annual and quarterly balance sheets, reverse DCF, investment returns and risk.",href:"/research/crm-15-year-fundamental-analysis"},
  {title:"Salesforce（CRM）完整基本面研究",description:"最新财报、年度及季度资产负债表、反向DCF、投资回报与风险。",href:"/research/crm-15-year-fundamental-analysis/zh"},
  {title:"ServiceNow (NOW) Complete Fundamental Analysis",description:"Latest earnings, annual and quarterly balance sheets, reverse DCF, investment returns and risk.",href:"/research/servicenow-complete-fundamental-analysis"},
  {title:"ServiceNow（NOW）完整基本面研究",description:"最新财报、年度及季度资产负债表、反向DCF、投资回报与风险。",href:"/research/servicenow-complete-fundamental-analysis/zh"},
  {title:"Oracle (ORCL) 15-Year Fundamental Analysis",description:"FY2027 Q2, annual and quarterly balance sheets, AI cloud and financing risks, reverse DCF and long-term return scenarios.",href:"/research/oracle-15-year-fundamental-analysis"},
  {title:"甲骨文（ORCL）15年基本面研究",description:"FY2027 Q2、年度及季度资产负债表、云业务与融资风险、反向DCF及长期回报。",href:"/research/oracle-15-year-fundamental-analysis/zh"},
  {
    title: "NVIDIA (NVDA) at $123.62 — How Much Growth Is Priced In?",
    description: "A December 2026 cash-flow valuation of NVIDIA with FY2028–32 forecasts, customer financing, supplier commitments and three investment scenarios.",
    href: "/research/nvda-cash-flow-outlook-2026",
  },
  {
    title: "英伟达（NVDA）股价 123.62 美元，市场计入了多少增长？",
    description: "从回款、客户融资和供应承诺看英伟达的投资价值。按三种情景预测 2028 至 2032 财年的营收与现金流，反推股价隐含的增长率。",
    href: "/research/nvda-cash-flow-outlook-2026/zh",
  },
  {title:"2027 Economic Forecasts from 10 Banks",description:"2026–2028 GDP growth and inflation forecasts, US quarterly data, Treasury yields and source reports.",href:"/research/2027-bank-economic-outlook"},
  {title:"2027 年经济预测：十家银行数据汇总",description:"2026 至 2028 年 GDP 增速、通胀率、美国季度数据及美债收益率预测，附原始报告和 CSV 数据。",href:"/research/2027-bank-economic-outlook/zh"},
  ...semiconductorReports.flatMap((r) => [
    {title: `${r.name} (${r.ticker}) Fundamental Analysis`, description:r.thesis[0], href:"/research/"+r.slug},
    {title: `${r.name}（${r.ticker}）基本面研究`, description:r.thesis[1], href:"/research/"+r.slug+"/zh"},
  ]),
  {title:"20 Investment Managers: Q3 2026 13F Changes",description:"SEC-sourced top-ten new positions, increases, reductions and exits; per-manager holdings, percentages and downloadable data.",href:"/research/q3-2026-13f-investment-managers"},
  {title:"20 家知名投资管理人：2026 Q3 13F 变动",description:"SEC 来源的十大新出现持仓、增持、减持与退出；逐家持仓、比例及可下载数据。",href:"/research/q3-2026-13f-investment-managers/zh"},
  {title:"Broadcom's AI Semiconductor Moat: How Marvell Changes the Equation",description:"Custom XPUs, networking, Google supplier scope, Marvell's optical/NVLink strategy and post-2028 competitive scenarios.",href:"/research/broadcom-marvell-ai-semiconductor-moat"},
  {title:"博通 AI 半导体护城河：Marvell 如何改变竞争格局",description:"定制 XPU、网络、Google 供应范围、Marvell 光互联与 NVLink 战略及 2028 年后竞争情景。",href:"/research/broadcom-marvell-ai-semiconductor-moat/zh"},
  {title:"AI Investment Scorecard: Capital Efficiency Before Growth",description:"October 16 snapshot: 38-company ranking, four ETFs, hypothetical allocation and Rocket Lab operating scenarios, with explicit source limitations.",href:"/research/ai-weekly-scorecard-2026-10-16"},
  {title:"AI 投资评分：先看资本效率，再看增长",description:"10 月 16 日快照：38 家公司排名、四只 ETF、假设配置与 Rocket Lab 经营情景，明确区分来源局限。",href:"/research/ai-weekly-scorecard-2026-10-16/zh"},
  {title:"Rocket Lab (RKLB) Complete Fundamental Research Hub",description:"SEC history, Electron/HASTE economics, space systems, the latest Neutron schedule, Iridium financing and standalone valuation scenarios.",href:"/research/rocket-lab-complete-fundamental-analysis"},
  {title:"Rocket Lab（RKLB）完整基本面研究",description:"SEC 财务、Electron/HASTE 经济、空间系统、最新 Neutron 时间表、Iridium 融资与独立估值情景。",href:"/research/rocket-lab-complete-fundamental-analysis/zh"},
  {title:"lululemon (LULU) Complete Fundamental Research Hub",description:"SEC history, retail productivity, inventory and lease economics, current normalization and valuation scenarios.",href:"/research/lululemon-complete-fundamental-analysis"},
  {title:"lululemon（LULU）完整基本面研究",description:"SEC 财务、零售效率、库存租赁经济、当期调节与股东现金估值。",href:"/research/lululemon-complete-fundamental-analysis/zh"},
  { title: "Top 10 Mid-Cap AI Stocks", description: "Commercial evidence, ranked profiles and five-/ten-year scenarios for $2-10B AI candidates.", href: "/research/ai-mid-cap-investment-outlook" },
  { title: "AI 中盘股：十大研究候选", description: "20 亿至不足 100 亿美元 AI 候选的商业证据、排序与五年/十年情景。", href: "/research/ai-mid-cap-investment-outlook/zh" },
  { title: "Top 10 Small-Cap AI Stocks", description: "Financing, dilution, commercial milestones and five-/ten-year scenarios for $300M-2B candidates.", href: "/research/ai-small-cap-investment-outlook" },
  { title: "AI 小盘股：十大研究候选", description: "3 亿至不足 20 亿美元候选的融资、稀释、商业里程碑与五年/十年情景。", href: "/research/ai-small-cap-investment-outlook/zh" },
  {
    title: "The AI Value Chain: 10- and 20-Year Investment Outlook",
    description: "Full-chain economics, ten-stock ranking, 15-company financial appendix and transparent long-term forecasts.",
    href: "/research/ai-value-chain-investment-outlook",
  },
  {
    title: "AI 全产业价值链：十年与二十年投资展望",
    description: "全产业链经济性、十股排序、十五家公司财务与透明长期预测。",
    href: "/research/ai-value-chain-investment-outlook/zh",
  },
  {
    title: "SK 海力士（SKHY）完整基本面研究中心",
    description: "K-IFRS 财务历史、HBM 与存储周期、纳斯达克 ADS 机制、来源核验及十年估值情景。",
    href: "/research/sk-hynix-complete-fundamental-analysis/zh",
  },
  {
    title: "SK hynix (SKHY) Complete Fundamental Research Hub",
    description: "K-IFRS financial history, HBM and memory-cycle economics, Nasdaq ADS mechanics, sources and ten-year valuation scenarios.",
    href: "/research/sk-hynix-complete-fundamental-analysis",
  },
  {
    title: "礼来（LLY）完整基本面研究中心",
    description: "SEC 财务、替尔泊肽集中度、制药经济、研发与产能投入及十年估值。",
    href: "/research/eli-lilly-complete-fundamental-analysis/zh",
  },
  {
    title: "Eli Lilly (LLY) Complete Fundamental Research Hub",
    description: "SEC financial history, tirzepatide concentration, pharmaceutical economics, research investment and ten-year valuation.",
    href: "/research/eli-lilly-complete-fundamental-analysis",
  },
  {
    title: "AMD 完整基本面研究中心",
    description: "2026 财年 Q3、EPYC 与 Instinct、租约与现金转化，以及五年和十年估值。",
    href: "/research/amd-complete-fundamental-analysis/zh",
  },
  {
    title: "AMD Complete Fundamental Research Hub",
    description: "FY2026 Q3 results, EPYC and Instinct economics, lease commitments, cash conversion and five- and ten-year valuation.",
    href: "/research/amd-complete-fundamental-analysis",
  },
  {
    title: "美光（MU）完整基本面研究中心",
    description: "SEC 财年财务、存储与 HBM 经济、客户资金、资本支出及十年跨周期估值。",
    href: "/research/micron-complete-fundamental-analysis/zh",
  },
  {
    title: "Micron (MU) Complete Fundamental Research Hub",
    description: "Fiscal financial history, memory and HBM economics, customer funding, gross capex and ten-year cycle-aware valuation.",
    href: "/research/micron-complete-fundamental-analysis",
  },
  {
    title: "台积电（TSM）完整基本面研究中心",
    description: "2026 年 Q3、N2 放量、资本投入，以及考虑汇率的五年和十年 ADS 估值。",
    href: "/research/tsmc-complete-fundamental-analysis/zh",
  },
  {
    title: "TSMC (TSM) Complete Fundamental Research Hub",
    description: "Q3 2026 TIFRS results, N2 ramp, capital investment and currency-aware five- and ten-year ADS valuation.",
    href: "/research/tsmc-complete-fundamental-analysis",
  },
  {
    title: "亚马逊（AMZN）完整基本面研究中心",
    description: "SEC 财务、AWS 与零售经济、AI 投入、战略投资、资本配置及十年企业 DCF 情景。",
    href: "/research/amazon-complete-fundamental-analysis/zh",
  },
  {
    title: "Amazon (AMZN) Complete Fundamental Research Hub",
    description: "SEC financial history, AWS and retail economics, AI investment, strategic holdings and ten-year enterprise DCF scenarios.",
    href: "/research/amazon-complete-fundamental-analysis",
  },
  {
    title: "Vistra（VST）完整基本面研究中心",
    description: "中文研究页：SEC 财务、发电与零售经济、核电合同、资本配置及十年普通股现金流估值。",
    href: "/research/vistra-complete-fundamental-analysis/zh",
  },
  {
    title: "Vistra (VST) Complete Fundamental Research Hub",
    description: "SEC-backed financial history, power and retail economics, nuclear contracts, capital allocation and ten-year common-equity DCF scenarios.",
    href: "/research/vistra-complete-fundamental-analysis",
  },
  {
    title: "百度（BIDU）完整基本面研究中心",
    description: "中文研究页：SEC 财务、AI 云与搜索经济、自动驾驶可选性、ADS 估值历史及十年 DCF。",
    href: "/research/baidu-complete-fundamental-analysis/zh",
  },
  {
    title: "Baidu (BIDU) Complete Fundamental Research Hub",
    description: "SEC-backed financial history, AI Cloud and search economics, autonomous mobility optionality, ADS valuation and ten-year DCF scenarios.",
    href: "/research/baidu-complete-fundamental-analysis",
  },
  {
    title: "Meta Platforms（META）完整基本面研究中心",
    description: "中文研究页：SEC 财务、广告运营指标、AI 基础设施资本强度、资本配置、估值历史及十年 DCF。",
    href: "/research/meta-complete-fundamental-analysis/zh",
  },
  {
    title: "Meta Platforms (META) Complete Fundamental Research Hub",
    description: "SEC-backed financial history, advertising drivers, AI infrastructure economics, capital allocation, valuation history and ten-year DCF scenarios.",
    href: "/research/meta-complete-fundamental-analysis",
  },
  {
    title: "英伟达（NVDA）完整基本面研究中心",
    description: "2027 财年 Q3、Rubin 平台、现金转化，以及五年和十年估值。",
    href: "/research/nvidia-complete-fundamental-analysis/zh",
  },
  {
    title: "NVIDIA (NVDA) Complete Fundamental Research Hub",
    description: "FY2027 Q3 results, Rubin rollout, cash conversion, and updated five- and ten-year valuation.",
    href: "/research/nvidia-complete-fundamental-analysis",
  },
  {
    title: "特斯拉（TSLA）完整基本面研究中心",
    description: "中文研究页：SEC 财务、汽车与储能经济性、FSD 与实体 AI 情景、资本配置、估值历史及十年 DCF。",
    href: "/research/tesla-complete-fundamental-analysis/zh",
  },
  {
    title: "Tesla (TSLA) Complete Fundamental Research Hub",
    description: "SEC-backed financial history, vehicle, FSD and energy operating metrics, capital intensity, valuation history and ten-year DCF scenarios.",
    href: "/research/tesla-complete-fundamental-analysis",
  },
  {
    title: "博通（AVGO）完整基本面研究中心",
    description: "2026 财年 Q3、定制 AI 芯片、VMware 收入质量，以及五年和十年估值。",
    href: "/research/broadcom-complete-fundamental-analysis/zh",
  },
  {
    title: "Broadcom (AVGO) Complete Fundamental Research Hub",
    description: "FY2026 Q3 results, custom AI accelerators, VMware revenue quality, and updated five- and ten-year valuation.",
    href: "/research/broadcom-complete-fundamental-analysis",
  },
  {
    title: "Berkshire Hathaway (BRK.B) Complete Fundamental Research Hub",
    description: "SEC-backed financial history, operating earnings, insurance float, capital allocation, valuation history and ten-year scenarios.",
    href: "/research/berkshire-hathaway-complete-fundamental-analysis",
  },
  {
    title: "AI 基础设施融资：隐性债务与真实风险",
    description: "中文研究页：大型云厂商租赁承诺、项目融资、期限错配、压力传导，以及 META、MSFT、AMZN、GOOG 与 ORCL 的风险调整后排名。",
    href: "/research/ai-infrastructure-financing-risk/zh",
  },
  {
    title: "AI Infrastructure Financing: Hidden Debt, Real Risk",
    description: "Hyperscaler lease commitments, project finance, duration mismatch, stress transmission, and a risk-adjusted ranking of META, MSFT, AMZN, GOOG, and ORCL.",
    href: "/research/ai-infrastructure-financing-risk",
  },
  {
    title: "阿里巴巴（BABA）完整基本面研究中心",
    description: "中文研究页：20-F 财务、6-K 更新、分部经济、ADS 估值、预测、DCF、来源审计与 QA。",
    href: "/research/alibaba-complete-fundamental-analysis/zh",
  },
  {
    title: "Alibaba (BABA) Complete Fundamental Research Hub",
    description: "SEC-backed Form 20-F financial history, segment economics, ADS valuation, forecast, DCF, source audit, and QA.",
    href: "/research/alibaba-complete-fundamental-analysis",
  },
  {
    title: "Netflix（NFLX）完整基本面研究中心",
    description: "中文研究页：SEC 财务、订阅用户、内容经济、估值历史、预测、DCF、来源审计与 QA。",
    href: "/research/netflix-complete-fundamental-analysis/zh",
  },
  {
    title: "Netflix (NFLX) Complete Fundamental Research Hub",
    description: "SEC-backed financial history, subscriber analysis, content economics, valuation, forecast, and DCF project hub.",
    href: "/research/netflix-complete-fundamental-analysis",
  },
  {
    title: "AI Era Long-Term Investing Framework",
    description: "Workflow, data, infrastructure, and AI platform investing framework.",
    href: "/research/ai-era-investing-framework",
  },
  {
    title: "AI时代长期投资框架",
    description: "AI时代 workflow、数据、基础设施与长期资产配置框架。",
    href: "/zh/research/ai-era-investing-framework",
  },
  {
    title: "Pinterest (PINS) 7-Year Fundamental Analysis",
    description: "Quarterly revenue, adjusted EBITDA, margin charts, AI thesis, and 5-year outlook.",
    href: "/research/pins-7-year-fundamental-analysis",
  },
  {
    title: "Google 5-Year 10-K Detailed Analysis",
    description: "Detailed 10-K based analysis for FY2021-FY2025.",
    href: "/research/google-5-year-10k-analysis",
  },
  {
    title: "Reddit（RDDT）深度基本面分析",
    description: "AI搜索、社区经济学、Revenue增长与未来十年展望。",
    href: "/zh/research/rddt-deep-fundamental-analysis",
  },
  {
    title: "AI Era Long-Term Investing Framework",
    description: "Workflow, data, infrastructure, and AI platform investing framework.",
    href: "/research/ai-era-investing-framework",
  },
  {
    title: "AI时代长期投资框架",
    description: "AI时代 workflow、数据、基础设施与长期资产配置框架。",
    href: "/zh/research/ai-era-investing-framework",
  },
  {
    title: "Pinterest (PINS) 7-Year Fundamental Analysis",
    description: "Quarterly revenue, adjusted EBITDA, margin charts, AI thesis, and 5-year outlook.",
    href: "/research/pins-7-year-fundamental-analysis",
  },
  {
    title: "Google (Alphabet) 10-Year Annual Report Study",
    description: "Long-form review of Google annual financial reports over FY2016-FY2025.",
    href: "/research/google-10-year-report",
  },
  {
    title: "MSFT 10-Year Review",
    description: "Revenue, EBITA, and operating cash flow growth visualization.",
    href: "/research/msft-10-year-review",
  },
  {
    title: "Google（Alphabet）十年财报深度报告",
    description: "Alphabet 十年财务历史、广告与云业务分析。",
    href: "/research/google-10-year-report/zh",
  },
  {
    title: "微软（MSFT）十年财务回顾",
    description: "营收、营业利润与经营现金流的长期变化。",
    href: "/research/msft-10-year-review-zh",
  },
];

export type Report = (typeof REPORTS)[number];
export type ResearchTopic = { en?: Report; zh?: Report };

export const researchReports = [...new Map(REPORTS.map(report => [report.href, report])).values()];

const featured = new Set([
  ...semiconductorReports.map(report => "/research/" + report.slug),
  ...["tsmc", "nvidia", "broadcom", "amd"].map(slug => "/research/" + slug + "-complete-fundamental-analysis"),
]);

const topics = new Map<string, ResearchTopic>();
for (const report of researchReports) {
  const zh = report.href.startsWith("/zh/") || report.href.endsWith("/zh") || report.href.endsWith("-zh");
  const key = report.href.replace(/^\/zh\//, "/").replace(/(?:\/zh|-zh)$/, "");
  const topic = topics.get(key) ?? {};
  if (zh) topic.zh = report;
  else topic.en = report;
  topics.set(key, topic);
}

export const featuredResearch = [...topics].filter(([key]) => featured.has(key)).map(([, topic]) => topic);
export const moreResearch = [...topics].filter(([key]) => !featured.has(key)).map(([, topic]) => topic);

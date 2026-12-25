import type { Spec } from "./guided";

export const expandedGuidance = {
  CRM: {
    slug: "salesforce",
    name: ["Salesforce", "Salesforce"],
    metric: ["GAAP EPS", "GAAP EPS"],
    source:
      "https://investor.salesforce.com/news/news-details/2026/Salesforce-Delivers-Record-Third-Quarter-Fiscal-2027-Results/default.aspx",
    anchor: 10.64,
    start: 10.64,
    sales: 46325,
    g1: [0.02, 0.09, 0.15],
    g2: [0.02, 0.06, 0.09],
    multiple: [10, 16, 22],
    div: [0, 0, 0],
    guidance: [
      [
        ["Next reported quarter", "下一待披露季度"],
        [
          "FY27 Q4: revenue $12.14–12.29bn, GAAP EPS $1.42–1.44.",
          "2027 财年第四季度：收入 121.4–122.9 亿美元，GAAP EPS 1.42–1.44 美元。",
        ],
      ],
      [
        ["Full year and beyond", "全年及远期"],
        [
          "FY27: revenue $46.25–46.40bn, GAAP EPS $10.63–10.65, GAAP operating margin 20%, FCF growth 4–5%. No later year included as firm guidance.",
          "2027 财年：收入 462.5–464 亿美元，GAAP EPS 10.63–10.65 美元，GAAP 营业利润率 20%，FCF 增长 4%–5%。不将远期假设列为正式指引。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · risks", "悲观 · 风险"],
        [
          "Agentic tools can commoditize seats; Informatica adds integration costs and leverage.",
          "智能代理可能压缩席位需求；Informatica 增加整合成本和杠杆。",
        ],
      ],
      [
        ["Base · model bridge", "基准 · 指引衔接"],
        [
          "Use FY27 guidance midpoints. Separate acquisition contribution from organic growth and share buybacks from operating cash generation.",
          "采用全年指引中点。区分并购和有机增长、回购和经营现金流。",
        ],
      ],
      [
        ["Bull · opportunity", "乐观 · 机会"],
        [
          "Agentforce usage and Data Cloud attach lift revenue without adding seats; monitor cRPO excluding acquisition and FX.",
          "Agentforce 用量和 Data Cloud 渗透率提升，不依赖新增席位。跟踪剔除并购和汇率的 cRPO。",
        ],
      ],
    ],
  },
  TEAM: {
    slug: "atlassian",
    name: ["Atlassian", "Atlassian"],
    metric: ["Modeled GAAP operating income / share", "模型每股 GAAP 营业利润"],
    source:
      "https://s206.q4cdn.com/270053503/files/doc_financials/2027/q1/TEAM-Q1-2027-Earnings-Release.pdf",
    anchor: 1.4841993388571222,
    start: 1.4841993388571222,
    sales: 7476.000349999999,
    g1: [0.04, 0.2, 0.32],
    g2: [0.02, 0.11, 0.16],
    multiple: [19, 28, 40],
    div: [0, 0, 0],
    guidance: [
      [
        ["Next reported quarter", "下一待披露季度"],
        [
          "FY27 Q2: revenue $1.825–1.835bn; GAAP operating margin ~4.5%; Cloud revenue +27%, Data Center −14%.",
          "2027 财年第二季度：收入 18.25–18.35 亿美元；GAAP 营业利润率约 4.5%；云收入增长 27%，数据中心收入下降 14%。",
        ],
      ],
      [
        ["Full year and beyond", "全年及远期"],
        [
          "FY27: total revenue +13.75%, Cloud +26%, Data Center −16%; GAAP operating margin 5.0% and adjusted 25.5%; subscription ARR +18.5%.",
          "2027 财年：总收入增长 13.75%，云增长 26%，数据中心下降 16%；GAAP 营业利润率 5%，调整后 25.5%；订阅 ARR 增长 18.5%。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · risks", "悲观 · 风险"],
        [
          "Cloud migration discounts and slower seat growth widen the gap between reported and adjusted profitability.",
          "云迁移折扣和席位增长放缓可能拉大实际与调整后利润差。",
        ],
      ],
      [
        ["Base · model bridge", "基准 · 指引衔接"],
        [
          "Apply 13.75% to FY26 sales and the 5% GAAP operating margin; divide by the latest dated common count. The exit multiple is on pretax operating income, not earnings.",
          "按全年 13.75% 增速和 5% GAAP 营业利润率，除以最近披露的在外股数。退出倍数对应税前营业利润，不是市盈率。",
        ],
      ],
      [
        ["Bull · opportunity", "乐观 · 机会"],
        [
          "Cloud migrations and cross-sells into service management accelerate margin conversion. Track paid migrations, cloud mix and SBC.",
          "云迁移及服务管理交叉销售加快利润转化。跟踪付费迁移、云收入占比与股权薪酬。",
        ],
      ],
    ],
  },
  WDAY: {
    slug: "workday",
    name: ["Workday", "Workday"],
    metric: ["Modeled economic cash / share", "模型每股经济现金流"],
    source:
      "https://investor.workday.com/news-and-events/press-releases/news-details/2026/Workday-Announces-Fiscal-2027-Third-Quarter-Financial-Results/default.aspx",
    anchor: 7.53126050420168,
    start: 7.53126050420168,
    g1: [0.015, 0.1, 0.16],
    g2: [0.025, 0.065, 0.1],
    multiple: [12, 20, 27],
    div: [0, 0, 0],
    guidance: [
      [
        ["Next reported quarter", "下一待披露季度"],
        [
          "FY27 Q4: subscription revenue $2.60bn; adjusted operating margin 31.7%.",
          "2027 财年第四季度：订阅收入 26 亿美元，调整后营业利润率 31.7%。",
        ],
      ],
      [
        ["Full year and beyond", "全年及远期"],
        [
          "FY27: subscription revenue $9.958bn, +13%; adjusted operating margin 31.5%. This is not guidance for total revenue or GAAP EPS.",
          "2027 财年：订阅收入 99.58 亿美元，增长 13%；调整后营业利润率 31.5%。这不是总收入或 GAAP EPS 指引。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · risks", "悲观 · 风险"],
        [
          "Enterprise implementation delays and slower renewal expansion lower subscription growth while stock pay persists.",
          "实施延迟和续约扩张放缓压低订阅增长，股权薪酬仍有刚性。",
        ],
      ],
      [
        ["Base · model bridge", "基准 · 指引衔接"],
        [
          "Apply an assumed 18% economic cash margin to guided subscription sales, after a reserve for compensation and reinvestment; divide by 238m common shares.",
          "对订阅收入指引采用模型假设的 18% 经济现金流率，为股权薪酬和再投资留出空间；除以 2.38 亿在外股数。",
        ],
      ],
      [
        ["Bull · opportunity", "乐观 · 机会"],
        [
          "Finance attach and HR workflow automation increase account penetration. Compare renewal growth with reported cash less stock pay.",
          "财务产品交叉销售与人力流程自动化提高客户渗透率。比较续约增长与扣除股权薪酬后的现金。",
        ],
      ],
    ],
  },
  MNDY: {
    slug: "monday",
    name: ["monday.com", "monday.com"],
    metric: ["Modeled cash flow / diluted share", "模型每股摊薄现金流"],
    source:
      "https://ir.monday.com/news-and-events/news-releases/news-details/2026/monday-com-Announces-Third-Quarter-2026-Results-new/default.aspx",
    anchor: 4.885479001045595,
    start: 4.885479001045595,
    sales: 1474,
    g1: [0.03, 0.14, 0.25],
    g2: [0.025, 0.08, 0.13],
    multiple: [9, 16, 24],
    div: [0, 0, 0],
    guidance: [
      [
        ["Next reported quarter", "下一待披露季度"],
        [
          "2026 Q4: revenue $380–382m; adjusted operating income $68–70m.",
          "2026 年第四季度：收入 3.80–3.82 亿美元，调整后营业利润 6800–7000 万美元。",
        ],
      ],
      [
        ["Full year and beyond", "全年及远期"],
        [
          "FY26: revenue $1.473–1.475bn; adjusted FCF $282–288m. No later-year quantified target verified.",
          "2026 财年：收入 14.73–14.75 亿美元，调整后 FCF 2.82–2.88 亿美元。未核实到后续年度量化指引。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · risks", "悲观 · 风险"],
        [
          "Lower-priced AI work tools hurt seats and marketing efficiency, and restructuring costs absorb cash.",
          "低价 AI 工具挤压席位与营销效率，重组开支占用现金。",
        ],
      ],
      [
        ["Base · model bridge", "基准 · 指引衔接"],
        [
          "Start from the FY26 midpoint, apply a 25% haircut to adjusted FCF for real cash costs and compensation, and divide by Q3 diluted average shares. This is a normalized starting run rate, not FY27 guidance.",
          "以 2026 年指引中点为起点，对调整后 FCF 打七五折计入现金成本与薪酬压力，除以第三季度摊薄均股。不是 2027 年指引。",
        ],
      ],
      [
        ["Bull · opportunity", "乐观 · 机会"],
        [
          "Enterprise workflows and paid agent usage improve net retention. Compare GAAP operating cash with adjusted FCF.",
          "企业工作流和付费代理提高净留存，跟踪 GAAP 经营现金流与调整后 FCF 的差距。",
        ],
      ],
    ],
  },
  INTU: {
    slug: "intuit",
    name: ["Intuit", "Intuit"],
    metric: ["GAAP EPS", "GAAP EPS"],
    source:
      "https://investors.intuit.com/sec-filings/all-sec-filings/content/0000896878-26-000043/fy27q1earningspressrelease.htm",
    anchor: 20.24,
    start: 20.24,
    sales: 23223,
    g1: [0.02, 0.09, 0.15],
    g2: [0.025, 0.065, 0.1],
    multiple: [11, 18, 25],
    div: [0, 0, 0],
    guidance: [
      [
        ["Next reported quarter", "下一待披露季度"],
        [
          "FY27 Q2: revenue $4.931–4.954bn; GAAP EPS $2.55–2.60.",
          "2027 财年第二季度：收入 49.31–49.54 亿美元，GAAP EPS 2.55–2.60 美元。",
        ],
      ],
      [
        ["Full year and beyond", "全年及远期"],
        [
          "FY27: revised revenue $23.081–23.365bn; GAAP EPS $20.12–20.36; non-GAAP EPS $22.88–23.12.",
          "2027 财年：修订后收入 230.81–233.65 亿美元；GAAP EPS 20.12–20.36 美元，非 GAAP EPS 22.88–23.12 美元。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · risks", "悲观 · 风险"],
        [
          "Weak tax conversion and tighter consumer credit can slow TurboTax and Credit Karma, especially in tax season.",
          "报税转化弱及信贷收紧拖累 TurboTax 与 Credit Karma，报税季影响更集中。",
        ],
      ],
      [
        ["Base · model bridge", "基准 · 指引衔接"],
        [
          "Use latest full-year revenue and GAAP EPS midpoints. Do not annualize the seasonal first quarter.",
          "采用最新全年收入和 GAAP EPS 指引中点，不将有季节性的第一季年化。",
        ],
      ],
      [
        ["Bull · opportunity", "乐观 · 机会"],
        [
          "QuickBooks payments and payroll attach lift spend per business; assisted tax can expand higher-value revenue.",
          "QuickBooks 支付、薪资产品带动客单价，人工辅助报税也可能提高高价值收入。",
        ],
      ],
    ],
  },
  LYFT: {
    slug: "lyft",
    name: ["Lyft", "Lyft"],
    metric: ["Modeled cash proxy / share", "模型每股现金流近似值"],
    source:
      "https://investor.lyft.com/financials/sec-filings/content/0001628280-26-071043/lyft-20260930xpressrelease.htm",
    anchor: 1.4855928546593147,
    start: 1.4855928546593147,
    g1: [0.005, 0.1, 0.2],
    g2: [0.02, 0.06, 0.1],
    multiple: [7, 13, 20],
    div: [0, 0, 0],
    guidance: [
      [
        ["Next reported quarter", "下一待披露季度"],
        [
          "2026 Q4: gross bookings $5.74–5.94bn, adjusted EBITDA $188–213m; EBITDA/gross bookings 3.3–3.6%.",
          "2026 年第四季度：总预订额 57.4–59.4 亿美元，调整后 EBITDA 1.88–2.13 亿美元；占总预订额 3.3%–3.6%。",
        ],
      ],
      [
        ["Full year and beyond", "全年及远期"],
        [
          "No full-year revenue or EPS guidance used. Gross bookings are not Lyft revenue.",
          "未采用全年收入或 EPS 指引。总预订额不是 Lyft 收入。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · risks", "悲观 · 风险"],
        [
          "Driver incentives, claims costs, and AV partners' bargaining power pressure unit economics.",
          "司机补贴、保险赔付及自动驾驶伙伴议价能力挤压单次出行利润。",
        ],
      ],
      [
        ["Base · model bridge", "基准 · 指引衔接"],
        [
          "Annualize the $200.5m quarterly EBITDA midpoint, then retain 70% as a modeled cash proxy after cash costs, divided by outstanding shares. Not company FCF guidance.",
          "将季度 EBITDA 中点 2.005 亿美元年化，扣除模型现金成本后保留 70%，再除以在外股数；不是公司 FCF 指引。",
        ],
      ],
      [
        ["Bull · opportunity", "乐观 · 机会"],
        [
          "Better density and insurance economics improve contribution per ride; evaluate AV access by incremental gross profit, not ride counts alone.",
          "密度和保险成本改善提高每单贡献；自动驾驶接入要看增量毛利，不能只看单量。",
        ],
      ],
    ],
  },
  CRCL: {
    slug: "circle-internet",
    name: ["Circle Internet Group", "Circle Internet Group"],
    metric: ["Modeled normalized earnings / share", "模型每股正常化利润"],
    source:
      "https://s206.q4cdn.com/265218871/files/doc_earnings/2026/q3/earnings-result/3Q26-Earnings-Release.pdf",
    anchor: 1.7214936054720276,
    start: 1.7214936054720276,
    g1: [0.01, 0.16, 0.3],
    g2: [0.03, 0.09, 0.15],
    multiple: [10, 20, 32],
    div: [0, 0, 0],
    guidance: [
      [
        ["Next reported quarter", "下一待披露季度"],
        [
          "No next-quarter quantified earnings range verified. Q3 average USDC was $73.3bn; $182m ARC token presale was included in Q3 other revenue.",
          "未核实下一季度定量盈利区间。第三季度 USDC 平均流通额 733 亿美元；其他收入包含 1.82 亿美元 ARC 代币预售收入。",
        ],
      ],
      [
        ["Full year and beyond", "全年及远期"],
        [
          "FY26 other revenue $310–330m, RLDC margin 41.7–43.7%, adjusted opex $570–585m. Through-cycle multi-year USDC circulation CAGR target is 40%, not revenue or EPS guidance.",
          "2026 财年其他收入 3.10–3.30 亿美元，扣分销等成本后收入率 41.7%–43.7%，调整后费用 5.70–5.85 亿美元。跨周期 USDC 流通额目标 CAGR 40%，不是收入或 EPS 指引。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · risks", "悲观 · 风险"],
        [
          "Lower policy rates reduce reserve yield; higher distribution sharing can absorb the benefits of USDC growth.",
          "降息减少储备资产利息，渠道分成提高可能抵消 USDC 增长。",
        ],
      ],
      [
        ["Base · model bridge", "基准 · 指引衔接"],
        [
          "Remove the ARC presale from the Q3 run rate, apply the FY26 RLDC and adjusted opex midpoints and a modeled 25% tax rate. The guided margin itself includes presale effects; normalization is approximate, not GAAP EPS.",
          "剔除第三季度 ARC 预售后年化，并套用全年扣分销成本后收入率及调整后费用中点，假设税率 25%。公司指引利润率本身仍含预售影响，结果是近似值，不是 GAAP EPS。",
        ],
      ],
      [
        ["Bull · opportunity", "乐观 · 机会"],
        [
          "Payment and settlement volumes grow without proportional distribution expense. Track reserve yield, revenue sharing and usage beyond issuance.",
          "支付和结算规模增长，但渠道成本不同比上升。跟踪储备收益率、分成及发行之外的实际使用。",
        ],
      ],
    ],
  },
  MARA: {
    slug: "mara-holdings",
    name: ["MARA Holdings", "MARA Holdings"],
    metric: ["Modeled common book / share", "模型每股普通股账面权益"],
    source:
      "https://ir.mara.com/sec-filings/all-sec-filings/content/0001507605-26-000026/0001507605-26-000026.pdf",
    anchor: 6.077109159189607,
    start: 6.077109159189607,
    g1: [-0.16, 0.04, 0.18],
    g2: [-0.06, 0.03, 0.1],
    multiple: [0.4, 0.9, 1.4],
    div: [0, 0, 0],
    guidance: [
      [
        ["Next reported quarter", "下一待披露季度"],
        [
          "No next-quarter earnings guidance verified. Q3 produced 2,247 BTC and ended with 34,012 BTC, including loaned and pledged holdings.",
          "未核实下一季盈利指引。第三季度产出 2,247 枚 BTC，期末持有 34,012 枚，含出借及抵押部分。",
        ],
      ],
      [
        ["Full year and beyond", "全年及远期"],
        [
          "After quarter-end, MARA sold 13,597 BTC and repaid $750m BTC-backed debt. Those transactions are not numeric multi-year guidance.",
          "期后出售 13,597 枚 BTC，并偿还 7.5 亿美元 BTC 抵押债务。这些交易不是多年量化指引。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · risks", "悲观 · 风险"],
        [
          "Bitcoin price, network difficulty and power costs compress mining contribution; holdings cannot all fund operations without friction.",
          "币价、全网难度和电费会压缩挖矿贡献；并非所有持有资产都能无摩擦变现。",
        ],
      ],
      [
        ["Base · model bridge", "基准 · 指引衔接"],
        [
          "Start from reported Q3 equity per dated share, not a current BTC NAV. Subsequent BTC sales and debt repayments make the September balance an outdated spot exposure.",
          "以披露的第三季度权益除以有日期的在外股数作为起点，不当作当前 BTC 净值。期后卖币和偿债改变了风险敞口。",
        ],
      ],
      [
        ["Bull · opportunity", "乐观 · 机会"],
        [
          "Lower financing expense and better power utilization can support the balance sheet; require contracted HPC cash flows before assigning an AI premium.",
          "融资费用下降和电力利用率改善支撑资产负债表；高性能计算没有合同现金流前不加 AI 溢价。",
        ],
      ],
    ],
  },
  BMNR: {
    slug: "bitmine",
    name: ["Bitmine Immersion Technologies", "Bitmine Immersion Technologies"],
    metric: ["Indicative common asset value / share", "估算每股普通股资产净值"],
    source:
      "https://www.sec.gov/Archives/edgar/data/1829311/000149315226057580/ex99-1.htm",
    anchor: 15.084978207737649,
    start: 15.084978207737649,
    g1: [-0.16, 0.07, 0.26],
    g2: [-0.06, 0.05, 0.14],
    multiple: [0.55, 0.95, 1.35],
    div: [0, 0, 0],
    guidance: [
      [
        ["Next reported quarter", "下一待披露季度"],
        [
          "No next-quarter earnings range verified. December 20 disclosure: 6,115,953 ETH, 216 BTC and $211m cash and marketable securities.",
          "未核实下一季盈利区间。12 月 20 日披露持有 6,115,953 枚 ETH、216 枚 BTC，以及 2.11 亿美元现金和有价证券。",
        ],
      ],
      [
        ["Full year and beyond", "全年及远期"],
        [
          "The 5% ETH accumulation objective was reported as reached. This is a treasury objective, not multi-year earnings or dividend guidance.",
          "公司披露达到以太币供应量 5% 的持仓目标。这是财库目标，不是多年盈利或股息指引。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · risks", "悲观 · 风险"],
        [
          "ETH drawdown and unfavorable equity issuance can reduce asset value per share even if coin count rises; private investments may not realize stated amounts.",
          "ETH 回撤及低价增发会降低每股资产价值，即使币数增加。非上市投资未必能按披露金额变现。",
        ],
      ],
      [
        ["Base · model bridge", "基准 · 指引衔接"],
        [
          "Use reported $9.8bn gross holdings less a $350m preferred claim proxy and the last dated cover share count. Not a same-date audited NAV; excludes other unquantified claims and later common issuance.",
          "以披露的 98 亿美元总持仓减去 3.50 亿美元优先股请求权近似值，除以最近申报封面股数。不是同日审计净值，未扣未量化的其他请求权或后续增发。",
        ],
      ],
      [
        ["Bull · opportunity", "乐观 · 机会"],
        [
          "Staking may improve cash carry and ETH appreciation lifts inventory value. Compare net asset value per share, not ETH count, after financing.",
          "质押可增加收益，ETH 升值提高持仓价值。融资后要看每股净值，不能只看币数。",
        ],
      ],
    ],
  },
  MSTR: {
    slug: "strategy",
    name: ["Strategy", "Strategy"],
    metric: ["Indicative common asset value / share", "估算每股普通股资产净值"],
    source:
      "https://www.sec.gov/Archives/edgar/data/1050446/000119312526504333/mstr-20261221.htm",
    anchor: 85.87176604421413,
    start: 85.87176604421413,
    g1: [-0.16, 0.08, 0.25],
    g2: [-0.05, 0.06, 0.14],
    multiple: [0.5, 1.05, 1.5],
    div: [0, 0, 0],
    guidance: [
      [
        ["Next reported quarter", "下一待披露季度"],
        [
          "No next-quarter earnings guidance used. December 21 filing reports 855,000 BTC and $3.66bn in USD Reserve plus $1.08bn in USD Cash.",
          "未采用下一季度盈利指引。12 月 21 日申报披露 855,000 枚 BTC，36.6 亿美元储备另加 10.8 亿美元现金。",
        ],
      ],
      [
        ["Full year and beyond", "全年及远期"],
        [
          "Weekly treasury updates are actuals, not multi-year earnings guidance. Stock and preferred issuance materially change common exposure.",
          "每周财库更新是实际值，不是多年盈利指引。普通股及优先股发行会显著改变普通股风险敞口。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · risks", "悲观 · 风险"],
        [
          "Falling BTC and an equity discount can impair financing while preferred distributions and bond maturities continue.",
          "BTC 下跌与股票折价同时出现会削弱融资能力，但优先股分派和债务到期不会消失。",
        ],
      ],
      [
        ["Base · model bridge", "基准 · 指引衔接"],
        [
          "Assume BTC at $60,000, add disclosed December liquidity, subtract Q3 carrying debt and preferred capital, and divide by the dated cover common count. Mixed dates and carrying claims make this a sensitivity model, not audited or current NAV.",
          "假设 BTC 为 6 万美元，加 12 月披露资金，减第三季度债务及优先资本账面值，再除以申报封面股数。日期不同且采用账面负债，只作敏感性测算，不是实时或审计净值。",
        ],
      ],
      [
        ["Bull · opportunity", "乐观 · 机会"],
        [
          "BTC upside and issuance above asset value can increase common NAV per share. Check financing after preferred servicing and compare BTC per fully diluted share.",
          "BTC 上涨和高于净值的增发可提高每股普通股净值。先考虑优先股付息，再看完全摊薄后每股 BTC。",
        ],
      ],
    ],
  },
} satisfies Record<string, Spec>;

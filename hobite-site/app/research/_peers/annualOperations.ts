import type { Company } from "./complete";

type Copy = [string, string];
type Metric = {
  id: string;
  label: Copy;
  unit: string;
  values: (number | null)[];
  basis: Copy;
};
type Series = {
  periods: string[];
  sources: string[];
  metrics: Metric[];
  note?: Copy;
};
const full: Copy = ["Full fiscal year", "完整财年"];
const end: Copy = ["Fiscal year-end", "财年末"];
const unavailable: Copy = [
  "Full-year figure not separately reported in the cited results",
  "所引财报未单独披露全年值",
];
const q4: Copy = [
  "Q4 observation; not a full-year average",
  "第四季度观测值，非全年均值",
];
const m = (
  id: string,
  en: string,
  zh: string,
  unit: string,
  values: Metric["values"],
  basis = full,
): Metric => ({ id, label: [en, zh], unit, values, basis });

const redditAnnual = [
  {
    id: "global",
    en: "Global",
    zh: "全球",
    sales: [1300.2, 2202.5],
    days: [
      [82.7, 91.2, 97.2, 101.7],
      [108.1, 110.4, 116, 121.4],
    ],
  },
  {
    id: "us",
    en: "US",
    zh: "美国",
    sales: [1063.6, 1785.6],
    days: [
      [41.5, 45.5, 48.2, 48],
      [50.1, 50.3, 51.6, 52.5],
    ],
  },
  {
    id: "intl",
    en: "International",
    zh: "海外",
    sales: [236.6, 416.9],
    days: [
      [41.2, 45.7, 49, 53.7],
      [58, 60.1, 64.4, 68.9],
    ],
  },
].flatMap(({ id, en, zh, sales, days }) => {
  const dau = days.map(
    (qs, y) =>
      qs.reduce((s, q, i) => s + q * [91 - y, 91, 92, 92][i], 0) / (366 - y),
  );
  return [
    m(
      id + "_dau",
      en + " average daily active uniques",
      zh + "全年平均日活",
      "M",
      dau,
      ["Quarterly observations weighted by days", "按各季天数加权"],
    ),
    m(
      id + "_arpu",
      en + " full-year revenue per average daily user",
      zh + "全年每平均日活收入",
      "USD",
      sales.map((v, i) => v / dau[i]),
      [
        "Full-year sales / weighted annual DAU; derived",
        "全年收入 ÷ 加权日活，推算",
      ],
    ),
  ];
});

export const annualOperations: Record<Company, Series> = {
  ADBE: {
    periods: ["FY2026"],
    sources: [
      "https://www.sec.gov/Archives/edgar/data/796343/000079634326000177/adbeex991q426.htm",
    ],
    metrics: [
      m("arr", "Ending recurring revenue", "期末 ARR", "USD B", [28.1], end),
      m(
        "ai_first",
        "AI-first revenue (disclosed lower bound)",
        "AI-first 收入（披露下限）",
        "USD M",
        [450],
      ),
      m("shares_repur", "Shares repurchased", "回购股数", "M", [34.2]),
    ],
  },
  AAOI: {
    periods: ["2024", "2025", "2026 target", "2027 target"],
    sources: [
      "https://www.sec.gov/Archives/edgar/data/1158114/000168316826008351/aaoi_ex9901.htm",
      "https://www.sec.gov/Archives/edgar/data/1158114/000143774926005875/aaoi20251231_10k.htm",
    ],
    metrics: [
      m("datacenter", "Data center sales", "数据中心收入", "USD M", [
        148.525,
        195.651,
        null,
        null,
      ]),
      m("catv", "CATV sales", "有线电视业务收入", "USD M", [
        87.713,
        245.124,
        null,
        null,
      ]),
      m("concentration", "Digicomm share of sales", "Digicomm 收入占比", "%", [
        34.1,
        53.1,
        null,
        null,
      ]),
      m(
        "capacity",
        "Year-end installed capacity target (lower bound)",
        "年末装机产能目标（下限）",
        "M units/month",
        [null, null, 0.5, 1],
        ["Company target; not actual shipments", "公司目标，非实际出货"],
      ),
    ],
  },
  AGNC: {
    periods: ["2023", "2024", "2025"],
    sources: [
      "https://investors.agnc.com/news-releases/news-release-details/agnc-investment-corp-announces-fourth-quarter-2023-financial",
      "https://agnc.com/2025-letter-to-stockholders/",
      "https://investors.agnc.com/news-releases/news-release-details/agnc-investment-corp-announces-fourth-quarter-2025-financial",
    ],
    metrics: [
      m(
        "dividend",
        "Common dividends per share",
        "每股普通股股息",
        "USD",
        [1.44, 1.44, 1.44],
      ),
      m(
        "return",
        "Economic return on tangible common equity",
        "有形普通股权益经济回报率",
        "%",
        [3, null, 22.7],
      ),
      m(
        "tbv",
        "Tangible book per common share",
        "每股普通股有形账面价值",
        "USD",
        [null, 8.41, 8.88],
        end,
      ),
    ],
  },
  ARE: {
    periods: ["2026 guidance", "2027 guidance"],
    sources: [
      "https://www.sec.gov/Archives/edgar/data/1035443/000103544326000084/ex991-2026investordaydec.htm",
    ],
    metrics: [
      m(
        "affo_guide",
        "Adjusted FFO per diluted share guidance midpoint",
        "每股摊薄调整后 FFO 指引中点",
        "USD",
        [6.4, 4.75],
        ["Company target", "公司指引"],
      ),
      m(
        "occupancy",
        "Year-end operating occupancy guidance midpoint",
        "年末经营入住率指引中点",
        "%",
        [null, 85],
        ["Company target", "公司指引"],
      ),
    ],
  },
  CRDO: {
    periods: ["FY2024", "FY2025", "FY2026"],
    sources: [
      "https://www.sec.gov/Archives/edgar/data/1807794/000162828026043303/crdo-20260502.htm",
    ],
    metrics: [
      m(
        "purchase_commitments",
        "Unconditional purchase commitments",
        "无条件采购承诺",
        "USD M",
        [null, null, 359.954],
        end,
      ),
      m(
        "receivables",
        "Accounts receivable",
        "应收账款",
        "USD M",
        [null, 162.144, 233.377],
        end,
      ),
      m(
        "inventories",
        "Inventories",
        "存货",
        "USD M",
        [null, 90.029, 250.831],
        end,
      ),
      m(
        "customer_a",
        "Annual filing: Customer A revenue share",
        "年报：客户 A 收入占比",
        "%",
        [39, 67, 49],
      ),
      m(
        "customer_b",
        "Annual filing: Customer B revenue share",
        "年报：客户 B 收入占比",
        "%",
        [null, null, 32],
      ),
      m(
        "customer_c",
        "Annual filing: Customer C revenue share",
        "年报：客户 C 收入占比",
        "%",
        [15, null, null],
      ),
      m(
        "customer_d",
        "Quarterly filing: Customer D revenue share",
        "季报：客户 D 收入占比",
        "%",
        [null, null, null],
        unavailable,
      ),
      m(
        "customer_e",
        "Quarterly filing: Customer E revenue share",
        "季报：客户 E 收入占比",
        "%",
        [null, null, null],
        unavailable,
      ),
    ],
    note: [
      "The annual filing uses its own anonymous customer labels. No mapping to quarterly labels is assumed. For B and C, blank percentages are explicitly below 10% where suppressed in the annual disclosure.",
      "年报使用自己的匿名客户代号，不假定与季报代号对应。B、C 占比留空的年份，年报明确标注低于 10%。",
    ],
  },
  RDDT: {
    periods: ["2024", "2025"],
    sources: [
      "https://s203.q4cdn.com/380862485/files/doc_financials/2025/q4/Q4-25-Shareholder-Letter.pdf#page=15",
      "https://www.sec.gov/Archives/edgar/data/1713445/000171344526000020/earningspressreleaseq425.htm",
      "https://www.sec.gov/Archives/edgar/data/1713445/000171344525000100/exhibit992q125.htm",
      "https://www.sec.gov/Archives/edgar/data/1713445/000171344525000225/exhibit992q325.htm",
      "https://www.sec.gov/Archives/edgar/data/1713445/000171344526000098/exhibit992q226.htm",
      "https://www.sec.gov/Archives/edgar/data/1713445/000171344524000052/q22024shareholderletter-.htm",
    ],
    metrics: [
      m(
        "global_sales",
        "Global revenue",
        "全球收入",
        "USD M",
        [1300.2, 2202.5],
      ),
      m("us_sales", "US revenue", "美国收入", "USD M", [1063.6, 1785.6]),
      m(
        "intl_sales",
        "International revenue",
        "海外收入",
        "USD M",
        [236.6, 416.9],
      ),
      ...(
        [
          ["global", "Global", "全球", [101.7, 121.4], [4.21, 5.98]],
          ["us", "US", "美国", [48, 52.5], [7.04, 10.79]],
          ["intl", "International", "海外", [53.7, 68.9], [1.67, 2.31]],
        ] as const
      ).flatMap(([id, en, zh, dau, arpu]) => [
        m(
          id + "_q4_dau",
          en + " Q4 DAUq",
          zh + "第四季度日活",
          "M",
          [...dau],
          q4,
        ),
        m(
          id + "_q4_arpu",
          en + " Q4 ARPU",
          zh + "第四季度每用户收入",
          "USD",
          [...arpu],
          q4,
        ),
      ]),
      ...redditAnnual,
      m(
        "ad_sales",
        "Advertising revenue (rounded)",
        "广告收入（约数）",
        "USD B",
        [null, 2.1],
      ),
      m("adj_ebitda", "Adjusted EBITDA", "调整后 EBITDA", "USD M", [298, 845]),
      m(
        "fully_diluted",
        "Fully diluted shares (issuer KPI)",
        "完全摊薄股数（公司口径）",
        "M",
        [206.2, 206.1],
        end,
      ),
    ],
    note: [
      "Annual DAU and annual revenue per average daily user are derived from the four shareholder letters, not issuer-reported annual ARPU. Q4 observations are shown separately.",
      "全年平均日活和全年每平均日活收入用四份季度股东信推算，并非公司披露的全年 ARPU。第四季度数据另列。",
    ],
  },
  HOOD: {
    periods: ["2024", "2025"],
    sources: [
      "https://investors.robinhood.com/news-releases/news-release-details/robinhood-reports-fourth-quarter-and-full-year-2025-results",
      "https://www.sec.gov/Archives/edgar/data/1783879/000178387926000023/hood-20251231.htm",
    ],
    metrics: [
      m("funded", "Funded customers", "入金客户", "M", [25.2, 27], end),
      m("gold", "Gold subscribers", "Gold 订阅用户", "M", [2.7, 4.2], end),
      m(
        "platform_assets",
        "Platform assets",
        "平台资产",
        "USD B",
        [192.9, 322.1],
        end,
      ),
      m("deposits", "Net deposits", "净入金", "USD B", [50.5, 68.1]),
      m(
        "transactions",
        "Transaction-based revenue",
        "交易收入",
        "USD M",
        [1647, 2628],
      ),
      m("options", "Options revenue", "期权收入", "USD M", [760, 1123]),
      m(
        "crypto",
        "Cryptocurrency revenue",
        "加密货币收入",
        "USD M",
        [626, 901],
      ),
      m("equities", "Equities revenue", "股票交易收入", "USD M", [177, 302]),
      m(
        "net_interest",
        "Net interest revenue",
        "净利息收入",
        "USD M",
        [1109, 1514],
      ),
      m("other", "Other revenue", "其他收入", "USD M", [195, 331]),
    ],
  },
  MU: {
    periods: ["FY2024", "FY2025", "FY2026"],
    sources: [
      "https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm",
    ],
    metrics: [
      m(
        "cloud",
        "Cloud Memory Business Unit revenue",
        "云内存业务收入",
        "USD M",
        [3792, 13524, 43085],
      ),
      m(
        "core_dc",
        "Core Data Center Business Unit revenue",
        "核心数据中心业务收入",
        "USD M",
        [4984, 7229, 37592],
      ),
      m(
        "cloud_core_mix",
        "Cloud Memory and Core Data Center share of revenue",
        "云内存与核心数据中心合计收入占比",
        "%",
        [
          ((3792 + 4984) / 25111) * 100,
          ((13524 + 7229) / 37378) * 100,
          ((43085 + 37592) / 133188) * 100,
        ],
      ),
    ],
    note: [
      "Business unit figures are on the FY2026 10-K presentation basis; they are not standalone HBM revenue.",
      "按 2026 财年 10-K 的业务部门口径列示，不代表单独的 HBM 收入。",
    ],
  },
  SNDK: {
    periods: ["FY2025", "FY2026"],
    sources: [
      "https://www.sandisk.com/company/newsroom/press-releases/2026/2026-08-05-sandisk-reports-fiscal-fourth-quarter-2026-financial-results",
      "https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm",
    ],
    metrics: [
      m("dc", "Datacenter revenue", "数据中心收入", "USD M", [960, 5153]),
      m("edge", "Edge revenue", "边缘业务收入", "USD M", [4127, 12160]),
      m("consumer", "Consumer revenue", "消费业务收入", "USD M", [2268, 2935]),
      m(
        "receivables",
        "Accounts receivable",
        "应收账款",
        "USD M",
        [1068, 4708],
        end,
      ),
      m(
        "flash_ventures",
        "Flash Ventures notes and investments (balance sheet)",
        "Flash Ventures 应收票据及投资（资产负债表）",
        "USD M",
        [654, 678],
        end,
      ),
      m(
        "jv_payments",
        "Net payments to Flash Ventures",
        "向 Flash Ventures 支付的净额",
        "USD M",
        [3400, 3600],
      ),
    ],
  },
  VRT: {
    periods: ["2024", "2025"],
    sources: [
      "https://investors.vertiv.com/financials/annual-reports/2026-Shareholder-Letter/default.aspx",
      "https://investors.vertiv.com/news/news-details/2026/Vertiv-Reports-Strong-Fourth-Quarter-with-Organic-Orders-Growth-of-252-and-Diluted-EPS-Growth-of-200-Adjusted-Diluted-EPS-37/default.aspx",
    ],
    metrics: [
      m("organic_sales", "Organic sales growth", "有机销售增速", "%", [
        null,
        26,
      ]),
      m(
        "organic_orders",
        "Full-year organic order growth",
        "全年有机订单增速",
        "%",
        [null, 81],
      ),
      m("backlog", "Backlog", "在手订单", "USD B", [null, 15], end),
    ],
    note: [
      "FY2025 organic order growth is the issuer's trailing twelve-month figure at year-end.",
      "2025 财年有机订单增速采用公司在年末披露的过去十二个月口径。",
    ],
  },
  MRVL: {
    periods: ["FY2024", "FY2025", "FY2026"],
    sources: [
      "https://investor.marvell.com/sec-filings/all-sec-filings/content/0001835632-26-000011/mrvl-20260131.htm",
    ],
    metrics: [
      m(
        "dc",
        "Data center revenue",
        "数据中心收入",
        "USD M",
        [2216.7, 4164.2, 6100.3],
      ),
      m(
        "dc_mix",
        "Data center share of sales",
        "数据中心收入占比",
        "%",
        [40, 72, 74],
      ),
    ],
  },
};

export function annualOperatingRows(t: Company) {
  const { periods, metrics, sources } = annualOperations[t];
  return metrics.flatMap((metric) =>
    periods.map((period, i) => ({
      period,
      id: metric.id,
      metric: metric.label[0],
      metricZh: metric.label[1],
      unit: metric.unit,
      value: metric.values[i],
      basis: metric.basis[0],
      basisZh: metric.basis[1],
      source: sources.join(" | "),
    })),
  );
}

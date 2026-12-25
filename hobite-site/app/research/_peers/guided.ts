type Pair = [string, string];
import { expandedGuidance } from "./expandedGuidance";
export type Spec = {
  slug: string;
  name: Pair;
  metric: Pair;
  source: string;
  guidance: [Pair, Pair][];
  drivers: [Pair, Pair][];
  anchor: number;
  start: number;
  g1: number[];
  g2: number[];
  multiple: number[];
  div: number[];
  sales?: number;
};
export const guided = {
  ...expandedGuidance,
  ADBE: {
    slug: "adobe",
    name: ["Adobe", "Adobe"],
    metric: ["GAAP EPS", "GAAP EPS"],
    source:
      "https://www.sec.gov/Archives/edgar/data/796343/000079634326000177/adbeex991q426.htm",
    anchor: 21.35,
    start: 18.27,
    sales: 28000,
    g1: [0.01, 0.08, 0.13],
    g2: [0.02, 0.06, 0.09],
    multiple: [10, 15, 21],
    div: [0, 0, 0],
    guidance: [
      [
        ["FY2027 Q1", "2027 财年第一季度"],
        [
          "Revenue $7.30–7.35bn; GAAP EPS $5.70–5.75; adjusted EPS $7.30–7.35.",
          "收入 73.0–73.5 亿美元；GAAP EPS 5.70–5.75 美元；调整后 EPS 7.30–7.35 美元。",
        ],
      ],
      [
        ["FY2027 and beyond", "2027 财年及以后"],
        [
          "FY27 revenue $27.90–28.10bn and GAAP EPS $21.25–21.45. Targets include an extra week worth approximately $520m of sales. No FY28+ numerical targets used.",
          "2027 财年收入 279–281 亿美元，GAAP EPS 21.25–21.45 美元。多出的一周预计带来约 5.2 亿美元收入。不把模型远期假设当作公司逐年指引。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · pricing and substitution", "悲观 · 定价和替代"],
        [
          "Generative design tools could reduce seat expansion and increase inference costs before customers pay for usage.",
          "生成式设计工具可能压制席位扩张；使用量增长也可能先增加推理成本，后贡献收入。",
        ],
      ],
      [
        ["Base · FY27 target midpoint", "基准 · 采用 2027 财年指引中点"],
        [
          "Year 1 uses $28.0bn sales and $21.35 GAAP EPS. Reported FY26 revenue was $26.642bn; excluding the extra week, implied sales growth is about 3.1%.",
          "第一年采用 280 亿美元收入和 21.35 美元 GAAP EPS。2026 财年收入为 266.42 亿美元；扣除额外一周贡献后，指引中点隐含约 3.1% 增长。",
        ],
      ],
      [
        ["Bull · monetization and workflow", "乐观 · 变现和工作流"],
        [
          "Firefly consumption, Acrobat and enterprise workflow attach lift per-customer revenue. Watch ARR and paid AI usage separately.",
          "Firefly 用量、Acrobat 和企业工作流交叉销售推高客单价。分别跟踪 ARR 和付费 AI 用量。",
        ],
      ],
    ],
  },
  AAOI: {
    slug: "applied-optoelectronics",
    name: ["Applied Optoelectronics", "Applied Optoelectronics"],
    metric: ["Modeled adjusted EPS", "模型调整后 EPS"],
    source:
      "https://www.sec.gov/Archives/edgar/data/1158114/000168316826008351/aaoi_ex9901.htm",
    anchor: 1.44,
    start: 0,
    g1: [-0.12, 0.22, 0.36],
    g2: [0.02, 0.08, 0.12],
    multiple: [8, 16, 24],
    div: [0, 0, 0],
    guidance: [
      [
        ["2026 Q4", "2026 年第四季度"],
        [
          "Sales $385–420m, adjusted gross margin 29.5–31%, adjusted EPS $0.48–0.63 on approximately 96m diluted shares.",
          "收入 3.85–4.20 亿美元，调整后毛利率 29.5%–31%，调整后 EPS 0.48–0.63 美元，约 9600 万摊薄股。",
        ],
      ],
      [
        ["2027 capacity plan", "2027 年产能计划"],
        [
          "Management targets >1m 800G/1.6T units per month by late 2027 versus >500k installed equipment capacity by late 2026. This is capacity, not shipment or revenue guidance.",
          "公司目标为 2027 年末每月产能超过 100 万只 800G／1.6T；2026 年末设备装机产能目标逾 50 万只。产能不等于出货或收入指引。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · capacity without utilization", "悲观 · 有产能但利用率不足"],
        [
          "Power and construction delays, yield losses, customer concentration and equity funding can overwhelm margin gains.",
          "供电、施工延迟、良率不及预期、客户集中及增发融资，都可能抵消毛利改善。",
        ],
      ],
      [
        ["Base · haircut to Q4 run rate", "基准 · 对四季度运行率打折"],
        [
          "Annualize Q4 guidance midpoint and recognize 65% of that sales run rate ($1.0465bn) and EPS run rate ($1.443). Utilization and mix assumptions are analyst estimates; equipment targets are not booked orders.",
          "将第四季度指引中点年化，基准取 65%：收入约 10.47 亿美元，调整后 EPS 约 1.44 美元。利用率和产品组合由模型假设，设备目标不是订单。",
        ],
      ],
      [
        ["Bull · 800G/1.6T ramp", "乐观 · 高速光模块放量"],
        [
          "Customer qualification converts into volume, utilization rises and fixed costs spread across shipments. Compare cash capex and collections against adjusted EPS.",
          "通过客户认证后放量，利用率提高，固定成本被更多出货摊薄。调整后 EPS 改善时仍需核对资本开支和回款。",
        ],
      ],
    ],
  },
  AGNC: {
    slug: "agnc-investment",
    name: ["AGNC Investment", "AGNC Investment"],
    metric: ["Tangible book value / share", "每股有形账面价值"],
    source:
      "https://investors.agnc.com/news-releases/news-release-details/agnc-investment-corp-announces-third-quarter-2026-financial",
    anchor: 7.13,
    start: 7.13,
    g1: [-0.06, 0, 0.04],
    g2: [-0.02, 0.01, 0.035],
    multiple: [0.8, 1.05, 1.2],
    div: [0.84, 1.2, 1.44],
    guidance: [
      [
        ["Next quarter and future years", "下一季及未来年度"],
        [
          "No numerical earnings or tangible book value guidance verified. December common dividend declared at $0.12; no assumption that this is a forward commitment.",
          "未核实到下一季或未来年度盈利、有形账面价值的量化指引。已宣派 12 月每股 0.12 美元，不代表未来承诺。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · widening MBS spreads", "悲观 · MBS 利差走阔"],
        [
          "Higher basis volatility and repo haircuts can force deleveraging. Agency credit support does not protect book value.",
          "利差波动或回购折扣上升会迫使降杠杆。机构担保不能保护账面价值。",
        ],
      ],
      [
        ["Base · observed tangible book", "基准 · 锚定有形账面价值"],
        [
          "Use Q3 $7.13 tangible book and a modeled $1.20 annual dividend, below the $1.44 run rate. Q3 net spread and dollar roll income was $0.37 per share; at-risk leverage was 7.9×.",
          "用第三季度每股 7.13 美元有形账面价值作为基期；模型股息为每年 1.20 美元，低于当前年化 1.44 美元。第三季度每股净利差与 dollar roll 收益 0.37 美元，风险杠杆 7.9 倍。",
        ],
      ],
      [
        [
          "Bull · stable funding and tighter spreads",
          "乐观 · 融资稳定、利差收窄",
        ],
        [
          "A tighter mortgage basis can restore book value. Monitor leverage and liquidity, and whether equity issuance is accretive to tangible book.",
          "按揭利差收窄可修复账面价值。跟踪杠杆、流动性和增发是否增厚每股有形账面价值。",
        ],
      ],
    ],
  },
  ARE: {
    slug: "alexandria-real-estate",
    name: [
      "Alexandria Real Estate Equities",
      "Alexandria Real Estate Equities",
    ],
    metric: ["Adjusted FFO / share", "每股调整后 FFO"],
    source:
      "https://www.sec.gov/Archives/edgar/data/1035443/000103544326000084/ex991-2026investordaydec.htm",
    anchor: 4.75,
    start: 6.4,
    g1: [-0.06, 0.015, 0.1],
    g2: [0.01, 0.04, 0.06],
    multiple: [7, 10, 14],
    div: [0.34, 0.48, 0.58],
    guidance: [
      [
        ["2026 Q4 and FY2026", "2026 年第四季度及全年"],
        [
          "FY26 adjusted FFO $6.38–6.42/share. Subtracting reported nine-month $5.00 implies $1.38–1.42 in Q4; this is arithmetic, not separate new guidance.",
          "2026 全年每股调整后 FFO 为 6.38–6.42 美元，减去前三季 5.00 美元，隐含第四季度为 1.38–1.42 美元；属推算，不是单独发布的新指引。",
        ],
      ],
      [
        ["FY2027 and beyond", "2027 财年及以后"],
        [
          "FY27 adjusted FFO $4.50–5.00/share and year-end operating occupancy 84–86%. Management discussed 2028 inflection near the low end of FY27, not formal 2028 guidance.",
          "2027 财年每股调整后 FFO 4.50–5.00 美元，年末经营入住率 84%–86%。管理层提到 2028 年或在 2027 指引低端附近见底，并非正式指引。",
        ],
      ],
    ],
    drivers: [
      [
        ["Bear · vacancies and funding", "悲观 · 空置与融资"],
        [
          "Lab tenants delay leasing and tenant improvements drain cash. Funding costs stay high while property sales reduce recurring NOI.",
          "实验室租户推迟签约；装修补贴占用现金，融资成本高企，出售物业也会减掉经常性 NOI。",
        ],
      ],
      [
        ["Base · FY27 FFO midpoint", "基准 · 采用 2027 FFO 指引中点"],
        [
          "Start at $4.75 and model $4.50 for 2028, consistent with directional management commentary, not a formal target. Adjusted FFO is not AFFO or distributable cash.",
          "以 4.75 美元起步。2028 年模型值为 4.50 美元，与管理层定性讨论一致，不是正式指引。调整后 FFO 不是 AFFO 或可分配现金。",
        ],
      ],
      [
        [
          "Bull · re-leasing and lower cost of capital",
          "乐观 · 再出租与融资成本下降",
        ],
        [
          "Re-leasing and completion of already leased projects lift cash NOI while dispositions cover capital needs. Track cash rent spreads and occupancy.",
          "再出租和已预租项目交付带动现金 NOI，资产处置覆盖资本需求。跟踪现金租金价差和入住率。",
        ],
      ],
    ],
  },
} satisfies Record<string, Spec>;
export type GuidedTicker = keyof typeof guided;
export const isGuided = (t: string): t is GuidedTicker =>
  Object.hasOwn(guided, t);

export function guidedForecast(
  t: GuidedTicker,
  price: number,
  scenario: number,
  rate = 0.1,
) {
  const c: Spec = guided[t],
    g = c.g1[scenario],
    h = c.g2[scenario],
    multiple = c.multiple[scenario];
  let value = c.anchor * (scenario === 0 ? 0.8 : scenario === 2 ? 1.2 : 1),
    dividends = 0;
  let revenue = c.sales ?? (t === "AAOI" ? 1046.5 : null);
  if (revenue != null && scenario !== 1) revenue *= scenario === 0 ? 0.9 : 1.1;
  const rows = Array.from({ length: 10 }, (_, i) => {
    if (i) {
      value =
        t === "ARE" && scenario === 1 && i === 1
          ? 4.5
          : value * (1 + (i < 5 ? g : h));
      if (revenue != null) revenue *= 1 + (i < 5 ? g : h);
    }
    const div = t === "ARE" ? value * c.div[scenario] : c.div[scenario];
    dividends += div;
    const exit = value * multiple;
    const pv = Array.from({ length: i + 1 }, (_, j) => j).reduce(
      (s, j) => s + (t === "ARE" ? 0 : div) / (1 + rate) ** (j + 1),
      0,
    );
    return {
      year: i + 1,
      value,
      revenue,
      div,
      dividends,
      exit,
      priceCagr: (exit / price) ** (1 / (i + 1)) - 1,
      totalCagr: ((exit + dividends) / price) ** (1 / (i + 1)) - 1,
      required15: (price * 1.15 ** (i + 1)) / multiple,
      pv,
    };
  });
  const at = (n: number) => {
    const row = rows[n - 1],
      cash = rows.slice(0, n);
    const pv =
      cash.reduce((s, r) => s + r.div / (1 + rate) ** r.year, 0) +
      row.exit / (1 + rate) ** n;
    return {
      ...row,
      pv,
      required15:
        (price * 1.15 ** n -
          cash.reduce((s, r) => s + r.div * 1.15 ** (n - r.year), 0)) /
        multiple,
    };
  };
  return { rows, five: at(5), ten: at(10), multiple, g, h };
}

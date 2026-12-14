export const path = "/research/2027-bank-economic-outlook";
export type Pair = [string, string];
type Annual = [number | null, number, number?]; // 2026 estimate, 2027 and optional 2028 forecasts
export const regions = {
  world: ["World", "全球"], us: ["US", "美国"], euro: ["Euro area", "欧元区"],
  china: ["China", "中国"], japan: ["Japan", "日本"], uk: ["UK", "英国"], canada: ["Canada", "加拿大"],
} satisfies Record<string, Pair>;
export type Region = keyof typeof regions;
export const keys = Object.keys(regions) as Region[];

type Bank = {
  id: string;
  name: Pair;
  desk: string;
  vintage: string;
  source: string;
  url: string;
  gdp: Partial<Record<Region, Annual>>;
  inflation?: Partial<Record<Region, Annual>>;
  note: Pair;
};

export const banks: Bank[] = [
  {
    id: "ms", name: ["Morgan Stanley", "摩根士丹利"], desk: "Research",
    vintage: "2026-11-18", source: "AI Growth Meets an Oil Shock",
    url: "https://www.morganstanley.com/insights/articles/global-economic-outlook-2027",
    gdp: { world: [3.5, 3.3, 3.4], us: [null, 2.5, 2.7] },
    note: [
      "AI investment and productivity together account for more than one percentage point of projected US growth. The risk is timing: data centers can absorb capital well before customers see measurable savings.",
      "大摩估计，AI 投资和生产率提升合计拉动美国经济增长超过 1 个百分点。两者的时间差很关键：机房建好时，企业客户未必已经省下了钱。",
    ],
  },
  {
    id: "sc", name: ["Standard Chartered", "渣打"], desk: "Global Research",
    vintage: "2026-12-03", source: "Global Focus · A cautious bounce-back · pp. 3, 5–6",
    url: "https://www.sc.com/en/uploads/sites/66/content/docs/SC-CIB-Global-Research-2027-outlook-exec-summary.pdf",
    gdp: { world: [3.2, 3.5, 3.5], us: [2.4, 2.5], euro: [null, 1.2], china: [4.6, 4.3] },
    note: [
      "Stronger productivity lifts US wages and demand in this case. In China, export strength does not fully offset weaker property and infrastructure investment. For Europe, elevated fuel bills squeeze household income and business margins.",
      "渣打认为，生产率提高会带动美国工资和消费。中国出口有支撑，但难抵地产和基建投资放缓。欧洲家庭和企业都要承担更高的能源账单。",
    ],
  },
  {
    id: "gs", name: ["Goldman Sachs", "高盛"], desk: "Research",
    vintage: "2026-11-13", source: "Global economy · Real GDP growth forecasts, 12 Nov",
    url: "https://www.goldmansachs.com/insights/articles/the-global-economy-is-forecast-to-grow-2-point-8-percent-in-2027-as-oil-prices-decline",
    gdp: { world: [2.7, 2.8], us: [2.3, 2.4], euro: [1, 0.9], china: [4.6, 4.5], japan: [0.9, 1], uk: [1.6, 1.4], canada: [0.9, 1.8] },
    note: [
      "The forecast assumes Brent falls to $78 per barrel by end-2027. As tariff effects fade, US core PCE inflation falls from 3.2% to 2.4% between the two year-ends. Neither number is an annual CPI average.",
      "高盛假设布伦特原油到 2027 年底降至每桶 78 美元。随着关税影响淡出同比基数，美国核心 PCE 通胀率从 2026 年底的 3.2% 降到次年年底的 2.4%。这两个数都不能当作全年 CPI。",
    ],
  },
  {
    id: "rbc", name: ["RBC", "加拿大皇家银行"], desk: "Economics",
    vintage: "2026-12-11", source: "Monthly Forecast Update · pp. 3–5",
    url: "https://www.rbc.com/en/economics/wp-content/uploads/sites/23/2026/12/MFU-PDF-Dec11.pdf#page=4",
    gdp: { us: [2.4, 2.4], euro: [1, 1.2], uk: [1.6, 1.4], canada: [0.9, 1.7] },
    inflation: { us: [3.5, 2.5], euro: [3, 2.6], uk: [3.1, 3.1], canada: [2.7, 2.4] },
    note: [
      "RBC revised its first-quarter Fed call from one hike to two. Its US growth forecast barely moved. The policy revision reflects underlying inflation pressure, not a fresh surge in the GDP forecast.",
      "加拿大皇家银行把明年一季度美联储加息次数从一次改成两次，美国增长预测却几乎没动。它更担心核心通胀的黏性。",
    ],
  },
  {
    id: "ubs", name: ["UBS", "瑞银"], desk: "Global Wealth Management CIO",
    vintage: "2026-11-12", source: "Year Ahead · Sustaining resilience · p. 60",
    url: "https://www.ubs.com/global/en/wealthmanagement/insights/chief-investment-office/house-view/daily/2026/latest-20112026/_jcr_content/root/contentarea/mainpar/toplevelgrid_copy_co/col_1/textimage_copy_copy_.2081894133.file/dGV4dD0vY29udGVudC9kYW0vYXNzZXRzL3dtL2dsb2JhbC9jaW8vaG91c2Utdmlldy9kb2N1bWVudC95ZWFyLWFoZWFkLXN1c3RhaW5pbmctcmVzaWxpZW5jZS5wZGY%3D/year-ahead-sustaining-resilience.pdf#page=60",
    gdp: { world: [3.3, 3.5, 3.5], us: [2.4, 2.3, 2.4], euro: [1.1, 1.2, 1.1], china: [4.6, 4.6, 4.6], japan: [0.8, 0.9, 0.9], uk: [1.5, 1.1, 1.4], canada: [1, 1.9, 2.2] },
    inflation: { world: [3.8, 3.4, 2.7], us: [3.4, 2.3, 1.9], euro: [3.1, 3.1, 2.1], china: [0.9, 0.5, 0.6], japan: [1.8, 2, 1.5], uk: [3.2, 3.4, 2], canada: [2.8, 2.1, 2.1] },
    note: [
      "China grows 4.6% with just 0.5% inflation. A supplier can sell more units without raising prices. Look at selling prices and receivables before inferring stronger margins from real growth.",
      "瑞银给中国的组合是实际增长 4.6%、通胀 0.5%。企业可能卖得更多，却提不了价。判断利润率能否回升，还要看成交价和应收账款。",
    ],
  },
  {
    id: "ing", name: ["ING", "荷兰国际集团"], desk: "Economics",
    vintage: "2026-11", source: "Global Outlook · GDP and inflation tables · pp. 44–45",
    url: "https://think.ing.com/uploads/pdf-replacements/Global_Macro_Outlook_2027.pdf#page=44",
    gdp: { us: [2.4, 2.3, 2.2], euro: [1, 1.2, 1.3], china: [4.6, 4.5, 4.3], japan: [0.7, 1, 0.9], uk: [1.5, 1.2, 1.4], canada: [1, 2, 2] },
    inflation: { us: [3.5, 2.4, 2], euro: [3.2, 2.5, 2.1], china: [0.9, 1.2, 1.2], japan: [1.7, 2.3, 2.1], uk: [3.2, 3.6, 1.9], canada: [2.9, 2.3, 1.9] },
    note: [
      "The US slowdown is concentrated in the second quarter. The much sharper move is in inflation. A lower year-over-year print can reflect last year's price jump dropping out, even if current prices keep rising.",
      "ING 预计美国经济增速在二季度触底，通胀的降幅更大。去年涨价幅度大的月份退出同比计算后，即使本月价格还在上涨，同比读数也可能明显回落。",
    ],
  },
  {
    id: "db", name: ["Deutsche Bank", "德意志银行"], desk: "Private Bank CIO",
    vintage: "2026-11-24", source: "Perspectives 2027 · Appendix: macro forecasts, p. 30, note 2",
    url: "https://wealth.db.com/dam/deutschewealth/insights/investing-insights/economic-and-market-outlook/2027/perspectives-annual-outlook-2027.pdf#page=30",
    gdp: { world: [3, 3.4], us: [2.3, 2.1], euro: [0.9, 1.3], china: [4.6, 4.3], japan: [0.9, 1] },
    inflation: { us: [3.4, 2.9], euro: [3.1, 2.8], china: [0.8, 0.6], japan: [1.9, 2.1] },
    note: [
      "The private bank sees US unemployment holding at 4.3% and the fiscal deficit widening from 6.2% to 6.4% of GDP. Its slower growth case still leaves substantial demand for Treasury financing.",
      "德银私人银行预计，美国失业率维持在 4.3%，财政赤字占 GDP 的比例从 6.2% 升至 6.4%。即使增长放缓，美国财政部的融资需求仍然很大。",
    ],
  },
  {
    id: "citi", name: ["Citi", "花旗"], desk: "Research",
    vintage: "2026-10-30", source: "The Global Economy’s Tenuous Balance",
    url: "https://www.citigroup.com/global/insights/print/the-global-economys-tenuous-balance-resilience-amid-uncertainty",
    gdp: { world: [2.7, 2.8] }, inflation: { world: [3.4, 3] },
    note: [
      "Global headline inflation eases to 3.0% if oil moderates. Diesel and jet fuel had risen faster than crude. A smaller crude bill alone may not repair margins for carriers locked into expensive refined fuel.",
      "花旗预计，油价回落可让全球整体通胀降至 3.0%。此前柴油和航油涨得比原油快。即使原油降价，运输企业如果还在按高价采购成品油，利润也未必马上恢复。",
    ],
  },
  {
    id: "jpm", name: ["J.P. Morgan", "摩根大通"], desk: "Global Research",
    vintage: "2026-12-07", source: "Resilient markets, evolving risks · The global economy",
    url: "https://www.jpmorgan.com/insights/global-research/outlook/market-outlook",
    gdp: {},
    note: [
      "US growth is put at around 2.0%, with world growth quoted at a 2.7% annualized pace. The US caution rests on two slowdowns from 2026 to 2027: real business capital spending growth falls from 10% to 8%, and real consumption growth from 2.6% to 1.7%.",
      "摩根大通预计美国全年增长约 2.0%，全球增速按年化算为 2.7%。它对美国偏谨慎，原因在于两项支出都在减速：从 2026 到 2027 年，企业实际资本开支增速从 10% 降到 8%，实际消费增速从 2.6% 降到 1.7%。",
    ],
  },
  {
    id: "hsbc", name: ["HSBC", "汇丰"], desk: "Global Private Banking",
    vintage: "2026-11-12", source: "Artificial Intelligence, Real Returns · p. 24",
    url: "https://www.privatebanking.hsbc.com/content/dam/privatebanking/gpb/wealth-insights/investment-insights/house-views/2027/2027-investment-outlook-artificial-intelligence-real-returns.pdf#page=24",
    gdp: {},
    note: [
      "The chart shows a pronounced deceleration in Taiwan relative to the US. Slower orders after a large AI hardware build-out could hit export growth before they show up in US consumption. The bars lack numeric labels.",
      "汇丰图中，台湾地区经济增速的降幅明显大于美国。若 AI 硬件采购高峰过去，出口增速可能先于美国消费走弱。原图没有逐项标数，这里只看方向。",
    ],
  },
];

export const quarterly = [
  { id: "ing", gdp: [2.2, 2, 2.2, 2.3], inflation: [3.5, 2.3, 2.4, 1.8] },
  { id: "rbc", gdp: [2.2, 2.3, 2.3, 2.2], inflation: [3.4, 2.4, 2.4, 1.8] },
];

export const yields = [
  { years: 2, values: [4.85, 4.70, 4.80, 4.85] },
  { years: 5, values: [4.95, 4.80, 4.90, 5.00] },
  { years: 10, values: [5.10, 5.00, 5.05, 5.15] },
  { years: 30, values: [5.40, 5.35, 5.40, 5.45] },
];

export const us = banks.flatMap(bank => bank.gdp.us ? [{ bank, value: bank.gdp.us[1] }] : [])
  .sort((a, b) => b.value - a.value);
export const median = (us[Math.floor((us.length - 1) / 2)].value + us[Math.floor(us.length / 2)].value) / 2;
export const globalChanges = banks.flatMap(bank => {
  const pair = bank.gdp.world;
  if (!pair || pair[0] === null) return [];
  const start = pair[0], end = pair[1];
  return [{ bank, start, end, delta: Math.round((end - start) * 10) / 10 }];
}).sort((a, b) => b.delta - a.delta);

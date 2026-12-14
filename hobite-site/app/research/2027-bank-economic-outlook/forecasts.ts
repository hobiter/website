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
};

export const banks: Bank[] = [
  {
    id: "ms", name: ["Morgan Stanley", "摩根士丹利"], desk: "Research",
    vintage: "2026-11-18", source: "AI Growth Meets an Oil Shock",
    url: "https://www.morganstanley.com/insights/articles/global-economic-outlook-2027",
    gdp: { world: [3.5, 3.3, 3.4], us: [null, 2.5, 2.7] },
  },
  {
    id: "sc", name: ["Standard Chartered", "渣打"], desk: "Global Research",
    vintage: "2026-12-03", source: "Global Focus · A cautious bounce-back · pp. 3, 5–6",
    url: "https://www.sc.com/en/uploads/sites/66/content/docs/SC-CIB-Global-Research-2027-outlook-exec-summary.pdf",
    gdp: { world: [3.2, 3.5, 3.5], us: [2.4, 2.5], euro: [null, 1.2], china: [4.6, 4.3] },
  },
  {
    id: "gs", name: ["Goldman Sachs", "高盛"], desk: "Research",
    vintage: "2026-11-13", source: "Global economy · Real GDP growth forecasts, 12 Nov",
    url: "https://www.goldmansachs.com/insights/articles/the-global-economy-is-forecast-to-grow-2-point-8-percent-in-2027-as-oil-prices-decline",
    gdp: { world: [2.7, 2.8], us: [2.3, 2.4], euro: [1, 0.9], china: [4.6, 4.5], japan: [0.9, 1], uk: [1.6, 1.4], canada: [0.9, 1.8] },
  },
  {
    id: "rbc", name: ["RBC", "加拿大皇家银行"], desk: "Economics",
    vintage: "2026-12-11", source: "Monthly Forecast Update · pp. 3–5",
    url: "https://www.rbc.com/en/economics/wp-content/uploads/sites/23/2026/12/MFU-PDF-Dec11.pdf#page=4",
    gdp: { us: [2.4, 2.4], euro: [1, 1.2], uk: [1.6, 1.4], canada: [0.9, 1.7] },
    inflation: { us: [3.5, 2.5], euro: [3, 2.6], uk: [3.1, 3.1], canada: [2.7, 2.4] },
  },
  {
    id: "ubs", name: ["UBS", "瑞银"], desk: "Global Wealth Management CIO",
    vintage: "2026-11-12", source: "Year Ahead · Sustaining resilience · p. 60",
    url: "https://www.ubs.com/global/en/wealthmanagement/insights/chief-investment-office/house-view/daily/2026/latest-20112026/_jcr_content/root/contentarea/mainpar/toplevelgrid_copy_co/col_1/textimage_copy_copy_.2081894133.file/dGV4dD0vY29udGVudC9kYW0vYXNzZXRzL3dtL2dsb2JhbC9jaW8vaG91c2Utdmlldy9kb2N1bWVudC95ZWFyLWFoZWFkLXN1c3RhaW5pbmctcmVzaWxpZW5jZS5wZGY%3D/year-ahead-sustaining-resilience.pdf#page=60",
    gdp: { world: [3.3, 3.5, 3.5], us: [2.4, 2.3, 2.4], euro: [1.1, 1.2, 1.1], china: [4.6, 4.6, 4.6], japan: [0.8, 0.9, 0.9], uk: [1.5, 1.1, 1.4], canada: [1, 1.9, 2.2] },
    inflation: { world: [3.8, 3.4, 2.7], us: [3.4, 2.3, 1.9], euro: [3.1, 3.1, 2.1], china: [0.9, 0.5, 0.6], japan: [1.8, 2, 1.5], uk: [3.2, 3.4, 2], canada: [2.8, 2.1, 2.1] },
  },
  {
    id: "ing", name: ["ING", "荷兰国际集团"], desk: "Economics",
    vintage: "2026-11", source: "Global Outlook · GDP and inflation tables · pp. 44–45",
    url: "https://think.ing.com/uploads/pdf-replacements/Global_Macro_Outlook_2027.pdf#page=44",
    gdp: { us: [2.4, 2.3, 2.2], euro: [1, 1.2, 1.3], china: [4.6, 4.5, 4.3], japan: [0.7, 1, 0.9], uk: [1.5, 1.2, 1.4], canada: [1, 2, 2] },
    inflation: { us: [3.5, 2.4, 2], euro: [3.2, 2.5, 2.1], china: [0.9, 1.2, 1.2], japan: [1.7, 2.3, 2.1], uk: [3.2, 3.6, 1.9], canada: [2.9, 2.3, 1.9] },
  },
  {
    id: "db", name: ["Deutsche Bank", "德意志银行"], desk: "Private Bank CIO",
    vintage: "2026-11-24", source: "Perspectives 2027 · Appendix: macro forecasts, p. 30, note 2",
    url: "https://wealth.db.com/dam/deutschewealth/insights/investing-insights/economic-and-market-outlook/2027/perspectives-annual-outlook-2027.pdf#page=30",
    gdp: { world: [3, 3.4], us: [2.3, 2.1], euro: [0.9, 1.3], china: [4.6, 4.3], japan: [0.9, 1] },
    inflation: { us: [3.4, 2.9], euro: [3.1, 2.8], china: [0.8, 0.6], japan: [1.9, 2.1] },
  },
  {
    id: "citi", name: ["Citi", "花旗"], desk: "Research",
    vintage: "2026-10-30", source: "The Global Economy’s Tenuous Balance",
    url: "https://www.citigroup.com/global/insights/print/the-global-economys-tenuous-balance-resilience-amid-uncertainty",
    gdp: { world: [2.7, 2.8] }, inflation: { world: [3.4, 3] },
  },
  {
    id: "jpm", name: ["J.P. Morgan", "摩根大通"], desk: "Global Research",
    vintage: "2026-12-07", source: "Resilient markets, evolving risks · The global economy",
    url: "https://www.jpmorgan.com/insights/global-research/outlook/market-outlook",
    gdp: {},
  },
  {
    id: "hsbc", name: ["HSBC", "汇丰"], desk: "Global Private Banking",
    vintage: "2026-11-12", source: "Artificial Intelligence, Real Returns · p. 24",
    url: "https://www.privatebanking.hsbc.com/content/dam/privatebanking/gpb/wealth-insights/investment-insights/house-views/2027/2027-investment-outlook-artificial-intelligence-real-returns.pdf#page=24",
    gdp: {},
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

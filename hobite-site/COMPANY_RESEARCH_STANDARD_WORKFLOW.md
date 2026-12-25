# Company Research Standard Workflow

## Release gate: NVDA parity and append-only updates

- For stablecoin issuers, distinguish customer reserves from freely available company cash;
  model reserve yield, distribution economics and recurring operating costs separately.
  Isolate token-sale or other nonrecurring revenue. For miners and treasury companies,
  state holdings date, benchmark asset price, pledges, senior claims, dollar liquidity
  and dated common share count. Show a per-share price sensitivity. Do not use dated or
  mixed-date asset marks as a current audited NAV.
- When a listing is less than five years old, start the price chart at the first available
  listed observation. For foreign issuers, retain 20-F annual figures and signed-off
  earnings-release quarter data with their sources; missing balance or share facts stay null.
- Record historical quarter-to-FY presentation differences (field, fiscal period and amount)
  without overwriting source figures. Use matching fiscal periods in growth rates and
  require four consecutive quarters for trailing ratios.
- For Salesforce the existing `_company-research/CRM.json` remains the historical source.
  Preserve and update it through the company-research pipeline, then run the offline peer
  adapter. Archive the latest multi-class cover/XML separately where needed for other issuers;
  never substitute weighted diluted shares for the actual dated capitalization denominator.

- Retain historical market capitalization in valuation tables and exports. Do not chart
  annual or quarterly market cap as a histogram. Replace it with a five-year split-adjusted
  closing-price **line** chart, sampled at month-end, with an as-of date and source.
  Clearly distinguish price history from dividend-inclusive total return.
- Show next-quarter guidance and multi-year outlook separately, including ranges, dates,
  metrics, basis and sources. Use the company's latest numerical midpoint for matching
  metrics in the base case. Distinguish fiscal-year guidance, run-rate/capacity plans, and
  management commentary. Where guidance is absent, state that explicitly, use a reported
  operating anchor, and label all extrapolations as analyst assumptions.
- Keep company-specific bear/base/bull drivers and measurable downside risks and upside
  opportunities. For mortgage REITs use tangible book, spread and funding; for equity REITs
  use FFO/AFFO, lease economics and capital requirements. Do not force industrial FCF
  onto investment portfolios or equate FFO with distributable cash.

Applies to every new report and refresh, both languages, including non-chip issuers.
The live NVDA page, the last published issuer page and this specification are **additive**.
A layout pass, a successful build, or a count of sections is not a content audit.

- Inventory the previous routes, downloads, source files, charts, periods, field coverage and
  company-specific models before editing. Keep the old edition accessible, including its dated
  assumptions. Never remove observed cells, replace actuals with estimates or roll off old rows.
  Record corrections with original and replacement evidence. A missing series blocks release
  until recovered or documented as unavailable with the filing checked and reason.
- Include every available fiscal year and quarter, at least 10 years and 20 quarters where
  reported. Read comparative columns in initial filings, predecessor/carve-out statements
  and IPO disclosures. Mark changes in perimeter. Never fabricate pre-IPO prices or float.
- Snapshot: quote, source/date, split basis, YTD closing peak and drawdown, dated shares and
  source, cap, TTM revenue/net/FCF/EPS, P/E, model FPE, P/S, P/B, YoY shares and five-year IRR.
- Order: quarterly then annual results; issuer guidance and midpoint bridge; quarterly then
  annual balance sheet; products, competitive position, unit economics and risks; ownership;
  historical valuation; forecasts; return hurdles; filing inventory and downloads.
- **Mandatory annual parity:** Every quarterly data field, including company-specific
  operating KPIs, must also appear in annual tables, corresponding charts and exports
  in both languages. Add the annual counterpart whenever adding a quarterly metric.
  Use fiscal-year flows, year-end balances and annual weighted averages or recomputed
  ratios as appropriate. Use year-over-year changes for the annual counterpart of QoQ.
  If an annual value is unavailable or not meaningful, retain the field, show N/A
  and explain why. Never silently omit it or invent a value.
- Both frequencies: revenue, gross/operating/net income and margins, R&D, CFO, capex,
  FCF and margin, EPS, SBC, issuance, repurchases and dividends. Show quarterly QoQ/YoY
  for revenue/FCF/EPS and annual start/end, 1/3/5/10-year growth and full-span CAGR.
  Reconcile four quarters to FY at filing precision. Reconstruct cumulative flows only.
  Use issuer Q4 EPS and basic/diluted denominators, never subtract EPS. Flag all estimates.
- Balance: assets, book equity, book/share, cash equivalents, current and long investments,
  both liquidity totals, funded and net debt, lease exposure. Distinguish unavailable vs zero.
- Ownership: period-end or clearly dated cover shares by class, reported float shares only,
  weighted basic/diluted shares, absolute and relative QoQ/YoY changes, cumulative dilution
  (1 - first/current). Price date, close, market cap, EV, P/E, P/S, P/B and FCF yield for
  annual and trailing quarterly periods; historical splits, currency and ADS conversions.
- Operations: product/segment amounts, mix, YoY and percentage-point changes, technology,
  costs, competition, financing commitments, governance, monitoring thresholds and impact
  of misses. Use relevant KPIs (e.g. customer concentration, regional DAUq and ARPU).
- Three distinct scenarios x ten individual years. Disclose anchor, two-stage growth,
  margins, diluted shares, EPS, net income, capex, CFO, FCF, SBC, economic cash, dividends
  and funding. Separate cash and earnings exits. Do not charge dilution twice. Include
  5/10-year growth checkpoints, DCF, PV split, terminal weight, upside, exit multiples,
  price CAGR, total returns, shareholder IRR, reverse DCF, growth gap, EPS and EPS CAGR
  required at cost of equity and 15%, bear/bull reward-risk, 5x3 sensitivity. No invented
  probabilities. Document sector substitutions, e.g. distributable bank profits.
- Provide filing dates, source URLs, XBRL field provenance, per-field coverage and
  bilingual CSV/JSON links. Single-series bars, multi-series lines, sparse axis labels,
  collapsible long tables with mobile reflow. Test 390, 768 and 1440 px, both languages.

### Incremental workflow (peer reports)

1. Keep the committed compressed SEC, share and quote baselines under
   `scripts/data/peer-filings/`, normalized histories and evidence. Git preserves each
   previous edition. Do not use temporary directories as the only copy. Never send the
   full raw archive to the model; review changed fields and exceptions only.
2. Check accession, form, filing date, split and primary document against EDGAR.
   Run `python -B scripts/peer_increment.py TICKER ACCESSION PRIMARY.htm YYYY-MM-DD`
   once per new report, oldest first. Uses the filing's extracted XML and only missing
   market dates. A cached accession should require no download. Review amendments,
   multi-class shares, restatements, foreign forms and split changes separately; never
   silently fold them into ordinary updates. Archive the earnings release overrides in
   `scripts/data/peer-filings/reported.json` with source URL.
3. Run `python -B scripts/refresh-peer.py TICKER` offline. It must not change other issuers.
   Compare period/field coverage to the previous version, inspect the small diff, update
   the dated guidance, industry KPIs and scenario inputs separately. Preserve all raw files.
4. Run `npm run build` then `node scripts/test-peer-reports.mjs`. Add each new ticker to the
   route matrix and period floors before publication. Verify archive replay, quarter sums,
   market caps, every forecast identity, IRR/hurdle math, CSV/JSON and the visible bilingual
   tables. Increase floors when periods are added. Record unresolved exceptions in the PR.
   Use the corresponding issuer adapters and equivalent checks for other page families.

This is the standard Hobite workflow for building a complete fundamental research hub for a public company.

## Objective

Create a publishable, institutional-grade company research page with:

- SEC-backed historical financials
- Filing inventory
- Operating metrics
- Company-specific economics
- Forecast and valuation model
- Price-implied expectations, 5- and 10-year returns, and downside risk (Phase 6A)
- Historical valuation context
- Annual and quarterly share-count history, ownership dilution, and current market capitalization
- Chart dashboard
- Source audit
- Publication QA record

For batch research requests, each company must independently satisfy every
completion criterion. Reuse rendering and data extraction infrastructure, not
generic investment conclusions. A latest-quarter refresh alone is not a complete
research update: the active edition must include the full historical statements,
share history, operating comparisons, company-specific technical mechanism and
competition, annual bear/base/bull models, and dated market valuations. Archive
superseded assumptions instead of presenting inconsistent models as current.

## Recommended Route Structure

Use one dedicated route per company:

```text
app/research/{company-slug}-complete-fundamental-analysis/
```

Recommended files:

```text
page.tsx
filings.ts
annualFinancials.ts
quarterlyFinancials.ts
subscriberMetrics.ts / operatingMetrics.ts
contentEconomics.ts / unitEconomics.ts / segmentEconomics.ts
forecastModel.ts
valuationHistory.ts
reportContent.ts
researchPlan.ts
sourceAudit.ts
publicationQa.ts
```

Use company-specific modules when the business model requires them. For example:

- Netflix: `contentEconomics.ts`, `subscriberMetrics.ts`
- Bank: deposits, loans, credit losses, capital ratios
- SaaS: ARR, NRR, RPO, customers, margins
- Semiconductor: revenue by segment, gross margin, inventory, capex
- Retail: stores, comps, traffic, inventory, unit economics

## Source Hierarchy

1. SEC filings are authoritative.
2. Company investor relations materials support commentary and operating metrics.
3. Market data supports valuation history.
4. Peer filings support competition and benchmarking.
5. Third-party industry data is optional and should be clearly labeled.

## Phase 1: Source Inventory

Create a filing inventory from SEC submissions:

```text
https://data.sec.gov/submissions/CIK{CIK}.json
```

Include:

- S-1 / S-1/A if available
- 10-K / 10-K/A
- 10-Q / 10-Q/A

Output:

- `filings.ts`
- latest annual filing
- latest quarterly filing
- registration filings
- annual filings
- quarterly filings

## Phase 2: Annual Financial Database

Build annual rows from SEC XBRL company facts:

```text
https://data.sec.gov/api/xbrl/companyfacts/CIK{CIK}.json
```

Core fields:

- Revenue
- Gross profit
- Operating income
- Net income
- Diluted EPS
- Operating cash flow
- Capital expenditures
- Free cash flow
- Cash and equivalents
- Total assets
- Total liabilities
- Total interest-bearing borrowings (current and noncurrent; separately disclose lease liabilities)
- Cash, equivalents and reported marketable investments, with scope and net debt reconciliation
- Long-term debt
- Shareholder equity
- Period-end shares outstanding, public float (when disclosed), and weighted-average basic and diluted shares
- Gross margin
- Operating margin
- Net margin
- FCF margin
- Period-end shares outstanding, public float (when disclosed), and quarterly weighted-average basic and diluted shares
- ROE

If early-year XBRL is incomplete, manually extract audited 10-K tables and flag those rows for second-pass audit.

Output:

- `annualFinancials.ts`

## Phase 3: Quarterly Financial Database

Build quarterly rows from SEC XBRL frames.

Core fields:

- Revenue
- Operating income
- Operating margin
- Net income
- Diluted EPS
- Operating cash flow
- Capital expenditures
- Free cash flow
- FCF margin

For Q4 flow metrics, derive:

```text
Q4 = Full-year annual fact - Q1 - Q2 - Q3
```

Leave Q4 EPS null unless weighted-share reconciliation is reliable.

Output:

- `quarterlyFinancials.ts`

## Phase 3A: Balance Sheet and Capital Structure

Annual and quarterly balance-sheet tables must also show period-end parent
book equity, total assets, current debt, noncurrent debt, total debt, cash and
equivalents, investments and their combined total. Separate restricted cash,
strategic investments and lease liabilities; do not double-count overlapping
investment or borrowing tags. Calculate net debt using the disclosed liquidity
definition and leave missing components unavailable rather than assuming zero.

## Phase 3B: Share Count and Ownership Dilution (Required)

Apply this requirement to every new company hub and every financial update, in
both English and Chinese. Use the same historical coverage as the annual and
quarterly financial tables: at least 10 annual periods and 20 quarterly periods
where comparable disclosures exist. Display all available periods for newer
issuers, without inventing pre-listing or undisclosed data.

| Metric | Definition |
| --- | --- |
| Shares outstanding / 期末在外股数 | Actual shares outstanding at the fiscal period end, excluding treasury shares. This is the primary ownership-dilution denominator. |
| Public float / 公众流通股数 | Shares available to public investors under the disclosed float definition. Show separately when available; do not substitute shares outstanding or the SEC's dollar-valued public float disclosure. |
| Weighted-average basic shares / 基本加权平均股数 | Average shares used in basic EPS for the reporting period. |
| Weighted-average diluted shares / 稀释加权平均股数 | Average shares used in diluted EPS, including applicable incremental dilutive instruments. Not the period-end ownership denominator. |
| Net share-count change / 净股数变化 | Current split-adjusted period-end shares minus comparable prior-period shares. |
| Share-count growth / 股数增速 | Current shares / prior shares - 1. Report annual YoY, quarterly QoQ and YoY, and 5-/10-year CAGR when available. |
| Ownership dilution / 持股比例稀释 | 1 - prior shares / current shares, assuming unchanged investor share count on a consistent split-adjusted basis. Negative values indicate increased proportional ownership, not a loss. |

Use balance-sheet notes, statements of shareholders' equity, filing cover pages
and issuer capital disclosures. Record the actual measurement date and source
for every observation; a cover-page share count dated after period end must not
be labeled as the period-end balance. Preserve original counts and normalize
splits, reverse splits, stock dividends and ADS ratios for comparisons. Include
all relevant equity classes; distinguish economic share ownership from voting
power. Quarterly weighted-average shares must not be inferred by subtracting
annual or year-to-date averages.

Show issuance, buybacks, stock-based compensation, equity awards, convertibles,
acquisition-related issuance and warrant exercises where reported. Reconcile
observable share movements without assuming that cash spent on buybacks equals
net shares retired. Keep potential dilution separate from realized dilution.
Provide annual and quarterly share-count charts, a cumulative ownership change
chart and the underlying dated financial tables/CSV. Missing float or other
unavailable metrics remain null and visibly labeled as undisclosed.

## Phase 4: Company-Specific Operating Metrics

Add the operating metrics that actually explain the company.

Examples:

- Subscribers, ARPU, regional revenue
- ARR, NRR, RPO
- GMV, take rate, active buyers
- Stores, comps, average ticket
- Loans, deposits, net interest margin
- Segment revenue, units, backlog

Use audited filings first. If disclosure changes, keep null fields rather than guessing.

Output examples:

- `subscriberMetrics.ts`
- `operatingMetrics.ts`
- `segmentEconomics.ts`

## Phase 5: Company-Specific Economics

Create a dedicated economics module for the business model.

Examples:

- Netflix: content assets, amortization, content liabilities, obligations
- SaaS: CAC, payback, gross retention, sales efficiency
- Bank: credit losses, reserves, CET1, charge-offs
- Retail: inventory turns, store productivity, lease obligations
- Industrial: backlog, book-to-bill, capacity, utilization

Use null for fields that are not directly disclosed.

Output examples:

- `contentEconomics.ts`
- `unitEconomics.ts`
- `creditEconomics.ts`

## Phase 6: Forecast and DCF

Build bear, base, and bull cases.

Each case should include:

- Revenue forecast
- Revenue growth
- Free cash flow
- FCF margin
- Discount rate
- Terminal growth
- Present value of FCF
- Present value of terminal value
- Enterprise value
- Equity value
- Value per share

Label forecasts clearly as Hobite assumptions, not company guidance.

Output:

- `forecastModel.ts`

## Phase 6A: Price-Implied Expectations and Returns

Required for new company reports and valuation updates. Use the same dated price,
share basis and operating forecasts as Phase 6 in both languages. Start with
reverse DCF and the expectations gap. Keep reported results, company guidance,
analyst consensus and Hobite assumptions in separate columns.

### Price and growth

Record the closing price `P0`, date, currency, listing, split adjustments, ADR
ratio where relevant, and latest available filing. Run both 5- and 10-year
horizons. Show the following side by side:

| Measure | Calculation or source |
| --- | --- |
| Reverse DCF | Solve for one operating driver, such as revenue CAGR, that makes modeled equity value per share equal to `P0`. Disclose the fixed margin, reinvestment, dilution, discount rate, terminal assumptions and enterprise-to-equity bridge. |
| Implied EPS CAGR | For positive normalized EPS and a stated exit P/E, solve for the EPS path consistent with `P0` at the modeled cost of equity. Label this a conditional estimate, not analyst consensus. |
| Hobite base case | Derive growth from the latest annual and quarterly figures and company-specific operating drivers, independently of the share price. |
| Expectations gap | Hobite growth minus price-implied growth, in percentage points. Match the metric, starting period, accounting basis and horizon. Never subtract EPS growth from revenue growth. |
| Growth required for a 15% annual return | Re-run the EPS calculation at a 15% shareholder return hurdle. Show required terminal EPS and EPS CAGR. This is a benchmark, not a forecast or an automatic DCF discount rate. |

For a horizon of `N` years, annual equity return `r`, exit multiple `M` and
year-end dividends per share `D_t`, use:

```text
Required EPS_N = (P0 * (1 + r)^N - sum(D_t * (1 + r)^(N - t), t=1..N)) / M
Required EPS CAGR = (Required EPS_N / EPS_0)^(1/N) - 1
```

Use diluted per-share forecasts. Do not count buybacks again as cash distributions.
If EPS is nonpositive or the multiple is unsuitable, mark EPS CAGR unavailable
and use a supported alternative, such as FCF per share or a bank equity model.
Report an unsolved reverse valuation as unavailable with the reason.

### Scenarios and risk

For each horizon, show bear, base and bull assumptions, probability, present fair
value, terminal price, dividends and annualized total return. Cite the operating
evidence for each probability. If weights cannot be justified, show unweighted
cases and leave weighted figures unavailable. Do not default to equal weights.

| Measure | Definition |
| --- | --- |
| Probability-weighted fair value | Sum of each scenario's **present** per-share value times its probability. Keep this separate from future prices. |
| Expected 5Y / 10Y CAGR | Annualize probability-weighted terminal wealth: `(sum(p_i * W_i) / P0)^(1/N) - 1`. Define `W_i` as terminal price plus accumulated dividends under a disclosed reinvestment assumption. Do not average scenario CAGRs. |
| Downside risk | Bear-case total return `W_bear / P0 - 1`, with horizon. A scenario loss is not a maximum drawdown. |
| Reward/risk ratio | Bull-case gain divided by absolute bear-case loss over the same horizon. Only report when the cases straddle break-even. |
| Margin of safety | `1 - P0 / fair value` for positive present fair value. Identify the reference case and retain negative results. |
| Interest-rate sensitivity | Reprice at the base discount rate and at +/-50 and +/-100 basis points. Hold operating inputs fixed. Date the benchmark yield; distinguish it from WACC and cost of equity. |

### Updates and invalidation

For capital-intensive or loss-making companies, show terminal share-price CAGR
separately from funding-adjusted shareholder IRR. Model negative equity cash
flows as explicit capital contributions (or use an explicitly modeled dilution
path instead); do not count both costs twice. Include those contributions when
solving required terminal EPS for the target shareholder return. Distinguish
contracted backlog and annualized run-rate revenue from recognized revenue.

- Record the strongest contrary evidence and measurable thesis invalidation conditions: KPI, threshold, observation period, source and affected assumption.
- On each update, separate price changes from forecast revisions. Recalculate returns at the new price using the prior assumptions before updating the model. Record the old and new inputs.
- For material drawdowns, report changes in earnings, cash flow, competitive position and financing costs where supported. Do not infer undervaluation from a price decline.
- For portfolio work only, show position weight and portfolio loss under the bear case when holdings are available. Keep price trends and technical levels separate from intrinsic value.

Use descriptive headings, short tables, dates and units. For data-only requests,
omit opinions, rhetorical questions, trade recommendations and illustrative scenarios.

Method references: [Kobeissi Letter, 13 Dec 2026](https://x.com/KobeissiLetter/status/2132142721993204221)
and [Damodaran, intrinsic valuation](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/littlebook/intrinsicvsrelative.htm).
The 15% hurdle and reporting conventions are Hobite assumptions.

## Phase 7: Historical Valuation

Join historical year-end market data with annual financials.

### Current market capitalization (Required)

Place current equity market capitalization prominently in the report's header
alongside the latest regular-session closing price, ticker, currency and date.
Use the most recent verifiable actual shares outstanding, not public float or
weighted-average diluted shares. Display the share-count measurement date and
source separately from the quote date; identify estimates when these differ.

For a single equity class, market capitalization = closing price multiplied by
actual outstanding shares on the same share basis. For multiple classes, sum
the economic value of each class using its own price or a clearly disclosed
valuation proxy for unlisted classes. Convert ADR/ADS prices and underlying
ordinary shares consistently without counting both listings twice. Do not
combine currencies without a dated FX conversion. Distinguish equity market
cap from enterprise value and fully diluted equity value. Reconcile against
a reputable market-data estimate when available and flag material discrepancies.

Extend the market-cap series to quarterly period ends where dated share counts
and closing prices are available, using the last trading close on or before the
reporting date. Keep missing historical values unavailable.

Common metrics:

- Market cap
- Enterprise value
- P/S
- EV/Sales
- P/E
- FCF yield

Important:

- Use split-adjusted prices.
- Normalize share counts to the same split-adjusted basis.
- Document market data source.

Output:

- `valuationHistory.ts`

## Phase 8: Long-Form Report Content

Write a structured investment report.

Recommended sections:

1. Executive Summary
2. Company History
3. Business Model
4. Financial Quality
5. Operating Metrics
6. Company-Specific Economics
7. Balance Sheet and Capital Allocation
8. Growth Drivers
9. Competition
10. Management
11. Risks
12. Valuation and price-implied expectations
13. Five- and ten-year returns, downside and thesis invalidation
14. Investment Conclusion

Output:

- `reportContent.ts`

## Phase 9: Page Implementation

### Reading order and responsive layout (required)

Keep the header snapshot brief. Present the complete report in this order:

1. Latest quarterly financial report, quarterly financial history and growth charts.
2. Annual financial report, annual history and capital allocation.
3. Management guidance, with source and release date; separate it from forecasts.
4. Quarterly balance sheet, then annual balance sheet.
5. Business, technology, competition, operating indicators and risk analysis.
6. Share ownership, dilution, buybacks and historical market valuation.
7. Future projections, DCF, return scenarios, sensitivities and source audit.

Preserve the full data and analysis in both languages. Avoid horizontal scrolling
on mobile and desktop: prefer one complete table per dataset, compact readable
type, wrapped headings and responsive per-period metric rows on narrow screens.
Provide expandable/collapsible controls for long tables; avoid repeated 1/3,
2/3, 3/3 tables unless a single table cannot reasonably fit. Stack lengthy
charts vertically, especially quarterly revenue, FCF and EPS; use scalable
plots with evenly spaced sparse axis labels (including endpoints), omit excess
ticks rather than overlapping labels, and keep exact values available in tables.
Use vertical columns (histogram-style bar charts) for a single Y-value series
across dates or categories. Keep a visible zero baseline, show negative bars
below zero and do not turn missing values into zero. Use line charts for
multiple series or scenario comparisons where trajectories are the focus. Verify
at 390px and 1440px widths that primary tables and figures fit their containers.
Do not drop columns, periods or technical content to make the layout fit.

The page should render:

- Header and research summary
- Key metric cards
- Current market capitalization, dated share price and actual outstanding share count
- Finished investment report
- Chart dashboard
- Forecast and DCF
- Phase 6A comparison and risk tables, with unavailable values explained
- Historical valuation
- Operating metrics database
- Company-specific economics database
- Annual financial database
- Quarterly financial database
- SEC filing inventory
- Research structure
- Source audit
- Publication QA
- Source system
- Chart inventory

Output:

- `page.tsx`

## Phase 10: Chart Dashboard

Render compact chart panels across major datasets.

Recommended chart groups:

- Annual financials
- Margins and returns
- Cash flow and capital allocation
- Annual and quarterly outstanding shares, share-count changes and cumulative ownership dilution
- Operating metrics
- Company-specific economics
- Valuation and forecast
- Price-implied vs. base-case vs. hurdle growth, 5Y/10Y scenario returns and discount-rate sensitivity

For technical industries, include at least one company-relevant, labeled
architecture or process diagram, distinguishing schematic explanations from
actual product photographs or data. Include operating segment comparisons using
consistent periods and measures, and report coverage rather than inventing data.

Charts should be scan-friendly and backed by typed data modules.

## Phase 11: Source Audit

Create a source audit table.

Fields:

- Area
- Coverage
- Primary source
- Source URL
- Status: `complete`, `partial`, or `needs-review`
- Note

Output:

- `sourceAudit.ts`

## Phase 12: Publication QA

- Routine Hobite research PRs do not require the site owner's manual review. Open
  them as ready for review, merge once the relevant verification and required
  repository checks pass, and verify the production URLs show the new revision.
  Do not bypass branch protection or report a pending or failed deployment as live.
  Report the PR and production status after verification.

- Compare the quarterly field inventory against the annual inventory for tables,
  charts and CSV/JSON in both languages. Block publication if any quarterly metric
  lacks an annual counterpart or an unavailable annual value lacks an explanation.

Create a publication QA table.

Checks:

- TypeScript diagnostics
- Local imports
- Route section coverage
- Source URL shape
- Representative source endpoints
- Market data endpoint
- Reverse valuation reproduces the dated price within the stated tolerance; required EPS reproduces the return hurdle.
- Scenario weights are nonnegative and sum to 100% when used. Present values and terminal wealth are reconciled separately.
- Match firm cash flows to WACC and equity cash flows to cost of equity. Exclude perpetual-growth cases with growth at or above the discount rate.
- Confirm matching units, horizons, source dates and values across tables, charts and language versions.
- Verify share-count dates and classes, split/ADS normalization, annual and quarterly dilution math, and current market-cap reconciliation; public float and weighted-average diluted shares must not be used as substitutes for outstanding shares.
- Company IR endpoint
- Build command status

Statuses:

- `pass`
- `warning`
- `blocked`

Document environment caveats clearly.

Output:

- `publicationQa.ts`

## Regeneration Script

Add or update a company data script:

```text
scripts/update-{company}-sec-data.mjs
```

The script should regenerate:

- Filing inventory
- Annual financials
- Quarterly financials
- Company-specific economics when practical

Add a package script:

```json
{
  "scripts": {
    "research:{ticker}:data": "node scripts/update-{company}-sec-data.mjs"
  }
}
```

## Verification Standard

Before marking implementation complete:

- Run TypeScript diagnostics.
- Confirm local imports resolve.
- Scan embedded URLs for malformed strings.
- Check representative source endpoints.
- Confirm all major sections render from typed data.
- Update the plan/status Markdown.
- Document blocked commands rather than hiding them.

## Final Completion Criteria

Implementation is complete when:

- Route exists and renders the full research hub.
- Core data modules exist and are typed.
- Major historical financials are SEC-backed.
- Company-specific economics are included.
- Forecast and valuation are included.
- Phase 6A is complete for both horizons, with data gaps and unsupported calculations explicitly marked.
- Historical valuation is included.
- Annual and quarterly share-count/dilution tables and charts, plus current market capitalization with source dates, are included; undisclosed values are explicitly marked.
- Chart dashboard is included.
- Source audit is included.
- Publication QA is included.
- TypeScript diagnostics pass.
- Remaining caveats are explicitly documented.

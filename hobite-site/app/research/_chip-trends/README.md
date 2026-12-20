# Semiconductor history and forecast

Refresh the fixed-date issuer supplements with Python (openpyxl and lxml)
and Node 24, then regenerate the merged history:

    python scripts/update-issuer-quarter-history.py
    node scripts/update-eight-chip-history.mjs --write
    node scripts/test-eight-chip-history.mjs

Annual periods are drawn from SEC Company Facts and original annual filing
tables, with a FY2026 issuer-release fallback for Applied Materials and
the existing audited 20-F dataset for TSM. Historical free cash flow is a
cash-investment proxy, not FCFF or the company's adjusted cash flow; tag
selection and explicit source links are retained per row. Expenses are not
mixed between consolidated and selectively disclosed segment figures.

EPS is diluted and adjusted for the specified NVIDIA, Broadcom and Lam
splits. TSM uses TWD per ordinary share throughout the financial dashboard;
the existing stock valuation converts to USD per ADS. Arm's available
consistent U.S. GAAP annual series starts in FY2022, and issuer workbooks
support 19 consecutive quarters. No pre-listing gaps are extrapolated.

Quarterly U.S. filing facts use direct three-month values where tagged.
Otherwise annual/quarterly cumulative flow totals are differenced only
when a same-tag, same-fiscal-start comparator exists. TSM and ASML use
their filed financial statements or issuer workbooks. Supplemental EPS
comes from reported quarterly disclosures; EPS is never differenced.
Historical FCF is a proxy and unavailable where either cash input is absent.

The forecast holds each existing scenario's annual sales growth, net
margin and share trajectory, using its published AR/QR anchor. Projected
cash conversion starts at the latest annual FCF margin and converges by
year five to the three-year aggregate margin, plus explicit scenario
spreads. Growth, share paths, forward
profit margins, and cash conversion are analyst assumptions, not issuer
guidance. This dashboard does not revise the existing exit-multiple model.

Balance sheet and DCF update (2026-12-18):

    python scripts/update-chip-balance-issuer.py
    node scripts/update-chip-balance.mjs
    node scripts/test-chip-balance.mjs

Balances are in native currency billions; SEC and issuer evidence is stored
per field. Current cash and investments are the conservative liquidity basis;
long-term investments remain separate (some include strategic equity). Missing
debt or investments are not treated as zero. DCF uses cash capex and subtracts
annual stock compensation when available across the normalization window; the
equity cash proxy is discounted at the modeled cost of equity with fixed shares.
The exit-multiple calculation uses the original scenario share paths instead.
The CSV/JSON downloads include both financial histories and balance data.

## Complete research edition

The primary eight reports now use `deepProfiles.ts` for company-specific
technology, operating conditions and phased growth/margin assumptions;
`deepModel.ts` uses reported TTM financials where complete, actual outstanding
shares for market capitalization/DCF, and modeled diluted shares for EPS.
The previous constant-growth exit model is explicitly archived. Annual and
quarterly ownership history uses original filing-date split normalization,
quarterly issuer workbooks, and verified equity-statement counts. Public float
is not inferred from SEC dollar float or weighted shares. ASML interim actual
share and debt counts are from separately identified statutory IFRS statements.

Regeneration order (the Q4 recovery step uses the prior generated detail for
the revenue/net income/share-count reconciliation):

    python scripts/update-chip-detail-issuer.py
    node scripts/update-chip-detail.mjs
    python scripts/update-chip-q4.py
    node scripts/update-eight-chip-history.mjs --write
    node scripts/update-chip-detail.mjs
    node scripts/update-chip-balance.mjs
    node scripts/test-eight-chip-history.mjs
    node scripts/test-chip-balance.mjs
    npm run build
    node scripts/test-eight-chip-charts.mjs

`detail.json` retains filings, price dates, reported shares, split factors and
field-level evidence. The data endpoint exports full historical and modeled
series plus reverse valuation; no probability-weighted estimates are fabricated.

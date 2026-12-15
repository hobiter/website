import Link from "next/link";
import type { Metadata } from "next";
import { base, cashFlow, close, guide, hurdle, netCash, normalizedEPS, operatingIncome,
  requiredGrowth, results, shares, startRevenue, value } from "./model";
import styles from "./report.module.css";

export const metadata: Metadata = {
  title: "NVIDIA (NVDA) at $123.62 — How Much Growth Is Priced In?",
  description: "A December 2026 cash-flow valuation of NVIDIA with FY2028–32 forecasts, customer financing, supplier commitments and three investment scenarios.",
};

const sources = [
  ["NVIDIA FY2026 Form 10-K", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm", "Business, cash flows and market platform disclosures"],
  ["Q3 FY2027 Form 10-Q · filed December 9", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm", "Financial statements, Notes 8–13, MD&A and Item 4"],
  ["Q3 results and Q4 outlook · November 17", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm", "GAAP results, calendar, guidance and tax assumptions"],
  ["NVIDIA CFO commentary", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27cfocommentary.htm", "Rubin, gross margin, collections and free cash flow definition"],
  ["Microsoft FY2027 Q1 call", "https://www.microsoft.com/en-us/Investor/events/fy-2027/earnings-fy-2027-q1", "Capital spending and lease timing"],
  ["AMD Q3 2026 results", "https://newsroom.amd.com/news/amd-reports-third-quarter-2026-earnings/", "Data Center segment and MI450"],
  ["AWS custom silicon", "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip", "Trainium3SR announcement"],
  ["NVDA price history", "https://stockanalysis.com/stocks/nvda/history/", "December 14, 2026 regular-session close"],
  ["US ten-year yield history", "https://portfolio-terminal.com/markets/10-year-treasury-yield/december-2026", "December 14 yield, rounded"],
];

const num = (x: number) => x.toFixed(1);
const pct = (x: number) => num(100 * x) + "%";
const usd = (x: number) => "$" + x.toFixed(2);
const delta = (x: number) => (x > 0 ? "+" : "") + pct(x);
const implied = value(base, hurdle);
const slowerCash = value({ ...base, conversion: base.conversion.map(c => c - 0.05) });
const lowerMargin = value({ ...base, gross: base.gross.map(m => m - 0.05) });
const higherRate = { ...base, discount: 0.12 };
const baseStart = base.years[0];

function Cite({ id }: { id: number }) {
  return <sup><a href={"#source-" + id} aria-label={"Source " + id}>[{id}]</a></sup>;
}

function Table({ label, cols, rows }: { label: string; cols: string[]; rows: string[][] }) {
  return (
    <div className={styles.scroll} tabIndex={0} role="region" aria-label={label}>
      <table>
        <caption>{label}</caption>
        <thead><tr>{cols.map(c => <th scope="col" key={c}>{c}</th>)}</tr></thead>
        <tbody>{rows.map(([first, ...rest]) => (
          <tr key={first}><th scope="row">{first}</th>
            {rest.map((cell, i) => <td key={cols[i + 1]}>{cell}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function Paths() {
  const max = Math.ceil(Math.max(...results.flatMap(r => r.years.map(y => y.revenue))) / 200) * 200;
  return (
    <figure className={styles.chart}>
      <figcaption>Revenue paths · $ billions</figcaption>
      {["FY27E", "FY28E", "FY29E", "FY30E", "FY31E", "FY32E"].map((year, i) => (
        <div key={year} className={styles.group}>
          <strong>{year}</strong>
          <div>{results.map(r => {
            const sales = i ? r.years[i - 1].revenue : startRevenue;
            return <div key={r.name} className={styles.line}>
              <span>{r.name}</span><div><i style={{ width: (sales / max * 100) + "%" }} /></div>
              <b>{num(sales)}</b>
            </div>;
          })}</div>
        </div>
      ))}
      <small>All cases start at the same FY27 estimate. A common zero baseline keeps the scale comparable.</small>
    </figure>
  );
}

export default function Page() {
  return (
    <main className={styles.paper} lang="en">
      <article>
        <header>
          <Link href="/research">Research library</Link> &nbsp; / &nbsp; Semiconductors
          <div className={styles.kicker}>NASDAQ · NVDA &nbsp; / &nbsp; <time dateTime="2026-12-14">14 December 2026</time></div>
          <h1>NVIDIA at {usd(close)}<br />How much growth is priced in?</h1>
          <p>At the December 14 close, NVIDIA needs to grow revenue about <strong>{pct(hurdle)} a year</strong> for
            five years to justify its price under our margin and cash assumptions. That would take annual sales
            from an estimated ${num(startRevenue)} billion to ${num(implied.last.revenue)} billion.<Cite id={8} /></p>
          <dl className={styles.metrics}>
            {results.map(r => <div key={r.name}><dt>{r.name} value</dt>
              <dd>{usd(r.price)}</dd><dt>{delta(r.gap)} vs. close</dt></div>)}
          </dl>
          <small>Hobite discounted cash flow estimates in US dollars per share as of December 14. Each gap equals estimated value divided by the closing price, less one. These gaps exclude dividends and have no fixed realization date.</small>
        </header>

        <nav aria-label="Article sections">
          <a href="#earnings">Earnings</a><a href="#advantage">Opportunity</a>
          <a href="#cash">Cash &amp; risk</a><a href="#model">Forecasts</a>
          <a href="#valuation">Valuation</a><a href="#watch">Watchlist</a><a href="#sources">Sources</a>
        </nav>
        <p><strong>Our view is selective.</strong> The base case leaves {pct(base.gap)} upside, a thin cushion
          for a business starting to underwrite its customers’ infrastructure. A sustained five-point reduction
          in the share of after-tax operating profit converted to cash takes the estimate to {usd(slowerCash.price)}.
          We would want either stronger evidence of collections or a wider discount. A 20% cushion to our base
          estimate would put the stock near {usd(base.price * 0.8)}. Shares could still fall well below that level.</p>

        <section id="earnings">
          <h2>What a 14-week quarter hides</h2>
          <p>Third-quarter sales more than doubled year over year. The next step looks easy on a quarterly chart.
            NVIDIA guided to $130 billion for Q4, up {pct(guide / 115.844 - 1)} from Q3. But Q4 has 14 weeks against
            13 in Q3. Weekly sales would rise from {usd(115.844 / 13)} billion to {usd(guide / 14)} billion,
            just {pct((guide / 14) / (115.844 / 13) - 1)}. At that pace a 52-week year produces ${num(guide * 52 / 14)} billion.
            Our first forecast year needs only {pct(baseStart.revenue / (guide * 52 / 14) - 1)} more than that pace.
            Launch timing makes this a useful check, though shipments are uneven.<Cite id={2} /><Cite id={3} /></p>
          <Table label="Reported financials · $ billions, except margins" cols={["Period", "Revenue", "Data Center", "Operating profit", "Operating cash", "Free cash", "FCF margin"]}
            rows={[
              ["FY25", "130.50", "115.19", "81.45", "64.09", "60.72", "46.5%"],
              ["FY26", "215.94", "193.74", "130.39", "102.72", "96.58", "44.7%"],
              ["9M FY27", "293.68", "271.88", "194.79", "122.68", cashFlow.toFixed(2), pct(cashFlow / 293.681)],
              ["Q3 FY27", "115.84", "107.61", "77.52", "48.25", "43.78", "37.8%"],
            ]} />
          <small>Fiscal years end in January. Q3 ended October 25, 2026 and is included in the nine months.
            Free cash flow follows NVIDIA’s definition, deducting purchases and principal payments for equipment
            and intangibles from operating cash. Figures rounded independently.<Cite id={1} /><Cite id={2} /><Cite id={3} /><Cite id={4} /></small>

          <h3>The earnings number we would capitalize</h3>
          <p>November guidance calls for $130 billion ±3%, 71–72% GAAP gross margin and about $11 billion of
            GAAP operating expenses. It assumes zero China Data Center compute revenue. Adding that revenue range
            to $293.681 billion already booked puts FY27 at $419.8–427.6 billion. At the midpoint, $194.791 billion
            of nine-month operating income plus $130 billion × 71.5% less $11 billion yields
            <strong> ${num(operatingIncome)} billion of operating income</strong>.<Cite id={2} /><Cite id={3} /></p>
          <p>Nine-month earnings included $25.47 billion in net equity gains before tax. Giving those gains
            a recurring multiple would tie the valuation of the chip business to the prices of its investments.
            We use operating income after a 17% tax charge, the midpoint of management’s annual range, and hold
            diluted shares at Q3’s 24.186 billion. That gives {usd(normalizedEPS)} of FY27 normalized earnings per share,
            or {num(close / normalizedEPS)}× at the close. This proxy keeps stock compensation in expenses and
            excludes all nonoperating income and expense. Reported Q3 diluted EPS was $2.70.<Cite id={2} /></p>
        </section>

        <section id="advantage">
          <h2>Where the next dollar of growth comes from</h2>
          <p>The fastest-growing buyers sit outside the hyperscale category. AI Clouds, Industrial &amp; Enterprise
            (ACIE) added $31.40 billion year over year in Q3. That is {pct((47.474 - 16.075) / (115.844 - 57.006))}
            of the entire company’s increase. It gives NVIDIA a second source of demand and raises a harder
            question about how those customers pay for capacity.</p>
          <Table label="Q3 sales by market platform · $ billions" cols={["Platform", "FY26 recast", "FY27", "Growth", "FY27 mix"]}
            rows={[["Hyperscale", 35.140, 60.136], ["ACIE", 16.075, 47.474], ["Edge", 5.791, 8.234]]
              .map(([label, before, now]) => [String(label), Number(before).toFixed(3), Number(now).toFixed(3),
                pct(Number(now) / Number(before) - 1), pct(Number(now) / 115.844)])} />
          <small>Note 13 recasts prior periods, including a customer reassigned to Hyperscale.
            The first two rows together form Data Center. ACIE includes industrial and enterprise buyers, so its
            full revenue cannot be attributed to leveraged cloud operators.<Cite id={2} /></small>

          <h3>Software makes switching expensive. Networking expands the sale.</h3>
          <p>A lab that changes accelerator vendors must port kernels, reproduce model quality, tune communication
            across machines and train operators to debug a different fleet. CUDA libraries and established
            deployment routines lower that work for the next NVIDIA cluster. The advantage matters most when a
            delay costs a model launch. For a stable, high-volume inference workload, a buyer has many more
            requests over which to spread the cost of switching.</p>
          <p>Networking illustrates how NVIDIA can earn more from each cluster. Data Center networking sales
            rose from $12.99 billion in FY25 to $31.38 billion in FY26, taking their share of that business from
            11.3% to 16.2%. A faster GPU has limited value if it waits for peers. Selling the interconnect
            alongside compute gives NVIDIA another way to capture the benefit of faster training. The newer
            buyer categories cannot tell us whether that networking share has kept rising.<Cite id={1} /><Cite id={2} /></p>

          <h3>Customers have choices</h3>
          <p>Microsoft spent $45.2 billion in its September quarter including finance leases. About three quarters
            went to shorter-lived assets, including CPUs, GPUs and more expensive memory and storage. Microsoft
            also reported delayed capacity deliveries. Even rising capital budgets can buy fewer accelerators
            than investors expect when memory prices jump or power arrives late.<Cite id={5} /></p>
          <p>AMD’s Q3 Data Center revenue rose 97% to $8.5 billion, including both EPYC CPUs and Instinct GPUs.
            Amazon’s Trainium3SR pairs its own accelerator with an SRAM chip for inference. Neither
            disclosure establishes a like-for-like GPU market share. The risk is that a cloud provider reserves
            NVIDIA for new models, moves repetitive serving jobs in-house and negotiates harder on the next rack.
            We would compare paid cost per useful token at equal latency, reliability and model quality, including
            utilization and engineering time. Vendor peak throughput alone leaves those costs out.<Cite id={6} /><Cite id={7} /></p>
        </section>

        <section id="cash">
          <h2>Follow the cash through the supply chain</h2>
          <p>In nine months NVIDIA earned $183.30 billion but generated $113.67 billion of free cash flow.
            Receivables and inventory together absorbed $60.99 billion. The company also reversed noncash
            equity gains in the cash flow statement. Suppliers and other operating liabilities financed part of
            the expansion. The bridge explains why a low earnings multiple can coexist with a demanding cash valuation.<Cite id={2} /></p>
          <Table label="Nine months through October 25 · $ billions" cols={["Cash bridge", "Amount"]}
            rows={[
              ["Net income", "183.297"], ["Remove equity gains", "−25.474"],
              ["Stock compensation and D&A", "+9.420"], ["Other noncash adjustments, net", "+2.189"],
              ["Accounts receivable", "−42.642"], ["Inventory", "−18.352"],
              ["Other working capital and liabilities", "+14.237"], ["Cash from operations", "122.675"],
              ["Equipment and intangibles, including principal", "−9.003"], ["Free cash flow", "113.672"],
            ]} />
          <p>Days sales outstanding rose from 60 to 64. Management cited the timing of Rubin shipments and
            longer terms for some investment-grade customers. Two direct buyers owed 35% of the $81.03 billion
            receivable balance. Three direct customers represented 36% of quarterly sales, although resellers
            can represent multiple end customers. At the Q4 midpoint, ten extra collection days would tie up
            roughly {usd(guide * 10 / 98)} billion at a uniform daily sales pace. A delay can reverse. A credit
            loss permanently impairs cash flow.<Cite id={2} /><Cite id={4} /></p>
          <p>Capital allocation absorbs cash too. NVIDIA spent $58.10 billion buying equity securities and
            received $9.49 billion from sales. Subtracting the net purchases from reported free cash leaves
            about $65.1 billion, below $61.17 billion of cash buybacks plus $12.32 billion of dividends.
            Those investments have value, but the comparison shows why investors cannot assume that every
            dollar of free cash is available for distributions. We assume no automatic share-count reduction.<Cite id={2} /></p>

          <h3>Three different obligations</h3>
          <p><strong>Supply.</strong> At October 25, NVIDIA had $390 billion of supply and capacity commitments,
            including $203 billion in FY28. The company needs to secure memory and manufacturing slots before
            customer schedules are certain. Some arrangements can be modified at a cost. At our FY28 gross margin,
            projected cost of revenue is only ${num(baseStart.revenue * (1 - baseStart.gross))} billion.
            That disparity deserves scrutiny. Deliveries can go into inventory before units sell, so subtracting
            commitments directly from the income statement would mix timing and double-count costs. The $390 billion
            is part of a wider $518 billion schedule that also covers cloud services, leases, investments and capital
            spending.<Cite id={2} /><Cite id={4} /></p>
          <p><strong>Cloud purchases.</strong> A separate $32 billion maximum for specialist AI cloud contracts
            depends on financing, deployment and acceptance. Most had yet to take effect. Third-party usage
            can reduce NVIDIA’s obligation. A partner that fails to attract tenants may leave NVIDIA buying
            capacity at the same time that partner cuts orders.<Cite id={2} /></p>
          <p><strong>Credit support.</strong> Note 10 lists $118 billion in maximum gross guarantees. Of this,
            $105 billion relates to SB Energy facilities for an OpenAI affiliate. NVIDIA gains preferred access
            to future sales through exclusive hosting, subject to exceptions. The guarantees generally start as
            sites become ready and leases commence, with the first phase originally scheduled for FY29. Specific
            tenant defaults can trigger payments. The filing reported no payments to date and an insignificant
            credit-derivative liability. The maximum is a contractual ceiling. A hypothetical net loss of 10%
            of that ceiling would cost {usd(11.8 / shares)} per share before discounting or tax. A deeper worry
            is the simultaneous hit to new sales, collections and confidence in future margins.<Cite id={2} /></p>

          <h3>The December filing changes the governance question</h3>
          <p>NVIDIA filed its delayed 10-Q on December 9. Management found disclosure controls ineffective and
            identified material weaknesses involving senior leadership, relationship disclosures and escalation
            of hotline reports. It withdrew reliance on earlier control conclusions, including the internal-control
            portion of PwC’s FY26 report. It also said these weaknesses had caused no misstatement of previously
            issued financial statements or the Q3 accounts.<Cite id={2} /></p>
          <p>The board investigation concerning Jensen Huang and a former Megaspeed executive remained open
            at filing. NVIDIA also disclosed government inquiries and a review of Taiwan deliveries to one customer.
            It said potential export penalties could be material and could not be estimated. We therefore leave fines out of the model. Tighter end-user checks could slow deliveries in other markets even with China Data Center compute
            already at zero in Q4 guidance. Our confidence would improve with documented testing of remediated
            controls and clarity on the scope of the investigations.<Cite id={2} /></p>
        </section>

        <section id="model">
          <h2>Five years of operating assumptions</h2>
          <p>Hobite estimates start with a Q4 split of $67 billion hyperscale, $54 billion ACIE and $9 billion
            edge, close to Q3’s mix. Adding the reported nine months gives FY27 starting sales of $218.9 billion,
            $174.0 billion and $30.8 billion respectively. The platform split is our estimate. Each line
            grows independently from FY28 onward.</p>
          <p><strong>Bear.</strong> Financing bottlenecks stall orders. In FY29 ACIE contracts 22% and hyperscale
            falls 14%. Older inventory clears at a discount and research costs spread over fewer units. Operating
            margin bottoms at 45%. This case allows for recovery, so a prolonged market closure could be worse.</p>
          <p><strong>Base.</strong> More inference workloads and greater networking content sustain installations.
            ACIE grows 27% in FY28 and hyperscale grows 20%. Pricing pressure and memory costs take gross margin
            from 70% to 66% by FY32. Operating expenses rise from 9.5% to 11% of sales as engineering continues.
            Slower sales growth frees up cash that previously funded inventory and receivables.</p>
          <p><strong>Bull.</strong> Power connections arrive on time, new systems reach high utilization quickly and CUDA keeps
            valuable workloads on NVIDIA hardware. ACIE expands 40% in FY28 and hyperscale grows 32%. Sales
            exceed $1 trillion in FY32 while gross margin stays at 70%. Both volume and pricing must hold.</p>
          <Paths />
          <p>Open each case for the full forecast. In the tables, EPS uses after-tax operating profit and
            cash conversion measures the share of that profit left after reinvestment. FCFF is free cash
            flow available to all capital providers.</p>
          {results.map(r => (
            <details key={r.name} open={r.name === "Base"}>
              <summary>{r.name} · {pct(r.cagr)} annual sales growth · {usd(r.price)} per share</summary>
              <Table label="Operating forecast · $ billions except EPS" cols={["FY", "Sales", "Growth", "Gross margin", "Op. margin", "EPS", "Conversion", "FCFF", "FCFF margin"]}
                rows={r.years.map(y => [String(y.year), num(y.revenue), delta(y.growth), pct(y.gross),
                  pct(y.margin), usd(y.eps), pct(y.conversion), num(y.fcf), pct(y.fcf / y.revenue)])} />
              <Table label="Market platform sales and discounted cash flow · $ billions" cols={["FY", "Hyperscale", "ACIE", "Edge", "After-tax profit", "PV of FCFF"]}
                rows={r.years.map(y => [String(y.year), ...y.mix.map(num), num(y.profit), num(y.pv)])} />
            </details>
          ))}
          <p><a href="/research/nvda-cash-flow-outlook-2026/data" download>Download all 15 forecast rows and DCF inputs (CSV)</a></p>
          <small>USD billions except per-share amounts. Rates in the CSV are decimals. Valuation totals repeat
            on each year of a case and should be read once per case.</small>
        </section>

        <section id="valuation">
          <h2>How much can go wrong at {usd(close)}?</h2>
          <p>The base case produces ${num(base.last.fcf)} billion in FY32 cash flow. Discounted to today,
            cash generated after FY32 supplies {pct(base.terminal / base.ev)} of enterprise value. That makes
            a seemingly small change to the cost of capital more important than a modest earnings beat.</p>
          <Table label="From operating cash to equity · $ billions except per share"
            cols={["Case", "Discount", "Terminal growth", "PV FY28–32", "PV thereafter", "Enterprise", "Equity", "Per share"]}
            rows={results.map(r => [r.name, pct(r.discount), pct(r.perpetual), num(r.explicit),
              num(r.terminal), num(r.ev), num(r.equity), usd(r.price)])} />
          <p>We use 11% as a nominal required return in the base case, roughly six points above the
            4.86% ten-year Treasury yield. The premium reflects concentrated demand, cyclicality and unresolved
            controls. We vary it from 10% to 13% to capture differences in financing risk. We chose these rates for the scenarios. Holding the discount rate at 11% and perpetual growth at 3% across
            all three operating paths yields {results.map(r => usd(value({ ...r, discount: 0.11, perpetual: 0.03 }).price)).join(" / ")}
            {" "}in bear, base and bull order. This isolates operating risk.<Cite id={9} /></p>
          <Table label="Base operations · present value per share by discount rate and perpetual growth"
            cols={["Discount", "2% growth", "3% growth", "4% growth", "Implied sales CAGR at 3%"]}
            rows={[0.09, 0.10, 0.11, 0.12, 0.13].map(discount => [
              pct(discount), ...[0.02, 0.03, 0.04].map(perpetual => usd(value({ ...base, discount, perpetual }).price)),
              pct(requiredGrowth({ ...base, discount })),
            ])} />
          <p><strong>Reading the price in reverse.</strong> We replace all three annual sales paths with one
            constant growth rate and solve for the rate that makes the present value equal {usd(close)}. Base
            margins, cash conversion and perpetual growth stay fixed. The answer rises from {pct(hurdle)} at
            an 11% discount rate to {pct(requiredGrowth(higherRate))} at 12%. Our base sales CAGR is {pct(base.cagr)}.
            Its faster early growth brings cash forward, so equal five-year growth rates can still give
            different present values.</p>
          <p><strong>The margin test.</strong> A five-point gross margin hit in all forecast years and into
            perpetuity, with spending ratios unchanged, cuts value to {usd(lowerMargin.price)}. Keeping operations
            intact and raising the discount rate to 12% alone gives {usd(value(higherRate).price)}.
            Either change erases the apparent bargain.</p>
          <details>
            <summary>Cash flow definitions and valuation arithmetic</summary>
            <p>We multiply sales by gross margin less operating expense ratio, then by 83% to allow for tax.
              The resulting operating profit after tax still expenses stock compensation. We apply a conversion
              ratio covering working capital and capital spending net of depreciation. A rough nine-month
              reference is {pct((cashFlow - 6.042) / (194.791 * 0.83))} after subtracting the $6.04 billion
              stock-compensation add-back from reported free cash and dividing by tax-adjusted operating profit.
              This historical proxy includes interest and actual tax timing. Base conversion improves from 76%
              to 86% as growth slows. The model does not add back stock compensation or assume buyback gains.</p>
            <p>Year-end cash flows are discounted for one through five years plus 48/365 of a year from
              December 14 to January 31. We give no separate credit for remaining FY27 cash generation.
              Terminal value equals FY32 FCFF × (1 + perpetual growth) ÷ (discount rate − perpetual growth).
              We hold final margins and conversion fixed. A high reinvestment requirement beyond FY32 would
              reduce that value.</p>
            <p>To enterprise value we add ${netCash.toFixed(3)} billion of October net cash, using $29.089 billion
              cash plus $24.423 billion marketable debt securities minus $32.371 billion debt. We divide by
              { " " }{shares} billion diluted shares, a conservative proxy against 24.0 billion common shares
              outstanding on December 7. Each $10 billion net asset adjustment changes value by {usd(10 / shares)}
              per share. We exclude strategic equity holdings, future investment checks and explicit contingent
              losses. The $44.22 billion current equity portfolio and $65.53 billion non-marketable securities
              line offer potential upside, but marks may fall alongside customer demand. NVIDIA also reported
              $11 billion of investments purchased or committed after quarter-end through December 7.<Cite id={2} /></p>
          </details>
        </section>

        <section id="watch">
          <h2>What would change the call</h2>
          <p>These are our monitoring thresholds. We would update the cash and margin assumptions before
            changing the discount rate.</p>
          <ul>
            <li><strong>Next earnings release.</strong> Look for Q4 sales of at least $126.1 billion and GAAP
              gross margin of at least 71%. A miss on both would weaken the case that Rubin can scale while
              preserving price. Check weekly sales again when the calendar returns to 13 weeks.</li>
            <li><strong>Next two quarters.</strong> A return toward 60 collection days with inventory growing
              slower than sales would support higher conversion. Two quarters over 70 days alongside rising
              customer support would push us toward the bear cash assumptions.</li>
            <li><strong>FY28 procurement.</strong> Compare the $203 billion schedule with actual deliveries,
              supplier prepayments and inventory provisions. Falling ACIE sales plus new write-downs would
              suggest that customers pulled orders forward.</li>
            <li><strong>Next annual filing.</strong> Check the auditor’s control opinion, tested remediation,
              changes in credit guarantees and the status of the export review. A confirmed wider control
              failure would warrant rebuilding the model from the affected periods.</li>
          </ul>
          <p>At {usd(close)}, much of the case rests on NVIDIA converting the next wave of installations
            into cash. The most persuasive bullish evidence would be rising ACIE revenue accompanied by
            shorter payment terms and less credit support per dollar of sales. Without that combination,
            the price leaves little room for disappointment.</p>
        </section>

        <section id="sources" className={styles.sources}>
          <h2>Sources and scope</h2>
          <p>Information cutoff December 14, 2026. Figures reflect public filings and company disclosures.
            Forecasts, risk thresholds and fair values are independent Hobite estimates. The scenarios do
            not assign probabilities. This research is general information and does not consider individual
            circumstances.</p>
          <ol>{sources.map(([title, href, note], i) =>
            <li key={href} id={"source-" + (i + 1)}><a href={href}>{title}</a> · {note}</li>)}</ol>
          <p>For longer historical series, see the <Link href="/research/nvidia-complete-fundamental-analysis">NVIDIA research hub</Link>.
            Its forecasts use an earlier information cutoff.</p>
        </section>
      </article>
    </main>
  );
}

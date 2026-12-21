import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { setTimeout } from "node:timers/promises";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.CHIP_PLAYWRIGHT || "playwright");
const port = process.env.CHIP_TEST_PORT || "3875";
const url = "http://127.0.0.1:" + port;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next","start","-p",port], {stdio:"ignore",windowsHide:true});
let browser;
try {
  for(let attempt=0;attempt<40;attempt++){
    try { if ((await fetch(url+"/research")).ok) break; } catch {}
    if(attempt===39) throw new Error("Next preview did not start");
    await setTimeout(250);
  }
  browser = await chromium.launch({executablePath:process.env.CHIP_CHROME,headless:true});
  for(const width of [390,768,1440]){
    const page=await browser.newPage({viewport:{width,height:900}});
    for(const slug of ["nvidia","tsmc","amd","broadcom","asml","applied-materials","lam-research","arm"])for(const lang of ["","/zh"]){
      await page.goto(url+"/research/"+slug+"-complete-fundamental-analysis"+lang);
      const charts=page.locator("[data-financial-trends]");
      assert.equal(await charts.locator("svg:visible").count(),3);
      await charts.locator("summary").first().click();
      assert.equal(await charts.locator("details[open]").count(),1);
      const quarterly = charts.locator("section[aria-labelledby='quarterly-history']");
      await quarterly.locator("summary").click();
      assert.ok(await quarterly.locator("tbody tr").count() >= (slug==="arm" ? 19 : 20));
      assert.ok(await quarterly.locator("tbody a").first().isVisible());
      const balance=page.locator('#balance-valuation');
      assert.equal(await balance.locator('svg:visible').count(),1);
      assert.ok(await balance.locator('table').count()>=2);
      for(const anchor of ['current-valuation','technology','share-history','income-history','historical-valuation','deep-valuation','deep-audit','filing-inventory'])assert.ok(await page.locator(`#${anchor}`).isVisible(),`${slug} ${anchor}`);
      assert.ok(await page.locator('#share-history table').count()>=2);
      assert.equal(await page.locator('#share-history svg').count(),4);
      assert.ok(await page.locator('#deep-valuation table').count()>=6);
      assert.ok(await page.locator('#deep-valuation tbody tr').count()>=48);
      assert.equal(await page.locator('#share-history table').count(),2);
      assert.equal(await balance.locator('table').count(),2);
      const collapsed=page.locator('.chip-research-layout .research-table-details:not([open])');
      assert.ok(await collapsed.count()>0);
      await page.locator('.chip-research-layout .research-table-details').evaluateAll(nodes=>nodes.forEach(n=>n.open=true));
      const overlappingTicks=await page.locator('.chip-research-layout svg').evaluateAll(svgs=>svgs.flatMap(svg=>{const labels=[...svg.querySelectorAll('[data-axis-label]')].map(el=>el.getBoundingClientRect()).sort((a,b)=>a.left-b.left);return labels.some((r,i)=>i>0&&r.left<labels[i-1].right-1)?[svg.getAttribute('aria-label')]:[];}));
      assert.deepEqual(overlappingTicks,[],`${slug} horizontal axis labels overlap`);
      const quarterlyBars=page.locator('#quarterly-growth svg[data-chart-type="bar"]');
      assert.equal(await quarterlyBars.count(),3,`${slug} single-series quarterly bar charts`);
      for(const chart of await quarterlyBars.all()){
        assert.ok(await chart.locator('rect[data-bar-value]').count()>0);
        assert.equal(await chart.locator('circle').count(),0);
      }
      assert.equal(await page.locator('#historical-valuation svg[data-chart-type="bar"]').count(),1);
      assert.equal(await page.locator('#share-history svg[data-chart-type="bar"]').count(),2);
      assert.equal(await page.locator('#share-history svg[data-chart-type="line"]').count(),2);
      assert.ok(await page.locator('#deep-valuation svg[data-chart-type="line"]').count()>=4);
      const order=await page.evaluate(()=>['quarterly-financials','income-history','management-guidance','balance-valuation','technology','share-history','deep-valuation'].map(id=>document.getElementById(id).getBoundingClientRect().top));
      assert.ok(order.every((v,i)=>i===0||v>order[i-1]),`${slug} report order`);
      const internalOverflow=await page.locator('.chip-research-layout').evaluate(el=>[...el.querySelectorAll('table,figure, [role=region]')].filter(n=>n.getClientRects().length&&n.scrollWidth>n.clientWidth+2).map(n=>[n.tagName,n.getAttribute('aria-label'),n.scrollWidth-n.clientWidth]));
      assert.deepEqual(internalOverflow,[],`${slug} horizontal overflow`);
      const download=await balance.getByText('CSV',{exact:true}).getAttribute('href');
      const response=await page.request.get(url+download);
      assert.ok(response.ok());
      assert.match(await response.text(),/^currency,end,fy,q,assets,equity,/);
      assert.match(await response.text(),/outstanding \(billions\)/);
      const json=await page.request.get(url+download.split('?')[0]);
      assert.ok(json.ok());const data=await json.json();
      assert.ok(data.detail.currentMarketCap>0);assert.equal(data.forecast.cases.length,6);
      assert.equal(data.forecast.cases.find(c=>c.n===10&&c.i===1).rows.length,10);
      assert.ok(data.detail.filings.length>=3);
      assert.ok(Math.abs(data.detail.currentMarketCap-data.detail.price.close*data.detail.currentShares.value/data.detail.shareRatio)<1e-8);
      for(const c of data.forecast.cases){
        assert.ok(Number.isFinite(c.fair)&&Number.isFinite(c.irr),`${slug} ${c.n} case ${c.i}`);
        assert.ok(Math.abs(c.pv+c.terminalPV-c.fair)<1e-8);
        assert.ok(c.rows.every(r=>Math.abs(r.net-r.sales*r.netMargin)<1e-8&&Math.abs(r.cash-r.sales*r.cashMargin)<1e-8));
        const implied=c.rows.at(-1).eps*c.multiple;
        assert.ok(Math.abs(implied-c.exit)<1e-8);
        if(c.i===1){const e=data.forecast.expectations.find(x=>x.n===c.n);const target=e.eps*c.multiple+c.rows.reduce((s,r)=>s+(r.dividend-r.contribution)*1.15**(c.n-r.y),0);assert.ok(Math.abs(target-data.detail.price.close*1.15**c.n)<1e-6);}
      }
      assert.ok(data.quarterly.every(r=>r.eps),`${slug} quarterly EPS completeness`);
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      if(overflow>1) console.log(await page.evaluate(()=>[...document.querySelectorAll("main, section, figure, table")].filter(el=>el.getBoundingClientRect().right>innerWidth+1).map(el=>[el.tagName,el.className,el.getBoundingClientRect().right]).slice(0,12)));
      assert.ok(overflow<=1,`${width} ${slug}: page overflow by ${overflow}px`);
      if(process.env.CHIP_SCREENSHOT && width===1440 && slug==="nvidia"){
        await page.locator('#current-valuation').screenshot({path:process.env.CHIP_SCREENSHOT});
      }
      console.log(width,slug,lang||"en","passed");
    }
    await page.close();
  }
} finally {
  await browser?.close();
  server.kill();
}

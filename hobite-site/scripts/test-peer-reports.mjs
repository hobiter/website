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
    for(const [t,slug] of Object.entries({CRDO:'credo',RDDT:'rddt',HOOD:'robinhood',VRT:'vertiv',SNDK:'sandisk',MRVL:'marvell',MU:'micron'})){
      const d=require('../app/research/_peers/data.json')[t]
      if(t==='RDDT')assert.equal(d.shares,193.093731)
      if(t==='CRDO')assert.equal(d.quarters.at(-1).liquid,872.576)
      const floors={CRDO:[7,24],RDDT:[4,15],MU:[12,48],HOOD:[7,26],VRT:[8,31],SNDK:[4,12],MRVL:[7,27]}
      assert(d.years.length>=floors[t][0]&&d.quarters.length>=floors[t][1],t+" history reduced")
      if(width===390){
        const endpoint=url+'/research/peer-data/'+t
        const bundle=await (await fetch(endpoint)).json()
        const csv=await (await fetch(endpoint+'?format=csv')).text()
        assert.equal(csv.trim().split(/\r?\n/).length,d.years.length+d.quarters.length+1)
        assert.equal(bundle.scenarios.length,3)
        assert(bundle.annualOperatingMetrics.some(r=>r.value!==null),t+" annual operating metrics")
        for(const row of bundle.annualOperatingMetrics)assert(row.source&&row.basis&&row.basisZh)
        const ops=await (await fetch(endpoint+'?format=annual-operations-csv')).text()
        assert.equal(ops.trim().split(/\r?\n/).length,bundle.annualOperatingMetrics.length+1)
        if(t==='RDDT'){
          const get=id=>bundle.annualOperatingMetrics.find(r=>r.period==='2025'&&r.id===id).value
          assert(Math.abs(get('global_dau')-114)<.1)
          assert(Math.abs(get('global_dau')*get('global_arpu')-get('global_sales'))<.001)
        }
        for(const series of [bundle.years,bundle.quarters]){
          for(const row of series){
            for(const key of 'rev gross op net netMargin cfo cap fcf eps basic dil shares float buy div issuance sbc assets book debt current long liquid lease netDebt price market pe pb ps ev yield dilution source filed'.split(' '))assert(Object.hasOwn(row,key),t+' '+key)
            if(row.fcf!=null)assert(Math.abs(row.fcf-row.cfo+row.cap)<.001)
            if(row.market!=null)assert(Math.abs(row.market-row.shares*row.price)<.001)
          }
        }
        if(t==='RDDT')assert.equal(d.quarters.find(x=>x.label==='2024Q4').eps,.36)
        for(const v of bundle.scenarios){
          assert.equal(v.path.length,10)
          assert(v.irr!=null&&Number.isFinite(v.fair))
          for(const r of v.path){
            assert(Math.abs(r.net-r.eps*r.diluted)<.001)
            if(t!=='HOOD')assert(Math.abs(r.cfo-r.capex-r.sbc-r.economic)<.001)
          }
          const fv=v.path.reduce((x,r)=>x+(r.dividend-r.funding)*1.15**(10-r.year),0)
          assert(Math.abs(v.required*v.multiple+fv-d.price*1.15**10)<.001)
        }
      }
      for(const annual of d.years){
        const qs=d.quarters.filter(r=>r.fy===annual.fy)
        if(qs.length===4) for(const key of ['rev','net','fcf'])
          assert(Math.abs(qs.reduce((s,r)=>s+r[key],0)-annual[key])<=.100001,t+annual.label+key)
      }
      for(const lang of ["","/zh"]){
        const path=suffix=>t==='RDDT'?suffix+'/research/rddt-deep-fundamental-analysis':"/research/"+slug+"-complete-fundamental-analysis"+suffix
        assert.equal((await page.goto(url+path(lang))).status(),200)
        const root=page.locator('article.chip-research-layout')
        assert.equal(await root.locator('nav a').last().getAttribute('href'),path(lang?'':'/zh'))
        assert(await root.locator('[data-chart-type=bar]').count()>=14)
        assert(await root.locator('[data-chart-type=line]').count()>=20)
        assert.equal(await root.locator('#deep-valuation table').first().locator('tbody tr').count(),30)
        assert.equal(await root.locator('#filing-inventory a[href*="peer-data"]').count(),2)
        assert.equal(await root.locator('[data-history]').count(),2)
        assert.equal(await root.locator('#annual-operating-metrics table').count(),1)
        assert(await root.locator('#annual-operating-metrics [data-chart-type=bar]').count()>0)
        await root.locator('details').evaluateAll(ds=>ds.forEach(d=>d.open=true))
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),t+width+lang)
      }
    }
    for(const [ticker,slug,anchor,annual,quarterly] of [
      ["ADBE","adobe",21.35,12,48],["AAOI","applied-optoelectronics",1.44,11,47],
      ["AGNC","agnc-investment",7.13,11,47],["ARE","alexandria-real-estate",4.75,10,39],
      ["CRM","crm",10.64,15,31],["TEAM","atlassian",undefined,6,21],
["WDAY","workday",undefined,12,48],["MNDY","monday",undefined,7,15],
      ["INTU","intuit",20.24,12,48],["LYFT","lyft",undefined,9,35],
      ["CRCL","circle-internet",undefined,3,10],["MARA","mara-holdings",undefined,11,46],
      ["BMNR","bitmine",undefined,6,22],["MSTR","strategy",undefined,11,47],
    ]){
      const endpoint=url+'/research/peer-data/'+ticker
      const bundle=await (await fetch(endpoint)).json()
      assert(bundle.years.length>=annual && bundle.quarters.length>=quarterly)
      assert.equal(bundle.scenarios[1].rows[0].value,anchor ?? bundle.guidance.anchor)
      assert(bundle.priceHistory.length>=(["CRCL","BMNR"].includes(ticker)?18:60))
      assert(bundle.annualOperatingMetrics.some(r=>r.value!=null))
      assert(bundle.scenarios.every(x=>x.rows.length===10&&Number.isFinite(x.ten.pv)))
      if(ticker==="CRM")assert.equal(bundle.shares,796)
      if(ticker==="WDAY")assert.equal(bundle.shares,238)
      if(ticker==="MARA")assert.equal(bundle.quarters.at(-1).rev,164.233)
      if(ticker==="MNDY")assert.equal(bundle.quarters.at(-1).fcf,16.237)
      assert.equal(new Set(bundle.quarters.map(r=>r.label)).size,bundle.quarters.length)
      for(const lang of ["","/zh"]){
        const path="/research/"+(ticker==="CRM"?"crm-15-year-fundamental-analysis":slug+"-complete-fundamental-analysis")+lang
        assert.equal((await page.goto(url+path)).status(),200)
        assert.equal(await page.locator('#five-year-price [data-chart-type=line]').count(),1)
        assert.equal(await page.locator('#company-guidance table').count(),1)
        assert.equal(await page.locator('#guided-forecast details').first().locator('table tbody tr').count(),30)
        await page.locator('article details').evaluateAll(ds=>ds.forEach(d=>d.open=true))
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),ticker+lang+width)
      }
    }
    await page.close()
    console.log(width,'passed')
  }
}finally{
  await browser?.close()
  server.kill()
}

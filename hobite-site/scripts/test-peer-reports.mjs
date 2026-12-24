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
      for(const annual of d.years){
        const qs=d.quarters.filter(r=>r.fy===annual.fy)
        if(qs.length===4) for(const key of ['rev','net','fcf'])
          assert(Math.abs(qs.reduce((s,r)=>s+r[key],0)-annual[key])<0.1,t+annual.label+key)
      }
      for(const lang of ["","/zh"]){
        const path=suffix=>t==='RDDT'?suffix+'/research/rddt-deep-fundamental-analysis':"/research/"+slug+"-complete-fundamental-analysis"+suffix
        assert.equal((await page.goto(url+path(lang))).status(),200)
        const root=page.locator('article.chip-research-layout')
        assert.equal(await root.locator('nav a').last().getAttribute('href'),path(lang?'':'/zh'))
        assert.equal(await root.locator('[data-chart-type=bar]').count(),10)
        assert.equal(await root.locator('[data-chart-type=line]').count(),1)
        await root.locator('details').evaluateAll(ds=>ds.forEach(d=>d.open=true))
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),t+width+lang)
        if(t==='MU'&&!lang&&width===390)console.log(await root.locator('table').last().innerText())
      }
    }
    await page.close()
    console.log(width,'passed')
  }
}finally{
  await browser?.close()
  server.kill()
}

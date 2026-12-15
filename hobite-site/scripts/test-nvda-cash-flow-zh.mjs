// Run after npm run build. Check the static artifacts readers actually receive.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const route = "/research/nvda-cash-flow-outlook-2026";
const read = path => readFileSync(".next/server/app" + path, "utf8");
const article = path => read(path + ".html").split("<article>")[1].split("</article>")[0];
const en = article(route);
const zh = article(route + "/zh");
const csv = path => read(path + "/data.body").trim().split(/\r?\n/).map(row => row.split(","));
const enRows = csv(route);
const zhRows = csv(route + "/zh");
const sources = page => [...page.matchAll(/href="(https:\/\/[^"]+)"/g)].map(m => m[1]);
const prices = page => page.match(/\$\d+\.\d{2}/g);
const chart = page => [...page.matchAll(/<b>([\d.]+)<\/b>/g)].map(m => m[1]);
const names = { Bear: "悲观", Base: "基准", Bull: "乐观" };

assert.ok(en.includes('href="' + route + '/zh"'));
assert.ok(zh.includes('href="' + route + '"'));
assert.ok(zh.includes('href="' + route + '/zh/data"'));
assert.ok(read("/research.html").includes('href="' + route + '/zh"'));
assert.ok(read(route + "/zh.html").includes('lang="zh-CN"'));
assert.equal(sources(en).length, 9);
assert.deepEqual(sources(zh), sources(en));
assert.equal(chart(zh).length, 18);
assert.deepEqual(chart(zh), chart(en));
for (const price of ["$47.05", "$133.06", "$244.53"]) assert.ok(prices(zh).includes(price));
for (const [, anchor] of zh.matchAll(/href="#([^"]+)"/g)) assert.ok(zh.includes('id="' + anchor + '"'));
assert.equal(zhRows.length, 16);
assert.equal(enRows.length, zhRows.length);
assert.ok(zhRows[0].includes("总营收（十亿美元）"));
assert.ok(zhRows[0].includes("每股估值（美元）"));
assert.ok(zhRows[0].includes("稀释股数（十亿股）"));
assert.doesNotMatch(zh + zhRows[0].join(" "), /(?<!十)亿美元|NaN|undefined|Infinity|\uFFFD/);
for (let i = 1; i < zhRows.length; i++) {
  assert.equal(zhRows[i].length, 29);
  assert.equal(zhRows[i][0], names[enRows[i][0]]);
  assert.deepEqual(zhRows[i].slice(1), enRows[i].slice(1));
}
console.log("NVDA bilingual routes, sources, chart, units and 420 CSV fields match.");

import assert from 'node:assert/strict';
import {chipBalance,valueChip,reverseChip} from '../app/research/_chip-trends/valuation.ts';
import {chips,revenueAnchor} from '../app/research/_chip-refresh/data.ts';
import {reports} from '../app/research/_semiconductor-fundamentals/data.ts';
const inputs=[...Object.entries(chips).map(([ticker,r])=>({ticker,price:r.close,fx:r.ads?r.ads.ratio/r.ads.twdPerUsd:1,input:{fiscalYear:r.fiscal,salesBillions:revenueAnchor(r),sharesBillions:r.shares,scenarios:r.cases}})),...reports.map(r=>({ticker:r.ticker,price:r.price,fx:1,input:{fiscalYear:r.modelStart,salesBillions:r.modelRevenue,sharesBillions:r.shares,scenarios:r.scenarios}}))];
for(const {ticker,price,fx,input} of inputs){
 const b=chipBalance[ticker];
 assert.ok(b.annual.length>=(ticker==='ARM'?5:10));
 assert.ok(b.quarterly.length>=(ticker==='ARM'?19:20));
 for(const r of [...b.annual,...b.quarterly]){
  if(r.assets!=null&&r.equity!=null)assert.ok(r.assets>=r.equity,`${ticker} ${r.end}`);
  if(r.liquid!=null)assert.equal(r.liquid,r.cash+r.investments);
  if(r.netDebt!=null)assert.equal(r.netDebt,r.debt-r.liquid);
 }
 for(const n of [5,10]){
  const v=valueChip(ticker,input,1,n,price,fx);
  assert.ok(Number.isFinite(v.fair)&&Number.isFinite(v.irr));
  assert.ok(valueChip(ticker,input,1,n,price,fx,.09).fair>valueChip(ticker,input,1,n,price,fx,.11).fair);
  const reverse=reverseChip(ticker,input,n,price,fx);
  if(reverse.implied!=null)assert.ok(Math.abs(valueChip(ticker,input,1,n,price,fx,.10,reverse.implied).fair-price)<1e-6);
 }
}
assert.equal(chipBalance.AVGO.annual.at(-1).assets,203.203);
assert.equal(chipBalance.AMAT.annual.at(-1).debt,6.532);
assert.equal(chipBalance.ASML.quarterly.at(-1).debt,null);
console.log('Eight balance histories and valuation models verified');

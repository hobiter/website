import assert from "node:assert/strict";
import { base, cashFlow, close, hurdle, netCash, normalizedEPS, requiredGrowth,
  results, shares, startingMix, startRevenue, value } from "../app/research/nvda-cash-flow-outlook-2026/model.ts";

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-7, actual + " differs from " + expected);
}

near(startingMix.reduce((a, b) => a + b), 423.681);
near(startRevenue, 423.681);
near(cashFlow, 113.672);
near(183.297 - 25.474 + 9.420 + 2.189 - 42.642 - 18.352 + 14.237 - 9.003, cashFlow);
near(netCash, 21.141);
near(normalizedEPS, 276.741 * 0.83 / 24.186);
assert.deepEqual(results.map(r => r.name), ["Bear", "Base", "Bull"]);
assert.deepEqual(results.map(r => r.price.toFixed(2)), ["47.05", "133.06", "244.53"]);
for (const r of results) {
  assert.deepEqual(r.years.map(y => y.year), [2028, 2029, 2030, 2031, 2032]);
  let prior = startRevenue;
  let pv = 0;
  for (const [i, y] of r.years.entries()) {
    near(y.revenue, y.mix.reduce((a, b) => a + b));
    near(y.revenue / prior - 1, y.growth);
    near(y.eps * shares, y.revenue * (y.gross - r.expenses[i]) * 0.83);
    near(y.fcf, y.profit * y.conversion);
    assert.ok(y.conversion > 0 && y.conversion < 1);
    pv += y.fcf / Math.pow(1 + r.discount, i + 1 + 48 / 365);
    prior = y.revenue;
  }
  const exit = r.last.fcf * (1 + r.perpetual) / (r.discount - r.perpetual);
  near(r.price, (pv + exit / Math.pow(1 + r.discount, 5 + 48 / 365) + netCash) / shares);
  near(value(r, requiredGrowth(r)).price, close);
}
near(hurdle, 0.1132599854);
assert.ok(value({ ...base, discount: 0.12 }).price < close);
assert.ok(value({ ...base, perpetual: 0.04 }).price > base.price);
assert.throws(() => value({ ...base, discount: base.perpetual }), RangeError);
console.log("NVDA cash bridge, 15 forecast years, DCF and reverse valuations passed.");

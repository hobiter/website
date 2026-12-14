import assert from "node:assert/strict";
import { banks, globalChanges, keys, median, quarterly, us, yields } from "../app/research/2027-bank-economic-outlook/forecasts.ts";

assert.equal(new Set(banks.map(b => b.id)).size, 10);
assert.deepEqual(us.map(row => row.value), [2.5, 2.5, 2.4, 2.4, 2.3, 2.3, 2.1]);
assert.equal(median, 2.4);
assert.ok(!us.some(row => ["hsbc", "jpm"].includes(row.bank.id)));
assert.deepEqual(globalChanges.map(row => row.delta), [0.4, 0.3, 0.2, 0.1, 0.1, -0.2]);

let count = 0;
for (const bank of banks) {
  assert.equal(new URL(bank.url).protocol, "https:");
  assert.ok(bank.source && bank.vintage && bank.desk);
  for (const metric of ["gdp", "inflation"]) {
    for (const key of keys) {
      const series = bank[metric]?.[key];
      if (!series) continue;
      // The third column on DB p. 30 is Bloomberg consensus for 2027.
      if (bank.id === "db") assert.equal(series.length, 2);
      assert.ok(Number.isFinite(series[1]));
      count += series.filter(Number.isFinite).length;
    }
  }
}
for (const series of [...quarterly.flatMap(q => [q.gdp, q.inflation]), ...yields.map(y => y.values)]) {
  assert.equal(series.length, 4);
  assert.ok(series.every(Number.isFinite));
  count += series.length;
}
assert.equal(count, 175);
assert.deepEqual(yields.map(y => y.years), [2, 5, 10, 30]);
assert.deepEqual(yields[2].values.map((v, i) => Math.round(100 * (v - yields[0].values[i]))), [25, 30, 25, 30]);
console.log("2027 bank outlook: forecast samples, quarterly paths and 175 observations verified.");

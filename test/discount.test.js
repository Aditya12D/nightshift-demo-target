import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDiscount, discountedCents, loadCoupon } from "../src/discount.js";

test("parseDiscount caps the percent and ignores junk", () => {
  assert.equal(parseDiscount("15", "50"), 15);
  assert.equal(parseDiscount("80", "50"), 50);
  assert.equal(parseDiscount("abc", "50"), 0);
});

test("discountedCents drops fractions of a cent", () => {
  assert.equal(discountedCents(999, 10), 899);
  assert.equal(discountedCents(1000, 0), 1000);
});

test("loadCoupon rejects an empty code", async () => {
  await assert.rejects(loadCoupon(""));
  assert.deepEqual(await loadCoupon("NIGHT"), { code: "NIGHT", percent: 10 });
});

import test from "node:test";
import assert from "node:assert/strict";
import { parseWeightGrams, shippingCost } from "../src/shipping.js";

test("parseWeightGrams reads whole grams and falls back to 0", () => {
  assert.equal(parseWeightGrams("250"), 250);
  assert.equal(parseWeightGrams("250.9g"), 250);
  assert.equal(parseWeightGrams("heavy"), 0);
});

test("shippingCost picks the weight band", () => {
  assert.equal(shippingCost(0), 0);
  assert.equal(shippingCost(1000), 4.99);
  assert.equal(shippingCost(1001), 9.99);
});

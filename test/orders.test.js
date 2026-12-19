import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_CURRENCY, parseQuantity, parsePrice, toWholeHours, pageCount, formatPrice, loadOrder } from "../src/orders.js";

test("parseQuantity reads positive integers and rejects the rest", () => {
  assert.equal(parseQuantity("3"), 3);
  assert.equal(parseQuantity("12 boxes"), 12);
  assert.equal(parseQuantity("-2"), 0);
  assert.equal(parseQuantity("none"), 0);
});

test("parsePrice reads decimals", () => {
  assert.equal(parsePrice("19.99"), 19.99);
  assert.ok(Number.isNaN(parsePrice("free")));
});

test("toWholeHours drops the remainder", () => {
  assert.equal(toWholeHours(59), 0);
  assert.equal(toWholeHours(150), 2);
});

test("pageCount rounds up to whole pages", () => {
  assert.equal(pageCount(0, 10), 0);
  assert.equal(pageCount(10, 10), 1);
  assert.equal(pageCount(11, 10), 2);
});

test("formatPrice uses defaults and honours full options", () => {
  assert.equal(formatPrice(5), "5.00 USD");
  assert.equal(formatPrice(5, { currency: "EUR", decimals: 0 }), "5 EUR");
});

test("loadOrder resolves valid ids and rejects invalid ones", async () => {
  assert.deepEqual(await loadOrder(7), { id: 7, currency: DEFAULT_CURRENCY });
  await assert.rejects(() => loadOrder(0));
});

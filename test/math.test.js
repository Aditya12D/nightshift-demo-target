import test from "node:test";
import assert from "node:assert/strict";
import { add, isEqual } from "../src/math.js";

test("add returns the sum", () => {
  assert.equal(add(1, 2), 3);
});

test("isEqual compares strictly", () => {
  assert.ok(isEqual(1, 1));
  assert.ok(!isEqual(1, "1"));
});

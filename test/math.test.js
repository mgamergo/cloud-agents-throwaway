import assert from "node:assert/strict";
import { test } from "node:test";
import { add, multiply } from "../src/math.js";

test("add", () => {
  assert.equal(add(2, 3), 5);
});

test("multiply", () => {
  assert.equal(multiply(2, 3), 6);
});

test("multiply with negative numbers", () => {
  assert.equal(multiply(-2, 3), -6);
  assert.equal(multiply(2, -3), -6);
  assert.equal(multiply(-2, -3), 6);
});

test("multiply with zero", () => {
  assert.equal(multiply(0, 5), 0);
  assert.equal(multiply(5, 0), 0);
  assert.equal(multiply(0, 0), 0);
});

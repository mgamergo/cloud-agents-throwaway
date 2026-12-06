import assert from "node:assert/strict";
import { test } from "node:test";
import { add, multiply } from "../src/math.js";

test("add", () => {
  assert.equal(add(2, 3), 5);
});

test("multiply", () => {
  assert.equal(multiply(2, 3), 6);
});

test("multiply negative numbers", () => {
  assert.equal(multiply(-2, 3), -6);
  assert.equal(multiply(2, -3), -6);
  assert.equal(multiply(-2, -3), 6);
});

test("multiply by zero", () => {
  assert.equal(multiply(0, 7), 0);
  assert.equal(multiply(7, 0), 0);
  assert.equal(multiply(0, 0), 0);
  // 0 * negative is -0, and assert/strict compares with Object.is.
  assert.equal(multiply(-7, 0), -0);
  assert.equal(multiply(0, -7), -0);
});

test("multiply is commutative and has an identity", () => {
  assert.equal(multiply(-4, 5), multiply(5, -4));
  assert.equal(multiply(1, -4), -4);
  assert.equal(multiply(-4, 1), -4);
});

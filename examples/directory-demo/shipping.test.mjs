import assert from "node:assert/strict";
import test from "node:test";
import { shippingCents } from "./shipping.mjs";

test("shipping below the threshold", () => {
  assert.equal(shippingCents(4999), 399);
});

test("shipping at the threshold", () => {
  assert.equal(shippingCents(5000), 0);
});

test("shipping above the threshold", () => {
  assert.equal(shippingCents(5001), 0);
});

test("rejects negative and fractional cents", () => {
  assert.throws(() => shippingCents(-1), RangeError);
  assert.throws(() => shippingCents(0.5), RangeError);
});

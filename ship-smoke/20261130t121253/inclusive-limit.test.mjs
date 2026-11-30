import test from "node:test";
import assert from "node:assert/strict";
import { isWithinLimit } from "./inclusive-limit.mjs";

test("accepts the inclusive boundary and rejects values above it", () => {
  assert.equal(isWithinLimit(4, 5), true);
  assert.equal(isWithinLimit(5, 5), true);
  assert.equal(isWithinLimit(6, 5), false);
});

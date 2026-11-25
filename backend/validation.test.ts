import test from "node:test";
import assert from "node:assert/strict";
import { isValidConfidence, isNonBlankString } from "./validation.js";

test("rejects confidence outside the range 1–5", () => {
  assert.equal(isValidConfidence(0), false);
  assert.equal(isValidConfidence(6), false);
  assert.equal(isValidConfidence(100), false);
  assert.equal(isValidConfidence(2.5), false);
  assert.equal(isValidConfidence("3"), false);
  assert.equal(isValidConfidence(3), true);
});

test("rejects blank text values", () => {
  assert.equal(isNonBlankString(""), false);
  assert.equal(isNonBlankString("   "), false);
  assert.equal(isNonBlankString(undefined), false);
  assert.equal(isNonBlankString("React"), true);
});
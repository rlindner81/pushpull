import { expect, test } from "vitest";
import { processFilters, processDirectives, assert, ordinal, escapeRegExp, noop } from "../src/index.js";

test("exports", () => {
  expect(processFilters).toBeInstanceOf(Function);
  expect(processDirectives).toBeInstanceOf(Function);
  expect(assert).toBeInstanceOf(Function);
  expect(ordinal).toBeInstanceOf(Function);
  expect(escapeRegExp).toBeInstanceOf(Function);
  expect(noop).toBeInstanceOf(Function);
});

import { expect, test } from "bun:test";
import { average } from "./average";

test("averages values", () => {
  expect(average([2, 4, 6])).toBe(4);
});

test("returns 0 for an empty list", () => {
  expect(average([])).toBe(0);
});

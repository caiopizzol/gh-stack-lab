import { expect, test } from "bun:test";
import { spread } from "./spread";

test("measures distance from the average", () => {
  expect(spread([2, 4, 6])).toEqual([-2, 0, 2]);
});

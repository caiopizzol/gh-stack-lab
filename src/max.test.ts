import { expect, test } from "bun:test";
import { max } from "./max";
test("finds the largest value", () => { expect(max([3, 1, 2])).toBe(3); });

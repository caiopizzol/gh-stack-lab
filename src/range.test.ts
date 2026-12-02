import { expect, test } from "bun:test";
import { range } from "./range";
test("measures the range", () => { expect(range([3, 1, 2])).toBe(2); });

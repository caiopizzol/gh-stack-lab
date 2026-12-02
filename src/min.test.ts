import { expect, test } from "bun:test";
import { min } from "./min";
test("finds the smallest value", () => { expect(min([3, 1, 2])).toBe(1); });
test("is undefined for an empty list", () => { expect(min([])).toBeUndefined(); });

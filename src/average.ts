import { sum } from "./sum";

/** Arithmetic mean of the values; 0 for an empty list. */
export function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce(sum, 0) / values.length;
}

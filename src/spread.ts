import { average } from "./average";

/** Distance of each value from the average. */
export function spread(values: number[]): number[] {
  const mean = average(values);
  return values.map((value) => value - mean);
}

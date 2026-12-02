import { average } from "./average";

/** Signed distance of each value from the average; values below it are negative. */
export function spread(values: number[]): number[] {
  const mean = average(values);
  return values.map((value) => value - mean);
}

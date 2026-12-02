import { max } from "./max";
import { min } from "./min";

/** Distance between the largest and smallest value; 0 for an empty list. */
export function range(values: number[]): number {
  return (max(values) ?? 0) - (min(values) ?? 0);
}

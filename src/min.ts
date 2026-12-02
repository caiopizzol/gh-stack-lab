/** Smallest value; undefined for an empty list. */
export function min(values: number[]): number | undefined {
  return values.length ? values.reduce((a, b) => (a < b ? a : b)) : undefined;
}

/** Largest value; undefined for an empty list. */
export function max(values: number[]): number | undefined {
  return values.length ? values.reduce((a, b) => (a < b ? a : b)) : undefined;
}

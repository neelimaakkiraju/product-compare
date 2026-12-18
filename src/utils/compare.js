/** Pull the first number out of strings like "₹79,000", "20 hrs", "172 g". */
export function parseNumber(value) {
  const match = String(value ?? "").replace(/,/g, "").match(/\d+(\.\d+)?/);
  return match ? parseFloat(match[0]) : null;
}

/** Features where a bigger number wins vs. a smaller one. Others are neutral. */
export const BEST_RULES = {
  Price: "lowest",
  Weight: "lowest",
  Battery: "highest",
  Storage: "highest",
};

/**
 * Index(es) of the winning product(s) for a row, or [] when the row is
 * neutral, has fewer than two comparable values, or every value ties.
 */
export function bestIndexes(label, values) {
  const rule = BEST_RULES[label];
  if (!rule) return [];
  const nums = values.map(parseNumber);
  if (nums.filter((n) => n !== null).length < 2) return [];
  const valid = nums.filter((n) => n !== null);
  const target = rule === "lowest" ? Math.min(...valid) : Math.max(...valid);
  if (valid.every((n) => n === target)) return [];
  return nums.reduce((acc, n, i) => (n === target ? [...acc, i] : acc), []);
}

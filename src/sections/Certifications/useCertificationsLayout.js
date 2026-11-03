/**
 * Pinned Cards Row Distribution:
 * - Max 6 pinned cards.
 * - Max 3 cards per row.
 * - Dynamic card width: Available Row Width / Number of Cards in Row.
 *
 * Distributions:
 * 1 -> [1]
 * 2 -> [2]
 * 3 -> [3]
 * 4 -> [2, 2]
 * 5 -> [3, 2]
 * 6 -> [3, 3]
 */
export function distributePinnedRows(count) {
  if (count <= 0) return [];
  const capped = Math.min(count, 6);

  if (capped <= 3) return [capped];
  if (capped === 4) return [2, 2];
  if (capped === 5) return [3, 2];
  return [3, 3]; // capped === 6
}

/**
 * Remaining Cards Row Distribution (Inverted Pyramid):
 * - Max 3 cards per row.
 * - Card width is fixed relative to 3 columns: (Available Row Width / 3).
 * - Monotonically non-increasing row counts: row[i+1] <= row[i].
 * - Prefer at least 2 cards in the final row.
 * - Allow 1 card in final row only when N === 1.
 *
 * Examples:
 * N = 1 -> [1]
 * N = 2 -> [2]
 * N = 3 -> [3]
 * N = 4 -> [2, 2]
 * N = 5 -> [3, 2]
 * N = 6 -> [3, 3]
 * N = 7 -> [3, 2, 2]
 * N = 8 -> [3, 3, 2]
 * N = 9 -> [3, 3, 3]
 * N = 10 -> [3, 3, 2, 2]
 */
export function distributeRemainingRows(N, maxCols = 3) {
  if (N <= 0) return [];
  if (N === 1) return [1];
  if (N === 2) return [2];
  if (N <= maxCols) return [N];

  const q = Math.floor(N / maxCols);
  const r = N % maxCols;

  if (r === 0) {
    return Array(q).fill(maxCols);
  }

  if (r === 2) {
    return [...Array(q).fill(maxCols), 2];
  }

  // r === 1: borrow 1 card from the last full row to ensure final row has >= 2 cards
  return [...Array(q - 1).fill(maxCols), maxCols - 1, 2];
}

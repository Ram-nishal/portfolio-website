/**
 * Locked Pinned Row Template:
 * count <= 3 -> [count]
 * count === 4 -> [2, 2]
 * count === 5 -> [2, 3]
 */
export function pinnedRowTemplate(count) {
  if (count <= 0) return [];
  if (count <= 3) return [count];
  if (count === 4) return [2, 2];
  return [2, 3]; // count === 5
}

/**
 * Inverted pyramid row distribution for automatic cards:
 * - Max cols per row (default 4)
 * - Row counts monotonically decrease or stay equal
 * - Last row avoids a lonely "1" if possible (borrows from previous row)
 */
export function distributeRows(N, maxCols = 4) {
  if (N <= 0) return [];
  if (N === 1) return [1];
  const q = Math.floor(N / maxCols);
  const r = N % maxCols;

  if (r === 0) return Array(q).fill(maxCols);
  if (r >= 2) return q > 0 ? [...Array(q).fill(maxCols), r] : [r];

  // r === 1: borrow one from previous full row
  return [...Array(q - 1).fill(maxCols), maxCols - 1, 2];
}

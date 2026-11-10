import { useState, useEffect } from 'react';

/**
 * Pinned Cards Row Distribution:
 * - Max 6 pinned cards.
 * - Max cards per row: maxCols (dynamically adapts between 1 and 3).
 * - All rows horizontally center-aligned.
 * - Dynamic card width = Available Row Width / Actual Number of Cards in Row.
 */
export function distributePinnedRows(count, maxCols = 3) {
  if (count <= 0) return [];
  const capped = Math.min(count, 6);
  const effectiveMax = Math.max(1, Math.min(maxCols, 3));

  if (effectiveMax === 1) {
    return Array(capped).fill(1);
  }

  if (effectiveMax === 2) {
    if (capped <= 2) return [capped];
    if (capped === 3) return [2, 1];
    if (capped === 4) return [2, 2];
    if (capped === 5) return [2, 2, 1];
    return [2, 2, 2]; // capped === 6
  }

  // effectiveMax === 3
  if (capped <= 3) return [capped];
  if (capped === 4) return [2, 2];
  if (capped === 5) return [3, 2];
  return [3, 3]; // capped === 6
}

/**
 * Remaining Cards Row Distribution (Inverted Pyramid):
 * - Max cards per row: maxCols (dynamically adapts between 1 and 3).
 * - Card width is fixed relative to maxCols: (Available Row Width - (maxCols - 1) * gap) / maxCols.
 * - Inverted pyramid: row[i+1] <= row[i].
 * - Prefer at least 2 cards in the final row when possible.
 * - Allow a single card in final row only when no valid arrangement with 2+ cards is possible.
 */
export function distributeRemainingRows(N, maxCols = 3) {
  if (N <= 0) return [];
  const effectiveMax = Math.max(1, Math.min(3, maxCols));

  if (effectiveMax === 1 || N === 1) {
    return Array(N).fill(1);
  }

  if (N <= effectiveMax) {
    return [N];
  }

  const q = Math.floor(N / effectiveMax);
  const r = N % effectiveMax;

  if (r === 0) {
    return Array(q).fill(effectiveMax);
  }

  if (effectiveMax === 2) {
    // For maxCols = 2:
    // With N odd, r is 1: e.g. N = 3 -> [2, 1], N = 5 -> [2, 2, 1], N = 7 -> [2, 2, 2, 1]
    return [...Array(q).fill(2), 1];
  }

  // For effectiveMax === 3:
  if (r >= 2) {
    return [...Array(q).fill(effectiveMax), r];
  }

  // r === 1: borrow 1 card from previous row to ensure final row has >= 2 cards
  // e.g. N = 4 -> [2, 2]; N = 7 -> [3, 2, 2]
  return [...Array(q - 1).fill(effectiveMax), effectiveMax - 1, 2];
}

/**
 * Hook to dynamically calculate max cards per row (capped at 3, down to a minimum of 1)
 * based on container / window resize.
 */
export function useResponsiveCertCols(containerRef, defaultMax = 3) {
  const [maxCols, setMaxCols] = useState(() => Math.min(3, Math.max(1, defaultMax)));

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const computeCols = () => {
      const width = containerRef?.current
        ? containerRef.current.clientWidth
        : window.innerWidth;

      if (width < 680) {
        return 1;
      }
      if (width < 1024) {
        return 2;
      }
      return 3;
    };

    const handleResize = () => {
      setMaxCols(Math.min(3, computeCols()));
    };

    handleResize();

    let observer = null;
    if (containerRef?.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        handleResize();
      });
      observer.observe(containerRef.current);
    }

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (observer) observer.disconnect();
    };
  }, [containerRef]);

  return Math.min(3, maxCols);
}

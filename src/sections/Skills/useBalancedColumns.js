import { useState, useLayoutEffect, useRef, useEffect } from 'react';

/**
 * Hook that computes column-balanced layout with pinned categories at column tops
 * and pre-paint height equalization.
 */
export function useBalancedColumns(categories = [], containerRef) {
  const [columnCount, setColumnCount] = useState(3);
  const [columnAssignments, setColumnAssignments] = useState([]);
  const cardRefs = useRef(new Map());

  // Determine responsive column count
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateColumns = () => {
      const width = container.offsetWidth;
      if (width < 640) {
        setColumnCount(1);
      } else if (width < 960) {
        setColumnCount(2);
      } else {
        setColumnCount(3);
      }
    };

    updateColumns();
    const observer = new ResizeObserver(updateColumns);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);

  // Initial column distribution (pinned first, then greedy round-robin / item count approximation)
  useEffect(() => {
    if (!categories.length) return;

    const pinned = categories.filter((c) => c.pinned);
    const unpinned = categories.filter((c) => !c.pinned);

    const cols = Array.from({ length: columnCount }, () => []);

    // Anchor pinned categories at column tops
    pinned.forEach((cat, idx) => {
      cols[idx % columnCount].push(cat);
    });

    // Greedy-pack unpinned by approximate item count
    unpinned.forEach((cat) => {
      let shortestIdx = 0;
      let minItems = Infinity;
      cols.forEach((col, idx) => {
        const count = col.reduce((sum, c) => sum + (c.items ? c.items.length : 0), 0);
        if (count < minItems) {
          minItems = count;
          shortestIdx = idx;
        }
      });
      cols[shortestIdx].push(cat);
    });

    setColumnAssignments(cols);
  }, [categories, columnCount]);

  // Measure and equalize column heights before paint
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || columnCount <= 1 || !columnAssignments.length) return;

    // Reset any previously applied padding
    cardRefs.current.forEach((el) => {
      if (el) el.style.paddingBottom = '';
    });

    // Measure columns
    const colHeights = columnAssignments.map((col) => {
      return col.reduce((total, cat) => {
        const el = cardRefs.current.get(cat.name);
        return total + (el ? el.offsetHeight + 16 : 0);
      }, 0);
    });

    const maxHeight = Math.max(...colHeights);

    columnAssignments.forEach((col, cIdx) => {
      const diff = maxHeight - colHeights[cIdx];
      if (diff > 8 && col.length > 0) {
        const extraPerCard = Math.floor(diff / col.length);
        col.forEach((cat) => {
          const el = cardRefs.current.get(cat.name);
          if (el) {
            const currentPadding = parseInt(window.getComputedStyle(el).paddingBottom, 10) || 16;
            el.style.paddingBottom = `${currentPadding + extraPerCard}px`;
          }
        });
      }
    });
  }, [columnAssignments, columnCount, containerRef]);

  const setCardRef = (name, el) => {
    if (el) {
      cardRefs.current.set(name, el);
    } else {
      cardRefs.current.delete(name);
    }
  };

  return {
    columnCount,
    columnAssignments,
    setCardRef,
  };
}

import { useState, useEffect } from 'react';

/**
 * ResizeObserver-based hook that dynamically moves nav links to the overflow
 * panel when the center zone width is constrained.
 */
export function useResponsiveNav(items = [], containerRef) {
  const [visibleCount, setVisibleCount] = useState(items.length);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const availableWidth = container.offsetWidth;
      // Approximate minimum width per link including padding & gap (~95px)
      const itemWidth = 96;
      const maxPossible = Math.max(0, Math.floor(availableWidth / itemWidth));
      setVisibleCount(Math.min(items.length, maxPossible));
    };

    measure();

    const observer = new ResizeObserver(() => {
      measure();
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [items, containerRef]);

  const visibleItems = items.slice(0, visibleCount);
  const overflowItems = items.slice(visibleCount);

  return {
    visibleItems,
    overflowItems,
  };
}

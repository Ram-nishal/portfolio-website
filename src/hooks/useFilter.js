import { useMemo, useState, useCallback } from 'react';

/**
 * Filter hook that supports multi-tag toggling or single-tag filtering.
 * Filter tags are distinct from visible display tags.
 */
export function useFilter(items = [], initialTag = 'all') {
  const [activeTag, setActiveTag] = useState(initialTag);

  // Derive union of all filterTags from items
  const availableTags = useMemo(() => {
    const set = new Set();
    items.forEach((item) => {
      if (Array.isArray(item.filterTags)) {
        item.filterTags.forEach((t) => set.add(t));
      }
    });
    return Array.from(set);
  }, [items]);

  const filteredItems = useMemo(() => {
    if (!activeTag || activeTag === 'all') {
      return items;
    }
    return items.filter(
      (item) => Array.isArray(item.filterTags) && item.filterTags.includes(activeTag)
    );
  }, [items, activeTag]);

  const toggleTag = useCallback((tag) => {
    setActiveTag((prev) => (prev === tag ? 'all' : tag));
  }, []);

  return {
    activeTag,
    setActiveTag,
    toggleTag,
    availableTags,
    filteredItems,
  };
}

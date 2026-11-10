import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '../../assets/icons/Icon';
import styles from './FilterBar.module.css';

export function FilterBar({ tags = [], activeTag = 'all', onSelectTag }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const scrollRef = useRef(null);

  // Allow desktop mouse wheel to scroll horizontally when in single-row mode
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e) => {
      if (isExpanded) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [isExpanded]);

  if (!tags.length) return null;

  const handleSelect = (tag, e) => {
    onSelectTag(tag);
    if (!isExpanded && e?.currentTarget) {
      e.currentTarget.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  };

  return (
    <div className={styles.filterWrapper} role="group" aria-label="Filter items">
      {/* 1 Row that scrolls sideways, or wraps when expanded */}
      <div
        ref={scrollRef}
        className={`${styles.scrollArea} ${isExpanded ? styles.scrollAreaExpanded : ''}`}
      >
        <button
          type="button"
          className={`${styles.chip} ${activeTag === 'all' ? styles.active : ''}`}
          onClick={(e) => handleSelect('all', e)}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`${styles.chip} ${activeTag === tag ? styles.active : ''}`}
            onClick={(e) => handleSelect(tag, e)}
          >
            {tag.replace(/-/g, ' ')}
          </button>
        ))}
      </div>

      {/* Dropdown / Expand Button on the right-hand corner */}
      <button
        type="button"
        className={`${styles.toggleButton} ${isExpanded ? styles.toggleButtonExpanded : ''}`}
        onClick={() => setIsExpanded((prev) => !prev)}
        title={isExpanded ? 'Collapse filter tags' : 'Expand all filter tags'}
        aria-label={isExpanded ? 'Collapse filter tags' : 'Expand all filter tags'}
        aria-expanded={isExpanded}
      >
        <Icon
          name="chevron-down"
          size={16}
          className={`${styles.chevronIcon} ${isExpanded ? styles.chevronExpanded : ''}`}
        />
      </button>
    </div>
  );
}

import React from 'react';
import styles from './FilterBar.module.css';

export function FilterBar({ tags = [], activeTag = 'all', onSelectTag }) {
  if (!tags.length) return null;

  return (
    <div className={styles.filterBar} role="group" aria-label="Filter items">
      <button
        type="button"
        className={`${styles.chip} ${activeTag === 'all' ? styles.active : ''}`}
        onClick={() => onSelectTag('all')}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          className={`${styles.chip} ${activeTag === tag ? styles.active : ''}`}
          onClick={() => onSelectTag(tag)}
        >
          {tag.replace(/-/g, ' ')}
        </button>
      ))}
    </div>
  );
}

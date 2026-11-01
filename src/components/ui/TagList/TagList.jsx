import React from 'react';
import styles from './TagList.module.css';

export function TagList({ tags = [], className = '' }) {
  if (!tags || !tags.length) return null;

  return (
    <div className={`${styles.tagList} ${className}`}>
      {tags.map((tag, i) => (
        <span key={i} className={styles.tag} tabIndex={0}>
          {tag}
        </span>
      ))}
    </div>
  );
}

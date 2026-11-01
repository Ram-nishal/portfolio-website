import React from 'react';
import styles from './SectionHeader.module.css';

export function SectionHeader({
  eyebrow = '',
  title = '',
  description = '',
  align = 'left',
  className = '',
}) {
  if (!eyebrow && !title && !description) return null;

  return (
    <div className={`${styles.container} ${styles[align] || styles.left} ${className}`}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      {title && <h2 className={styles.title}>{title}</h2>}
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}

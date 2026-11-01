import React from 'react';
import styles from './Description.module.css';

export function Description({ text, justify = false, className = '' }) {
  if (!text) return null;

  return (
    <p className={`${styles.description} ${justify ? styles.justify : ''} ${className}`}>
      {text}
    </p>
  );
}

import React from 'react';
import { Card } from '../../components/ui/Card/Card';
import styles from './About.module.css';

export function HighlightGrid({ highlights = [], isRevealed = false }) {
  if (!highlights.length) return null;

  return (
    <div className={styles.highlightRow} role="list" aria-label="Key highlights">
      {highlights.map((item, index) => (
        <div
          key={index}
          className={`${styles.revealItem} ${isRevealed ? styles.revealed : ''}`}
          style={{ transitionDelay: `${index * 80}ms` }}
        >
          <Card
            variant="highlight"
            icon={item.icon}
            label={item.label}
          />
        </div>
      ))}
    </div>
  );
}

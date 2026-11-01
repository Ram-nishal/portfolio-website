import React from 'react';
import { Card } from '../../components/ui/Card/Card';
import { useCountUp } from '../../hooks/useCountUp';
import styles from './About.module.css';

function StatItem({ stat, isRevealed, index }) {
  const animatedValue = useCountUp(stat.value, 1600, isRevealed);

  return (
    <div
      className={`${styles.revealItem} ${isRevealed ? styles.revealed : ''}`}
      style={{ transitionDelay: `${index * 100 + 200}ms` }}
    >
      <Card
        variant="stat"
        statValue={animatedValue}
        statSuffix={stat.suffix}
        statLabel={stat.label}
      />
    </div>
  );
}

export function StatGrid({ stats = [], isRevealed = false }) {
  if (!stats.length) return null;

  return (
    <div className={styles.statGrid} role="list" aria-label="Key statistics">
      {stats.map((stat, index) => (
        <StatItem
          key={index}
          stat={stat}
          isRevealed={isRevealed}
          index={index}
        />
      ))}
    </div>
  );
}

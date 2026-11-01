import React from 'react';
import { Icon } from '../../../assets/icons/Icon';
import styles from './Card.module.css';

export function Card({
  variant = 'default',
  children,
  className = '',
  // Specific props for Stat variant
  statValue,
  statSuffix = '',
  statLabel,
  // Specific props for Highlight variant
  icon,
  label,
  ...props
}) {
  if (variant === 'stat') {
    return (
      <div className={`${styles.card} ${styles.stat} ${className}`} tabIndex={0} {...props}>
        <div className={styles.statValue}>
          {statValue}
          {statSuffix}
        </div>
        <div className={styles.statLabel}>{statLabel}</div>
      </div>
    );
  }

  if (variant === 'highlight') {
    return (
      <div className={`${styles.highlight} ${className}`} tabIndex={0} {...props}>
        {icon && (
          <span className={styles.icon}>
            <Icon name={icon} size={18} />
          </span>
        )}
        <span>{label}</span>
      </div>
    );
  }

  const variantClass = styles[variant] || '';

  return (
    <div className={`${styles.card} ${variantClass} ${className}`} {...props}>
      {children}
    </div>
  );
}

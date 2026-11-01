import React from 'react';
import chipStyles from './NavbarChip.module.css';
import styles from './Brand.module.css';

function getInitials(name = '') {
  if (!name) return 'RNM';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 3).toUpperCase();
  return parts
    .map((p) => p[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();
}

export function Brand({ name = 'Ram Nishal M', logo = '' }) {
  const initials = getInitials(name);

  return (
    <a href="#hero" className={styles.brandLink} aria-label={`${name} - Home`}>
      <div className={`${chipStyles.chip} ${styles.brandChip}`}>
        {logo ? (
          <img src={logo} alt={name} className={styles.logoImage} />
        ) : (
          <span>{initials}</span>
        )}
      </div>
    </a>
  );
}

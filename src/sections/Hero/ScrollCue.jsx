import React from 'react';
import { Icon } from '../../assets/icons/Icon';
import styles from './ScrollCue.module.css';

export function ScrollCue({ targetId = 'about' }) {
  const handleClick = (e) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a href={`#${targetId}`} className={styles.scrollCue} onClick={handleClick} aria-label="Scroll to next section">
      <span>Scroll</span>
      <Icon name="chevron-down" size={16} />
    </a>
  );
}

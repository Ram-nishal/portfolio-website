import React from 'react';
import styles from './NavLinks.module.css';

export function NavLinks({ items = [], activeSection = '', onItemClick }) {
  const handleClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      window.history.pushState(null, '', `#${id}`);
    }
    if (onItemClick) onItemClick(id);
  };

  return (
    <ul className={styles.navList}>
      {items.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <li key={item.id} className={styles.navItem}>
            <a
              href={`#${item.id}`}
              className={`${styles.navLink} ${isActive ? styles.active : ''}`}
              onClick={(e) => handleClick(e, item.id)}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

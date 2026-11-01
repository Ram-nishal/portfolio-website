import React, { useState, useEffect } from 'react';
import styles from './RoleRotator.module.css';

export function RoleRotator({ roles = [], interval = 3000 }) {
  const [index, setIndex] = useState(0);
  const [fadeState, setFadeState] = useState(''); // 'fadeExit' | 'fadeEnter' | ''

  useEffect(() => {
    if (!roles || roles.length <= 1) return;

    const timer = setInterval(() => {
      setFadeState('fadeExit');
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % roles.length);
        setFadeState('fadeEnter');
        setTimeout(() => {
          setFadeState('');
        }, 50);
      }, 350);
    }, interval);

    return () => clearInterval(timer);
  }, [roles, interval]);

  if (!roles.length) return null;

  return (
    <span className={styles.wrapper}>
      <span className={`${styles.roleText} ${styles[fadeState] || ''}`}>
        {roles[index]}
      </span>
    </span>
  );
}

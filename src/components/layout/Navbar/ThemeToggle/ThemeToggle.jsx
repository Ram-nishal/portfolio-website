import React from 'react';
import { useTheme } from '../../../../theme/ThemeProvider';
import { ThemeIcon } from './ThemeIcon';
import chipStyles from '../NavbarChip.module.css';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { mode, setMode } = useTheme();

  return (
    <div className={styles.wrapper}>
      {/* Collapsed Pill Button */}
      <button
        type="button"
        className={`${chipStyles.chip} ${styles.pillButton}`}
        aria-label={`Current theme is ${mode}. Click or hover to change.`}
      >
        <ThemeIcon mode={mode} size={18} />
        <span className={styles.modeLabel}>{mode}</span>
      </button>

      {/* Expanded 3-Button Overlay Panel */}
      <div className={styles.panel} role="menu" aria-label="Theme options">
        <button
          type="button"
          className={`${styles.optionButton} ${mode === 'light' ? styles.selected : ''}`}
          onClick={() => setMode('light')}
          role="menuitem"
        >
          <ThemeIcon mode="light" size={16} />
          <span>Light</span>
        </button>
        <button
          type="button"
          className={`${styles.optionButton} ${mode === 'dark' ? styles.selected : ''}`}
          onClick={() => setMode('dark')}
          role="menuitem"
        >
          <ThemeIcon mode="dark" size={16} />
          <span>Dark</span>
        </button>
        <button
          type="button"
          className={`${styles.optionButton} ${mode === 'custom' ? styles.selected : ''}`}
          onClick={() => setMode('custom')}
          role="menuitem"
        >
          <ThemeIcon mode="custom" size={16} />
          <span>Custom</span>
        </button>
      </div>
    </div>
  );
}

import React from 'react';
import { Icon } from '../../../assets/icons/Icon';
import chipStyles from './NavbarChip.module.css';
import styles from './MoreOptionsButton.module.css';

export function MoreOptionsButton({ isOpen, onClick }) {
  return (
    <button
      type="button"
      className={`${chipStyles.chip} ${styles.hamburgerButton}`}
      onClick={onClick}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
    >
      <Icon name={isOpen ? 'close' : 'menu'} size={18} />
    </button>
  );
}

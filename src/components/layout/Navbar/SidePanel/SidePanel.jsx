import React, { useState, useEffect } from 'react';
import { Icon } from '../../../../assets/icons/Icon';
import { OverflowNavLinks } from './OverflowNavLinks';
import { SettingsPanel } from './SettingsPanel';
import styles from './SidePanel.module.css';

export function SidePanel({
  isOpen,
  onClose,
  overflowLinks = [],
  activeSection = '',
}) {
  const [activeTab, setActiveTab] = useState('nav');

  // Automatically switch tab if there are overflow links or none
  useEffect(() => {
    if (overflowLinks.length > 0) {
      setActiveTab('nav');
    } else {
      setActiveTab('settings');
    }
  }, [overflowLinks.length]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`${styles.panel} ${isOpen ? styles.panelOpen : ''}`}
        role="dialog"
        aria-label="Navigation and Settings"
        aria-modal="true"
      >
        <div className={styles.header}>
          <span className={styles.title}>Menu & Settings</span>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close panel"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className={styles.tabs} role="tablist">
          {overflowLinks.length > 0 && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'nav'}
              className={`${styles.tab} ${activeTab === 'nav' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('nav')}
            >
              Navigation ({overflowLinks.length})
            </button>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'settings'}
            className={`${styles.tab} ${activeTab === 'settings' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            Theme & Style
          </button>
        </div>

        {/* Tab Content */}
        <div className={styles.content}>
          {activeTab === 'nav' && overflowLinks.length > 0 ? (
            <OverflowNavLinks
              items={overflowLinks}
              activeSection={activeSection}
              onItemClick={onClose}
            />
          ) : (
            <SettingsPanel />
          )}
        </div>
      </aside>
    </>
  );
}

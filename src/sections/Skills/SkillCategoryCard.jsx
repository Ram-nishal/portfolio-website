import React from 'react';
import { Icon } from '../../assets/icons/Icon';
import styles from './Skills.module.css';

export function SkillCategoryCard({ category, cardRef }) {
  const { name, pinned, items = [] } = category;

  return (
    <div
      ref={cardRef}
      className={styles.catCard}
      tabIndex={0}
      role="region"
      aria-label={`${name} skills`}
    >
      <div className={styles.catHeader}>
        <h3 className={styles.catTitle}>{name}</h3>
        {pinned && (
          <span className={styles.pinnedBadge} title="Pinned category">
            <Icon name="pin" size={12} />
            <span>Pinned</span>
          </span>
        )}
      </div>

      <div className={styles.pillGrid}>
        {items.map((item, idx) => {
          const itemName = typeof item === 'string' ? item : item.name;
          const itemLevel = typeof item === 'string' ? '' : item.level;

          return (
            <div
              key={idx}
              className={styles.skillPill}
              tabIndex={0}
              role="listitem"
              aria-label={`${itemName}${itemLevel ? ` - ${itemLevel}` : ''}`}
            >
              <span className={styles.skillName}>{itemName}</span>
              {itemLevel && <span className={styles.skillLevel}>{itemLevel}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

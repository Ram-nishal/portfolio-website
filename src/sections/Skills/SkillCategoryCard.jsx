import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '../../assets/icons/Icon';
import styles from './Skills.module.css';

export function SkillCategoryCard({ category, cardRef }) {
  const { name, pinned, items = [] } = category;
  const [activePill, setActivePill] = useState(null);

  const delayTimerRef = useRef(null);
  const cooldownPillRef = useRef(null);
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const pillElementsRef = useRef(new Map());
  const initialTopsRef = useRef(new Map());

  // Clean up any pending timer on unmount
  useEffect(() => {
    return () => {
      if (delayTimerRef.current) {
        clearTimeout(delayTimerRef.current);
      }
    };
  }, []);

  const handleMouseEnter = (pillName, e) => {
    // If this pill is on cooldown because it just returned under an unmoved mouse, ignore
    if (cooldownPillRef.current === pillName) {
      return;
    }

    // Cancel any pending delay on a previously jumped pill and return it immediately
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }

    // Record the top offset before expansion
    const el = pillElementsRef.current.get(pillName);
    if (el) {
      initialTopsRef.current.set(pillName, el.offsetTop);
    }

    setActivePill(pillName);
  };

  const handleMouseLeave = (pillName, e) => {
    const el = pillElementsRef.current.get(pillName);
    const initialTop = initialTopsRef.current.get(pillName);
    const hasJumped = el && initialTop !== undefined && el.offsetTop > initialTop;

    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }

    if (hasJumped) {
      // Pill wrapped to the next line: induce delay so it doesn't flicker/snap back instantly
      if (e) {
        lastMousePosRef.current = { x: e.clientX, y: e.clientY };
      }

      delayTimerRef.current = setTimeout(() => {
        // Set cooldown on this pill until user moves mouse
        cooldownPillRef.current = pillName;
        setActivePill((curr) => (curr === pillName ? null : curr));
        delayTimerRef.current = null;
      }, 650);
    } else {
      // Normal mouse leave: collapse smoothly
      setActivePill((curr) => (curr === pillName ? null : curr));
    }
  };

  const handleMouseMove = (e) => {
    if (cooldownPillRef.current) {
      const dx = Math.abs(e.clientX - lastMousePosRef.current.x);
      const dy = Math.abs(e.clientY - lastMousePosRef.current.y);
      // Once user moves mouse beyond threshold, lift the cooldown
      if (dx > 4 || dy > 4) {
        cooldownPillRef.current = null;
      }
    }
  };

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

      <div className={styles.pillGrid} onMouseMove={handleMouseMove}>
        {items.map((item, idx) => {
          const itemName = typeof item === 'string' ? item : item.name;
          const itemLevel = typeof item === 'string' ? '' : item.level;
          const isActive = activePill === itemName;

          return (
            <div
              key={idx}
              ref={(el) => {
                if (el) pillElementsRef.current.set(itemName, el);
                else pillElementsRef.current.delete(itemName);
              }}
              className={`${styles.skillPill} ${isActive ? styles.active : ''}`}
              tabIndex={0}
              role="listitem"
              aria-label={`${itemName}${itemLevel ? ` - ${itemLevel}` : ''}`}
              onMouseEnter={(e) => handleMouseEnter(itemName, e)}
              onMouseLeave={(e) => handleMouseLeave(itemName, e)}
              onFocus={() => setActivePill(itemName)}
              onBlur={() => setActivePill((curr) => (curr === itemName ? null : curr))}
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

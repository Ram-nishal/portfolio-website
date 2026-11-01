import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '../../assets/icons/Icon';
import styles from './Skills.module.css';

export function SkillCategoryCard({ category, cardRef }) {
  const { name, pinned, items = [] } = category;
  const [activePill, setActivePill] = useState(null);

  const delayTimerRef = useRef(null);
  const isHeldPillRef = useRef(null);
  const anchorPosRef = useRef({ x: 0, y: 0 });
  const pillElementsRef = useRef(new Map());
  const initialTopsRef = useRef(new Map());

  // Listen for mouse movement to detect when a stationary mouse starts moving again
  useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      if (!isHeldPillRef.current) return;

      const dx = Math.abs(e.clientX - anchorPosRef.current.x);
      const dy = Math.abs(e.clientY - anchorPosRef.current.y);

      // Once the user moves their mouse away from the stationary anchor point
      if (dx > 4 || dy > 4) {
        const held = isHeldPillRef.current;
        isHeldPillRef.current = null;

        // Follow current rules: give a delay to reach the pill or another item
        if (delayTimerRef.current) {
          clearTimeout(delayTimerRef.current);
        }
        delayTimerRef.current = setTimeout(() => {
          setActivePill((curr) => (curr === held ? null : curr));
          delayTimerRef.current = null;
        }, 500);
      }
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      if (delayTimerRef.current) {
        clearTimeout(delayTimerRef.current);
      }
    };
  }, []);

  const handleMouseEnter = (pillName) => {
    // Cancel any pending collapse delay
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }

    // If a previous jumped pill was held stationary, hovering another pill immediately
    // ignores the delay and returns the previous pill to its original position
    if (isHeldPillRef.current && isHeldPillRef.current !== pillName) {
      isHeldPillRef.current = null;
    }

    // If entering the jumped pill itself on the new line, release the stationary lock
    if (isHeldPillRef.current === pillName) {
      isHeldPillRef.current = null;
    }

    // Record the pill's top offset before expansion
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
      // Pill expanded and wrapped to the next line:
      // If the mouse stays stationary immediately after, hold it there indefinitely until movement!
      isHeldPillRef.current = pillName;
      if (e) {
        anchorPosRef.current = { x: e.clientX, y: e.clientY };
      }
      // Do NOT set an auto-collapse timeout here; held until movement occurs
    } else {
      // Normal mouse leave without jumping lines: collapse smoothly
      isHeldPillRef.current = null;
      setActivePill((curr) => (curr === pillName ? null : curr));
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

      <div className={styles.pillGrid}>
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
              onMouseEnter={() => handleMouseEnter(itemName)}
              onMouseLeave={(e) => handleMouseLeave(itemName, e)}
              onFocus={() => handleMouseEnter(itemName)}
              onBlur={() => {
                isHeldPillRef.current = null;
                setActivePill((curr) => (curr === itemName ? null : curr));
              }}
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

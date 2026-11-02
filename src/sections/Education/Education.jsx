import React, { useState } from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import styles from './Education.module.css';

function InstitutionLogo({ src, alt }) {
  const [error, setError] = useState(false);

  if (!src || error) {
    // Derive 2–3-letter initials from institution name
    const initials = alt
      ? alt
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0].toUpperCase())
          .join('')
      : '?';
    return <div className={styles.logoPlaceholder}>{initials}</div>;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={styles.logoImage}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
}

export function Education({ education = {} }) {
  const items = education.items || [];
  const title = education.title || 'EDUCATION';
  const subtitle = education.subtitle || 'Academic Background';
  const description = education.description || '';

  return (
    <section id="education" className={styles.educationSection}>
      <SectionHeader
        eyebrow={title}
        title={subtitle}
        description={description}
        align="left"
      />

      <div className={styles.list}>
        {items.map((item, idx) => (
          <div key={idx} className={styles.card} tabIndex={0}>
            {/* Row 1: Course name — full width, accent colour */}
            <h3 className={styles.courseName}>{item.course}</h3>

            {/* Row 2: Left info + Right score/logo panel */}
            <div className={styles.body}>
              {/* Left column */}
              <div className={styles.leftCol}>
                <div className={styles.institutionName}>{item.institution}</div>

                {/* Info pills: course level, duration, location, board */}
                <div className={styles.pillRow}>
                  {item.level && (
                    <span className={`${styles.pill} ${styles.pillAccent}`}>
                      {item.level}
                    </span>
                  )}
                  {item.duration && (
                    <span className={styles.pill}>{item.duration}</span>
                  )}
                  {item.location && (
                    <span className={styles.pill}>{item.location}</span>
                  )}
                  {item.board && (
                    <span className={styles.pill}>{item.board}</span>
                  )}
                </div>
              </div>

              {/* Right panel: score + optional institution logo */}
              <div className={styles.rightPanel}>
                {item.score && (
                  <div className={styles.score}>{item.score}</div>
                )}
                <InstitutionLogo src={item.logo} alt={item.institution} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

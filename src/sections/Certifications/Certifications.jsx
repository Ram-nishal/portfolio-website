import React, { useRef } from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import { FilterBar } from '../../components/filter/FilterBar';
import { CertificationCard } from './CertificationCard';
import { useFilter } from '../../hooks/useFilter';
import {
  distributePinnedRows,
  distributeRemainingRows,
  useResponsiveCertCols,
} from './useCertificationsLayout';
import styles from './Certifications.module.css';

export function Certifications({ certifications = {} }) {
  const sectionRef = useRef(null);
  const rawMaxCols = useResponsiveCertCols(sectionRef, 3);
  const maxCols = Math.min(3, Math.max(1, rawMaxCols));

  const title = certifications.title || 'CERTIFICATIONS';
  const subtitle = certifications.subtitle || 'Professional Certifications';
  const description = certifications.description || '';
  const items = certifications.items || [];

  const { activeTag, toggleTag, availableTags, filteredItems } = useFilter(items);

  // Separate pinned (max 6) from remaining cards
  const allPinned = filteredItems.filter((c) => Boolean(c.pinned));
  const pinnedCards = allPinned.slice(0, 6);
  const excessPinned = allPinned.slice(6);
  const unpinnedCards = filteredItems.filter((c) => !c.pinned);
  const remainingCards = [...excessPinned, ...unpinnedCards];

  // Distribute into rows dynamically based on maxCols (3 -> 2 -> 1)
  const pinnedTemplates = distributePinnedRows(pinnedCards.length, maxCols);
  const remainingTemplates = distributeRemainingRows(remainingCards.length, maxCols);

  // Helper to slice a card list into row arrays given template counts
  const makeRows = (list, templates) => {
    const rows = [];
    let idx = 0;
    templates.forEach((count) => {
      rows.push(list.slice(idx, idx + count));
      idx += count;
    });
    return rows;
  };

  const pinnedRows = makeRows(pinnedCards, pinnedTemplates);
  const remainingRows = makeRows(remainingCards, remainingTemplates);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className={styles.certificationsSection}
      style={{ '--cert-cols': maxCols }}
    >
      <SectionHeader
        eyebrow={title}
        title={subtitle}
        description={description}
        align="left"
      />

      {/* Filter Bar (if tags present) */}
      <FilterBar
        tags={availableTags}
        activeTag={activeTag}
        onSelectTag={toggleTag}
      />

      {/* ─── 1. Pinned Cards Section (max 6, dynamically distributed) ─── */}
      {pinnedRows.length > 0 && (
        <div className={styles.sectionBlock} aria-label="Pinned Certifications">
          {pinnedRows.map((row, rIdx) => (
            <div key={`pinned-row-${rIdx}`} className={styles.pinnedRow}>
              {row.map((cert, cIdx) => (
                <CertificationCard
                  key={cert.name || cert.title || `pinned-${rIdx}-${cIdx}`}
                  cert={cert}
                />
              ))}
            </div>
          ))}
        </div>
      )}

      {/* ─── 2. Remaining Cards Section (Inverted Pyramid, fixed 1/maxCols width, centered) ─── */}
      {remainingRows.length > 0 && (
        <div className={styles.sectionBlock} aria-label="Certifications">
          {remainingRows.map((row, rIdx) => (
            <div key={`remaining-row-${rIdx}`} className={styles.remainingRow}>
              {row.map((cert, cIdx) => (
                <CertificationCard
                  key={cert.name || cert.title || `remaining-${rIdx}-${cIdx}`}
                  cert={cert}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
